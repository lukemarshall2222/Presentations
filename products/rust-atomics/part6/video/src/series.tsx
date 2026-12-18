// Rust atomics series: elements shared by all three parts. Copy unchanged into each part's src/;
// change it in kit/ and re-copy if a fix is needed, so every part looks the same.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';

type K = string | number;

/** Thread colours: fixed for the whole series. */
export const TH = {main: '#f3efe6', A: '#e08a5b', B: '#6aa9ff', C: '#9aa3b5', D: '#7f8aa3'};

/** Applies @remotion/effects to a block of HTML; pass [] to render it plainly.
    Effects run only while the block is visible (an invisible canvas has no paint record).
    Text inside needs its own fontFamily. Keep the box inside the 1920x1080 frame. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w: w0, h: h0, effects, children, style}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  const visible = style?.opacity === undefined || Number(style.opacity) > 0.002;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, color: C.text, ...style}}>
      {effects.length && visible ? (
        <HtmlInCanvas width={w} height={h} effects={effects}>
          <div style={{position: 'relative', width: w, height: h, color: C.text, fontFamily: FONT}}>{children}</div>
        </HtmlInCanvas>
      ) : <div style={{position: 'relative', width: w, height: h, color: C.text, fontFamily: FONT}}>{children}</div>}
    </div>
  );
};

/** Badge for anything that isn't exact source or output: *illustration*, *output trimmed*, *for example*. */
export const Illus: React.FC<{x: number; y: number; t?: string; at?: K; d?: number; out?: K}> = ({x, y, t = 'illustration', at, d = 0, out}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = (at !== undefined ? S.lin(at, 12, d) : 1) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim,
    border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>;
};

/** A quiet note in plain words: where a measured number comes from. */
export const Note: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; right?: boolean; center?: boolean; children?: React.ReactNode}> = ({x, y, w, at = 0, d = 0, out, s = 26, right, center, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const o = S.lin(at, 12, d) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: FONT, fontSize: s, fontWeight: 500, fontStyle: 'italic', color: C.dim, lineHeight: 1.3, textAlign: right ? 'right' : center ? 'center' : undefined}}>{children}</div>;
};

/** A thread's name tag, in its colour. */
export const ThreadTag: React.FC<{name: string; c: string; s?: number; style?: React.CSSProperties}> = ({name, c, s = 26, style}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.bg, background: c, borderRadius: s * 0.4, padding: `${s * 0.12}px ${s * 0.5}px`, whiteSpace: 'nowrap', ...style}}>{name}</span>
);

export type LaneBar = {row: number; a: number; b: number; at?: K; d?: number; dur?: number; t?: string; c?: string; ghost?: boolean; out?: K};
/** Thread lanes: one horizontal track per thread, time running left to right. Times are in your own units t0..t1.
    Bars grow on cues; `ghost` draws an outline (waiting, or cut off). Children are drawn in the same SVG. */
export const Lanes: React.FC<{x: number; y: number; w: number; rowH?: number; lw?: number; t0?: number; t1: number; rows: {t: string; c: string}[]; bars?: LaneBar[]; at?: K; s?: number; children?: React.ReactNode}> =
  ({x, y, w, rowH = 96, lw = 150, t0 = 0, t1, rows, bars = [], at = 0, s = 28, children}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const px = (t: number) => x + lw + ((t - t0) / (t1 - t0)) * (w - lw);
    const bh = rowH * 0.5;
    return (
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.lin(at, 12)}}>
        {rows.map((r, i) => {
          const cy = y + (i + 0.5) * rowH;
          return (
            <g key={i}>
              <line x1={x + lw} y1={cy} x2={x + w} y2={cy} stroke={rgba(C.line, 1)} strokeWidth={4} strokeLinecap="round" />
              <text x={x + lw - 22} y={cy + s * 0.35} textAnchor="end" fill={r.c} fontFamily={FONT} fontWeight={700} fontSize={s}>{r.t}</text>
            </g>
          );
        })}
        {bars.map((b, i) => {
          const p = S.ease(b.at ?? 0, b.dur ?? 18, b.d ?? 0);
          if (p <= 0) return null;
          const col = b.c ?? rows[b.row].c, xa = px(b.a), xb = px(b.a + (b.b - b.a) * p), cy = y + (b.row + 0.5) * rowH;
          return (
            <g key={i} opacity={b.out === undefined ? 1 : 1 - S.lin(b.out, 8)}>
              <rect x={xa} y={cy - bh / 2} width={Math.max(0, xb - xa)} height={bh} rx={10} fill={b.ghost ? rgba(col, 0.1) : rgba(col, 0.88)} stroke={col} strokeWidth={b.ghost ? 3 : 0} strokeDasharray={b.ghost ? '9 7' : undefined} />
              {b.t ? <text x={(px(b.a) + px(b.b)) / 2} y={cy + s * 0.3} textAnchor="middle" fill={b.ghost ? col : C.bg} fontFamily={FONT} fontWeight={800} fontSize={s * 0.86} opacity={Math.max(0, (p - 0.7) / 0.3)}>{b.t}</text> : null}
            </g>
          );
        })}
        {children}
      </svg>
    );
  };
