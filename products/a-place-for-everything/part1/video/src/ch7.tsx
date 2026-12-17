// Helpers for "A Place for Everything" (Part 1): effects wrapper, labels, file icons and trees, the lazy susan.
// Shared Rust cards are in rustkit.tsx (unchanged copy); the module tree is in moduletree.tsx.
import React from 'react';
import {HtmlInCanvas, interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import {monoStack} from './palette';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Wraps HTML so an @remotion/effects effect can act on it. Integer sizes; keep it inside the frame. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};

/** The small tag that marks a drawing as not real output. */
export const Illus: React.FC<{x?: number; y?: number; t?: string; o?: number; rel?: boolean}> = ({x = 0, y = 0, t = 'illustration', o = 1, rel}) => (
  <div style={{position: rel ? 'relative' : 'absolute', left: rel ? undefined : x, top: rel ? undefined : y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', display: 'inline-block'}}>{t}</div>
);

export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);

/** A label that springs in on a cue. */
export const Pop: React.FC<{at: K; d?: number; x: number; y: number; out?: K; children: React.ReactNode; from?: 'up' | 'left' | 'pop'}> = ({at, d = 0, x, y, out, children, from = 'up'}) => {
  const S = useS();
  if (S.f < S.at(at, d)) return null;
  const p = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const tr = from === 'left' ? `translateX(${(1 - p) * -30}px)` : from === 'pop' ? `scale(${0.7 + 0.3 * p})` : `translateY(${(1 - p) * 24}px)`;
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.6) * o, transform: tr, transformOrigin: 'left center'}}>{children}</div>;
};

/** A file as a small page icon with its name. */
export const FileIcon: React.FC<{name: string; x: number; y: number; c?: string; glow?: number; s?: number; flag?: React.ReactNode}> = ({name, x, y, c = C.slate, glow = 0, s = 26, flag}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 12}}>
    <svg width={s * 1.3} height={s * 1.6} viewBox="0 0 26 32" style={{filter: glow > 0 ? `drop-shadow(0 0 ${10 * glow}px ${rgba(c, 0.9)})` : undefined}}>
      <path d="M2,2 H17 L24,9 V30 H2 Z" fill={rgba(c, 0.16 + 0.3 * glow)} stroke={c} strokeWidth={2} strokeLinejoin="round" />
      <path d="M17,2 V9 H24" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
    </svg>
    <span style={{fontFamily: monoStack(MONO), fontSize: s, fontWeight: 600, color: glow > 0.5 ? c : C.text}}>{name}</span>
    {flag}
  </div>
);

/** A file tree drawn top to bottom: each entry indented by depth; entries can arrive on cues and glow on cues. */
export type FTEntry = {name: string; depth: number; dir?: boolean; at?: K; d?: number; glow?: {at: K; c?: string}[]};
export const FileTree: React.FC<{x: number; y: number; items: FTEntry[]; s?: number; row?: number; ind?: number}> = ({x, y, items, s = 28, row = 50, ind = 36}) => {
  const S = useS();
  return (
    <>
      {items.map((it, i) => {
        if (it.at !== undefined && S.f < S.at(it.at, it.d ?? 0)) return null;
        const p = it.at === undefined ? 1 : S.sp(it.at, it.d ?? 0);
        const g = Math.max(0, ...(it.glow ?? []).map(gl => S.ease(gl.at, 12)));
        const gc = (it.glow ?? []).filter(gl => S.on(gl.at)).slice(-1)[0]?.c ?? C.teal;
        const c = it.dir ? C.gold : g > 0 ? gc : C.slate;
        return (
          <div key={i} style={{position: 'absolute', left: x + it.depth * ind, top: y + i * row, opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * -20}px)`, display: 'flex', alignItems: 'center', gap: 12}}>
            {it.dir ? (
              <svg width={s * 1.3} height={s * 1.1} viewBox="0 0 30 24"><path d="M1,4 H11 L14,7 H29 V23 H1 Z" fill={rgba(C.gold, 0.18)} stroke={C.gold} strokeWidth={2} strokeLinejoin="round" /></svg>
            ) : (
              <svg width={s * 1.0} height={s * 1.25} viewBox="0 0 26 32" style={{filter: g > 0 ? `drop-shadow(0 0 ${10 * g}px ${rgba(gc, 0.9)})` : undefined}}>
                <path d="M2,2 H17 L24,9 V30 H2 Z" fill={rgba(c, 0.14 + 0.35 * g)} stroke={c} strokeWidth={2} strokeLinejoin="round" />
                <path d="M17,2 V9 H24" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
              </svg>
            )}
            <span style={{fontFamily: monoStack(MONO), fontSize: s, fontWeight: 600, color: g > 0.5 ? gc : C.text}}>{it.name}</span>
          </div>
        );
      })}
    </>
  );
};

/** The lazy susan: a turntable seen at a slight angle, carrying cards around its rim. rot is in quarter turns
    (0 = card 0 facing the camera). Cards behind the centre are dim and small. */
export const Susan: React.FC<{cx: number; cy: number; r?: number; rot: number; cards: {t: React.ReactNode; body?: React.ReactNode; c: string}[]; front?: number; o?: number}> = ({cx, cy, r = 360, rot, cards, o = 1}) => {
  const n = cards.length;
  const ry = r * 0.28;
  const items = cards.map((cd, i) => {
    const a = ((i - rot) / n) * Math.PI * 2;         // 0 = front
    const x = cx + Math.sin(a) * r, y = cy + Math.cos(a) * ry;
    const depth = (Math.cos(a) + 1) / 2;              // 1 front, 0 back
    return {cd, i, x, y, depth};
  }).sort((p, q) => p.depth - q.depth);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <ellipse cx={cx} cy={cy + 26} rx={r + 60} ry={ry + 40} fill={rgba(C.panel2, 0.95)} stroke={rgba(C.slate, 0.5)} strokeWidth={3} />
        <ellipse cx={cx} cy={cy + 40} rx={r + 60} ry={ry + 40} fill="none" stroke={rgba(C.slate, 0.25)} strokeWidth={10} />
        <ellipse cx={cx} cy={cy + 26} rx={46} ry={14} fill={rgba(C.slate, 0.35)} />
      </svg>
      {items.map(({cd, i, x, y, depth}) => {
        const sc = 0.55 + 0.45 * depth;
        const w = 360, h = cd.body ? 210 : 120;
        return (
          <div key={i} style={{position: 'absolute', left: x - w / 2, top: y - h - 10, width: w, height: h, transform: `scale(${sc})`, transformOrigin: '50% 100%', opacity: 0.35 + 0.65 * depth,
            boxSizing: 'border-box', borderRadius: 16, background: C.panel, border: `2px solid ${rgba(cd.c, 0.5 + 0.5 * depth)}`, borderTop: `6px solid ${cd.c}`, padding: '14px 20px', zIndex: Math.round(depth * 100)}}>
            <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: cd.c}}>{cd.t}</div>
            {cd.body ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 500, color: C.text, marginTop: 8, lineHeight: 1.3, opacity: interpolate(depth, [0.8, 1], [0, 1], CL)}}>{cd.body}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

/** Inline code with Rust colours. */
export {monoStack};
