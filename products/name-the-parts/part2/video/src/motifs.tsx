// Print It, Then Teach It: this video's recurring pieces and its driving-school world.
// The series cards (RustCard, TerminalCard, paintRustc) come from rustkit.tsx unchanged; the helpers here
// draw custom rows inside those cards (rows that rewrite in place), overlays aimed with rustGeom/termGeom,
// the rectangle drawn to scale, and the school's flat slate drawings.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import {R, monoStack} from './palette';
import {paintRust, paintRustc, Geom} from './rustkit';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const U = 6; // 1 unit of a rectangle = 6 px
export const ADV = 0.6, LH = 1.5, PAD_X = 32, PAD_Y = 22, TAB_H = 46;
export const MS = monoStack(MONO);

/** S helpers that are safe before a key: e(k, dur) eases 0→1 from k; l(k, dur) is linear. */
export const useP = () => {
  const S = useS();
  const e = (k: K, dur = 16, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const l = (k: K, dur = 12, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
  /** a single pulse 0→1→0 over dur frames from k */
  const pulse = (k: K, dur = 18, d = 0) => (S.on(k, d) ? Math.sin(Math.PI * clamp01((S.f - S.at(k, d)) / dur)) : 0);
  return {S, e, l, pulse};
};

/** A label in sans (or mono) with an explicit colour. */
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.dim, s = 30, w, center, o = 1, mono, wt = 600, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? MS : FONT, fontSize: s, fontWeight: wt, color: c,
      whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );

/** A caption that eases in on a key (and can fade out). */
export const Cap: React.FC<{at: K; out?: K; x: number; y: number; w?: number; c?: string; s?: number; wt?: number; center?: boolean; children?: React.ReactNode}> =
  ({at, out, x, y, w, c = C.text, s = 34, wt = 600, center, children}) => {
    const {S, e, l} = useP();
    if (!S.on(at)) return null;
    const p = e(at, 14);
    const o = out === undefined ? 1 : 1 - l(out, 10);
    return <Lab x={x} y={y + (1 - p) * 16} w={w} c={c} s={s} wt={wt} center={center} o={p * o}>{children}</Lab>;
  };

/** Inline Rust, painted by the series highlighter. */
export const Rs: React.FC<{t: string; s?: number; style?: React.CSSProperties}> = ({t, s, style}) => (
  <span style={{fontFamily: MS, whiteSpace: 'pre', fontSize: s, color: R.ident, ...style}}>{paintRust(t)}</span>
);
/** Inline mono in one colour. */
export const Mo: React.FC<{c?: string; s?: number; w?: number; children?: React.ReactNode}> = ({c = C.text, s, w = 500, children}) => (
  <span style={{fontFamily: MS, whiteSpace: 'pre', fontSize: s, color: c, fontWeight: w}}>{children}</span>
);

/** ✓ / ✗ that pops on a key. */
export const Tick: React.FC<{x: number; y: number; at: K; s?: number; cross?: boolean; o?: number}> = ({x, y, at, s = 44, cross, o = 1}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return <div style={{position: 'absolute', left: x, top: y, transform: `scale(${p})`, fontFamily: FONT, fontSize: s, fontWeight: 900, color: cross ? C.red : C.green, lineHeight: 1, opacity: o}}>{cross ? '✗' : '✓'}</div>;
};

/** A box drawn round columns from..to (exclusive) of line i, aimed with a rustkit Geom. Border-only, so the
    text under it stays readable. */
export const Mark: React.FC<{g: Geom; line: number; from: number; to: number; at: K; out?: K; c?: string; dy?: number; pad?: number; o?: number; fill?: number; w?: number}> =
  ({g, line, from, to, at, out, c = C.gold, dy = 0, pad = 5, o = 1, fill = 0.12, w = 3}) => {
    const {S, e, l} = useP();
    if (!S.on(at)) return null;
    const p = e(at, 10) * (out === undefined ? 1 : 1 - l(out, 10));
    if (p <= 0) return null;
    const x0 = g.colX(from) - pad, x1 = g.colX(to) + pad;
    return <div style={{position: 'absolute', left: x0, top: g.lineTop(line) + 3 + dy, width: (x1 - x0), height: g.lh - 6, border: `${w}px solid ${rgba(c, 0.95)}`, background: rgba(c, fill), borderRadius: 8,
      boxSizing: 'border-box', opacity: p * o, transform: `scale(${0.92 + 0.08 * p})`}} />;
  };

/** Same, but inside a card (coordinates relative to the card): s = font size, head = title tab height. */
export const geomIn = (s: number, head = 0): Geom => ({
  lh: s * LH, cw: s * ADV,
  lineTop: (i: number) => head + PAD_Y + i * s * LH,
  lineY: (i: number) => head + PAD_Y + (i + 0.5) * s * LH,
  colX: (c: number) => PAD_X + c * s * ADV,
});

/** A custom row drawn inside a RustCard or TerminalCard (as a child): row i, starting at column col. */
export const Row: React.FC<{s: number; i: number; head?: number; col?: number; dx?: number; dy?: number; o?: number; c?: string; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({s, i, head = 0, col = 0, dx = 0, dy = 0, o = 1, c = R.ident, style, children}) => (
    <div style={{position: 'absolute', left: PAD_X + col * s * ADV + dx, top: head + PAD_Y + i * s * LH + dy, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: MS, fontSize: s,
      whiteSpace: 'pre', color: c, opacity: o, ...style}}>{children}</div>
  );

/** A morphing piece of a row: old text gives way to new text, its width easing between the two. */
export const Morph: React.FC<{a: string; b: string; p: number; s: number; paint?: boolean}> = ({a, b, p, s, paint = true}) => {
  const w = lerp(a.length, b.length, p) * s * ADV;
  const oa = clamp01(1 - p * 2), ob = clamp01(p * 2 - 1);
  return (
    <span style={{display: 'inline-block', position: 'relative', width: w, height: s * LH, verticalAlign: 'top', overflow: 'hidden'}}>
      <span style={{position: 'absolute', left: 0, top: 0, opacity: oa}}>{paint ? paintRust(a) : a}</span>
      <span style={{position: 'absolute', left: 0, top: 0, opacity: ob}}>{paint ? paintRust(b) : b}</span>
    </span>
  );
};
/** An inline gap of n columns (for something to drop into). */
export const Gap: React.FC<{n: number; s: number; children?: React.ReactNode}> = ({n, s, children}) => (
  <span style={{display: 'inline-block', position: 'relative', width: Math.max(0, n) * s * ADV, height: s * LH, verticalAlign: 'top', overflow: 'hidden'}}>{children}</span>
);

/** A small tab above a card naming what produced it (cargo build · trimmed). */
export const CardTag: React.FC<{x: number; y: number; at?: K; o?: number; children?: React.ReactNode}> = ({x, y, at = 0, o = 1, children}) => {
  const {S, e} = useP();
  if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: y - 34, fontFamily: MS, fontSize: 22, color: C.dim, opacity: e(at, 12) * o, whiteSpace: 'pre'}}>{children}</div>;
};

/** rustc's colouring, plus suggestion rows: `N + code` (green +, the code painted) and `| +` markers. */
export const rustcRow = (line: string): React.ReactNode => {
  let m = /^(\s*\d+\s)(\+)(\s)(.*)$/.exec(line);
  if (m) return <><span style={{color: R.note, fontWeight: 700}}>{m[1]}</span><span style={{color: C.green, fontWeight: 700}}>{m[2]}</span>{m[3]}<span>{paintRust(m[4])}</span></>;
  m = /^(\s*\|)(\s*)(\++)\s*$/.exec(line);
  if (m) return <><span style={{color: R.note, fontWeight: 700}}>{m[1]}</span>{m[2]}<span style={{color: C.green, fontWeight: 700}}>{m[3]}</span></>;
  return paintRustc(line, 'error');
};

export type Part = {from: number; to: number; at: K};
/** The compiler message card with its rows set in parts, each on its own key. Same look as CompilerMessage.
    row(i) overrides a row's drawing; rowO(i) gives a row's extra opacity. */
export const Msg: React.FC<{text: string; x: number; y: number; s?: number; at: K; parts?: Part[]; w?: number; o?: number; rowO?: (i: number) => number; row?: (i: number, line: string) => React.ReactNode | undefined; children?: React.ReactNode; style?: React.CSSProperties; card?: boolean}> =
  ({text, x, y, s = 24, at, parts, w, o = 1, rowO, row, children, style, card = true}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const L = text.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    const W = w ?? Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8);
    const Hh = 2 * PAD_Y + L.length * s * LH;
    const sp = S.sp(at);
    const ps = parts ?? [{from: 0, to: L.length, at}];
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, opacity: Math.min(1, sp * 1.6) * o, ...style}}>
        {card ? <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(R.err, 0.45)}`, borderLeft: `6px solid ${R.err}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} /> : null}
        {L.map((l, i) => {
          const pt = ps.find(p => i >= p.from && i < p.to);
          if (!pt || !S.on(pt.at)) return null;
          const f0 = S.at(pt.at) + (i - pt.from) * 3;
          const p = interpolate(S.f, [f0, f0 + 6], [0, 1], CL);
          return (
            <div key={i} style={{position: 'absolute', left: PAD_X, top: PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: MS, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: p * (rowO ? rowO(i) : 1)}}>
              {row?.(i, l) ?? rustcRow(l)}
            </div>
          );
        })}
        {children}
      </div>
    );
  };
export const msgSize = (text: string, s = 24) => {
  const L = text.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
  return {w: Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8), h: 2 * PAD_Y + L.length * s * LH, n: L.length, lines: L};
};
export const codeSize = (code: string, s = 30, title = false) => {
  const L = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
  return {w: Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8), h: (title ? TAB_H : 0) + 2 * PAD_Y + L.length * s * LH, n: L.length, lines: L};
};
export const termSize = (lines: string[], s = 28, cmd = 'cargo run') => ({
  w: Math.round(Math.max(cmd ? cmd.length + 2 : 0, ...lines.map(l => l.length)) * s * ADV + 2 * PAD_X + 8),
  h: TAB_H + 2 * PAD_Y + (lines.length + (cmd ? 1 : 0)) * s * LH,
});
/** Column of a substring in a line (k-th occurrence). */
export const col = (line: string, sub: string, k = 0) => {
  let i = -1;
  for (let n = 0; n <= k; n++) i = line.indexOf(sub, i + 1);
  if (i < 0) throw new Error(`no "${sub}" in "${line}"`);
  return i;
};

// ------------------------------------------------------------------ the rectangle (recurring element 4)
/** rect1 drawn to scale (1 unit = 6 px): a teal outline, labels on its top and right edges. SVG. */
export const Rect: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; o?: number; p?: number; fill?: number; labels?: number; title?: string; titleO?: number; dash?: boolean; lw?: number; wl?: string; hl?: string; labC?: string}> =
  ({x, y, w = 30, h = 50, c = C.teal, o = 1, p = 1, fill = 0.12, labels = 1, title, titleO = 1, dash, lw = 4, wl, hl, labC}) => {
    const W = w * U, Hh = h * U;
    const per = 2 * (W + Hh);
    return (
      <g opacity={o}>
        <rect x={x} y={y} width={W} height={Hh} fill={rgba(c, fill * p)} stroke={c} strokeWidth={lw} rx={3}
          strokeDasharray={dash ? '12 9' : `${per} ${per}`} strokeDashoffset={dash ? 0 : per * (1 - p)} />
        {labels > 0 ? <>
          <text x={x + W / 2} y={y - 14} textAnchor="middle" fill={labC ?? c} fontFamily={MS} fontSize={24} fontWeight={700} opacity={labels}>{wl ?? `width: ${w}`}</text>
          <text x={x + W + 16} y={y + Hh / 2 + 8} fill={labC ?? c} fontFamily={MS} fontSize={24} fontWeight={700} opacity={labels}>{hl ?? `height: ${h}`}</text>
        </> : null}
        {title ? <text x={x} y={y + Hh + 40} fill={C.text} fontFamily={MS} fontSize={28} fontWeight={700} opacity={titleO}>{title}</text> : null}
      </g>
    );
  };

/** A car seen from above, w × h units: a rounded body, four wheel marks, a windscreen. SVG. */
export const Car: React.FC<{x: number; y: number; w: number; h: number; c: string; o?: number; dash?: boolean; noseUp?: boolean}> = ({x, y, w, h, c, o = 1, dash}) => {
  const W = w * U, Hh = h * U;
  const wl = Math.min(W, Hh) * 0.16, ww = Math.max(6, Math.min(W, Hh) * 0.09);
  if (dash) return <rect x={x} y={y} width={W} height={Hh} rx={Math.min(W, Hh) * 0.18} fill="none" stroke={rgba(c, 0.7)} strokeWidth={3} strokeDasharray="10 8" opacity={o} />;
  const tall = Hh >= W;
  return (
    <g opacity={o}>
      {/* wheels */}
      {tall ? [[0.18, 0], [0.18, 1], [0.82, 0], [0.82, 1]].map(([fy, side], k) => (
        <rect key={k} x={side ? x + W - ww * 0.5 : x - ww * 0.5} y={y + Hh * fy - wl / 2} width={ww} height={wl} rx={2} fill={C.slate} />
      )) : [[0.18, 0], [0.18, 1], [0.82, 0], [0.82, 1]].map(([fx, side], k) => (
        <rect key={k} x={x + W * fx - wl / 2} y={side ? y + Hh - ww * 0.5 : y - ww * 0.5} width={wl} height={ww} rx={2} fill={C.slate} />
      ))}
      <rect x={x} y={y} width={W} height={Hh} rx={Math.min(W, Hh) * 0.18} fill={rgba(c, 0.22)} stroke={c} strokeWidth={4} />
      {/* windscreen */}
      {tall ? <rect x={x + W * 0.18} y={y + Hh * 0.22} width={W * 0.64} height={Hh * 0.12} rx={4} fill={rgba(c, 0.35)} />
        : <rect x={x + W * 0.66} y={y + Hh * 0.18} width={W * 0.12} height={Hh * 0.64} rx={4} fill={rgba(c, 0.35)} />}
    </g>
  );
};

/** A parking bay: white ruled lines on the ground, w × h units. SVG. */
export const Bay: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; c?: string; lw?: number}> = ({x, y, w = 30, h = 50, o = 1, c = '#e9e6de', lw = 5}) => {
  const W = w * U, Hh = h * U;
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={W} height={Hh} fill={rgba('#ffffff', 0.03)} stroke={c} strokeWidth={lw} />
      {/* hatch marks outside the corners, like painted bay ends */}
      {[0, 1].map(k => <line key={k} x1={x + (k ? W : 0)} y1={y + Hh} x2={x + (k ? W + 14 : -14)} y2={y + Hh + 14} stroke={c} strokeWidth={lw - 1} />)}
    </g>
  );
};

/** A point along a polyline, t in 0..1 by length. */
export const along = (pts: [number, number][], t: number): [number, number] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = seg.reduce((a, b) => a + b, 0);
  let d = clamp01(t) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const f = seg[i] ? clamp01(d / seg[i]) : 1;
      return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)];
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
/** A Geom shifted by rows and columns (for rows that move inside a card). */
export const shiftG = (g: Geom, dRow: number, dCol: number): Geom => ({
  ...g, lineTop: (i: number) => g.lineTop(i + dRow), lineY: (i: number) => g.lineY(i + dRow), colX: (c: number) => g.colX(c + dCol),
});
