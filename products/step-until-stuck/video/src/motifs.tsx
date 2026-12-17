// Step Until Stuck's own pieces (the goal view, code panel and palette are the pair's shared files):
//   SpecTable   the @[step] lookup table, function ↦ spec (S1-2; callbacks S2-2, S4-2)
//   Channel     a do-block drawn as a channel, ← lines with a fail outlet at the right (S2-1, S2-3)
//   Cells       a row of value cells (S5-2)
//   Fx, Illus, Lab, Note   effect wrapper, "for example" tag, small labels
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {P, monoStack} from './palette';
import {paintLean} from './lean';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const charW = (s: number) => s * 0.6;

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x?: number; y?: number; t?: string; o?: number; rel?: boolean}> = ({x = 0, y = 0, t = 'for example', o = 1, rel}) => (
  <div style={{position: rel ? 'relative' : 'absolute', left: rel ? undefined : x, top: rel ? undefined : y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', display: 'inline-block'}}>{t}</div>
);
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
/** Painted Lean inline. */
export const L: React.FC<{t: string; c?: string}> = ({t, c}) => <span style={{fontFamily: monoStack(MONO)}}>{paintLean(t, c)}</span>;

// ---------------------------------------------------------------- the @[step] lookup table
export type SRow = {f: string; spec: string; at?: K; lit?: K; litUntil?: K; c?: string};
export const SpecTable: React.FC<{x: number; y: number; w?: number; rows: SRow[]; s?: number; o?: number; title?: string}> = ({x, y, w = 620, rows, s = 26, o = 1, title = '@[step] specs'}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.panel, 0.96), border: `2px solid ${rgba(P.attr, 0.5)}`, boxShadow: '0 14px 34px rgba(0,0,0,0.4)', overflow: 'hidden'}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: s * 0.8, fontWeight: 700, color: P.attr, padding: `${s * 0.3}px ${s * 0.7}px`, background: rgba(P.attr, 0.08), borderBottom: `1px solid ${rgba(C.line, 0.9)}`}}>{title}</div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1.25fr', fontFamily: FONT, fontSize: s * 0.7, fontWeight: 700, color: C.dim, padding: `${s * 0.25}px ${s * 0.7}px 0`, letterSpacing: 1.2, textTransform: 'uppercase'}}><span>function</span><span>spec</span></div>
      {rows.map((r, i) => {
        if (r.at !== undefined && !S.on(r.at)) return null;
        const a = r.at === undefined ? 1 : S.ease(r.at, 14);
        const lit = r.lit !== undefined && S.on(r.lit) && !(r.litUntil !== undefined && S.on(r.litUntil)) ? S.lin(r.lit, 8) : 0;
        return (
          <div key={i} style={{display: 'grid', gridTemplateColumns: '1fr 1.25fr', alignItems: 'center', padding: `${s * 0.2}px ${s * 0.7}px`, opacity: a, background: rgba(C.gold, 0.14 * lit), borderLeft: `5px solid ${rgba(C.gold, lit)}`}}>
            <span style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>{paintLean(r.f)}</span>
            <span style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: r.c ?? P.spec}}><span style={{color: C.dim}}>↦ </span>{r.spec}</span>
          </div>
        );
      })}
      <div style={{height: s * 0.35}} />
    </div>
  );
};

// ---------------------------------------------------------------- a row of cells
export const Cells: React.FC<{x: number; y: number; vals: (string | number)[]; cw?: number; ch?: number; s?: number; lit?: (i: number) => number; dim?: (i: number) => number; color?: string}> =
  ({x, y, vals, cw = 120, ch = 96, s = 44, lit, dim, color = C.blue}) => (
    <>
      {vals.map((v, i) => {
        const l = lit ? lit(i) : 0; const d = dim ? dim(i) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x + i * (cw + 14), top: y, width: cw, height: ch, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${l > 0 ? rgba(C.gold, 0.4 + 0.6 * l) : rgba(color, 0.7)}`, background: rgba(l > 0 ? C.gold : color, 0.1 + 0.08 * l), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: C.text, opacity: 1 - 0.5 * d}}>{v}</div>
        );
      })}
    </>
  );

/** A step counter / line counter chip. */
export const Counter: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; s?: number; o?: number}> = ({x, y, t, c = C.gold, s = 34, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: s, fontWeight: 800, color: c, background: rgba(c, 0.12), border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 14, padding: '6px 18px', whiteSpace: 'nowrap'}}>{t}</div>
);

export {interpolate, CL};
