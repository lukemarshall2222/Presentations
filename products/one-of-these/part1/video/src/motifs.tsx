// Scene helpers for One of These (part 1). The series cards live in rustkit.tsx (shared, unchanged).
import React from 'react';
import {HtmlInCanvas, interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

type K = string | number;

/** Wrap HTML so a heavy effect can act on it (HtmlInCanvas needs integer sizes, inside the frame). */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; style?: React.CSSProperties; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, style, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
      <HtmlInCanvas width={w} height={h} effects={effects}>
        <div style={{position: 'relative', width: w, height: h}}>{children}</div>
      </HtmlInCanvas>
    </div>
  );
};

/** "illustration" / "for example" tag. */
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);

/** A small label. */
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 28, w, center, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);

/** Inline painted Rust. */
export const Rs: React.FC<{t: string}> = ({t}) => <span style={{fontFamily: monoStack(MONO), whiteSpace: 'pre'}}>{paintRust(t)}</span>;

/** The type badge: a small teal plate naming a value's type (notation, not a device). */
export const Badge: React.FC<{t: string; color?: string; s?: number; style?: React.CSSProperties}> = ({t, color = C.teal, s = 30, style}) => (
  <div style={{display: 'inline-block', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color, background: rgba(color, 0.13), border: `2.5px solid ${rgba(color, 0.8)}`, borderRadius: 10, padding: `${s * 0.18}px ${s * 0.5}px`, whiteSpace: 'pre', lineHeight: 1.2, ...style}}>{t}</div>
);

/** A value chip: gold literal text in a rounded box. */
export const Val: React.FC<{t: React.ReactNode; color?: string; s?: number; style?: React.CSSProperties}> = ({t, color = C.gold, s = 34, style}) => (
  <div style={{display: 'inline-block', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color, background: rgba(color, 0.1), border: `2px solid ${rgba(color, 0.6)}`, borderRadius: 12, padding: `${s * 0.22}px ${s * 0.5}px`, whiteSpace: 'pre', lineHeight: 1.15, ...style}}>{t}</div>
);

/** A green tick that pops on a cue. */
export const Tick: React.FC<{x: number; y: number; at: K; d?: number; s?: number; color?: string; cross?: boolean}> = ({x, y, at, d = 0, s = 40, color, cross}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const c = color ?? (cross ? C.red : C.green);
  return <div style={{position: 'absolute', left: x, top: y, width: s, height: s, transform: `scale(${p})`, fontFamily: FONT, fontSize: s, fontWeight: 900, color: c, lineHeight: 1}}>{cross ? '✗' : '✓'}</div>;
};

/** The countdown dimmer: everything but the question and ring fades back while the gap runs. */
export const useGapDim = (lo = 0.16) => {
  const S = useS();
  const g = S.gaps[0];
  if (!g) return 1;
  const f0 = Math.round((g.at + 0.2) * S.fps), f1 = f0 + Math.round(g.d * S.fps);
  return interpolate(S.f, [f0 - 8, f0, f1, f1 + 10], [1, lo, lo, 1], CL);
};
/** True after the pause's ring has run. */
export const useAfterGap = () => {
  const S = useS();
  const g = S.gaps[0];
  if (!g) return 0;
  const f1 = Math.round((g.at + 0.2) * S.fps) + Math.round(g.d * S.fps);
  return interpolate(S.f, [f1, f1 + 14], [0, 1], CL);
};

/** The pause question, a card at the bottom centre, shown from its cue until a little after the ring. */
export const Question: React.FC<{at: K; children: React.ReactNode; y?: number; w?: number}> = ({at, children, y = 760, w = 1180}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  const g = S.gaps[0];
  const gone = g ? interpolate(S.f, [Math.round((g.at + 0.2) * S.fps) + Math.round(g.d * S.fps) + 4, Math.round((g.at + 0.2) * S.fps) + Math.round(g.d * S.fps) + 14], [1, 0], CL) : 1;
  if (gone <= 0) return null;
  return (
    <div style={{position: 'absolute', left: (1920 - w) / 2 - 120, top: y, width: w, opacity: Math.min(1, p * 1.5) * gone, transform: `translateY(${(1 - p) * 24}px)`,
      background: rgba(C.gold, 0.1), border: `2.5px solid ${rgba(C.gold, 0.7)}`, borderRadius: 20, padding: '22px 30px', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, lineHeight: 1.3, boxSizing: 'border-box'}}>
      {children}
    </div>
  );
};

/** A found-item label (the lost-property world): a card with a punched hole and a string. */
export const FoundLabel: React.FC<{w?: number; h?: number; color?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({w = 360, h = 150, color = C.gold, children, style}) => (
  <div style={{position: 'relative', width: w, height: h, ...style}}>
    <div style={{position: 'absolute', inset: 0, background: '#f1e7cf', borderRadius: '14px 40px 40px 14px', boxShadow: '0 12px 30px rgba(0,0,0,0.45)', border: `2px solid ${rgba(color, 0.7)}`}} />
    <div style={{position: 'absolute', right: 26, top: h / 2 - 12, width: 24, height: 24, borderRadius: 12, background: C.bg, border: `3px solid ${rgba('#9c8a62', 0.9)}`}} />
    <div style={{position: 'absolute', left: 26, right: 70, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: FONT, color: '#2a2418'}}>{children}</div>
  </div>
);
