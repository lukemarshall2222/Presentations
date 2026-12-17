// Before You Unfold's own pieces (the goal view, code panel and palette are the Aeneas series' shared files):
//   Leaflet   the tri-fold leaflet (S0002 road map; S0902 closes it)
//   Fx, Illus, Lab, L, Counter   effect wrapper, "for example" tag, small labels, inline Lean, chip
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {P, monoStack} from './palette';
import {paintLean} from './lean';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const charW = (s: number) => s * 0.6;

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; style?: React.CSSProperties; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, style, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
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
export const L: React.FC<{t: string; c?: string; s?: number}> = ({t, c, s}) => <span style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>{paintLean(t, c)}</span>;
export const Counter: React.FC<{x: number; y: number; t: React.ReactNode; c?: string; s?: number; o?: number}> = ({x, y, t, c = C.gold, s = 34, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: s, fontWeight: 800, color: c, background: rgba(c, 0.12), border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 14, padding: '6px 18px', whiteSpace: 'nowrap'}}>{t}</div>
);

// ---------------------------------------------------------------- the tri-fold leaflet
/** open: 0 = folded (cover only), 1 = flat (three panels). Panels are w wide, h high; the cover is the middle panel's front. */
export const Leaflet: React.FC<{x: number; y: number; w: number; h: number; open: number; cover: React.ReactNode; panels: React.ReactNode[]; back?: React.ReactNode; scale?: number}> =
  ({x, y, w, h, open, cover, panels, back, scale = 1}) => {
    const paper = '#e9edf6', ink = '#1a2140';
    const face: React.CSSProperties = {position: 'absolute', top: 0, width: w, height: h, boxSizing: 'border-box', borderRadius: 10, background: paper, color: ink, fontFamily: FONT, backfaceVisibility: 'hidden', boxShadow: '0 16px 40px rgba(0,0,0,0.45)', overflow: 'hidden'};
    const angL = lerp(-178, 0, open), angR = lerp(178, 0, open);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w * 3, height: h, transform: `scale(${scale})`, transformOrigin: '50% 0', perspective: 2400}}>
        {/* middle panel */}
        <div style={{...face, left: w}}>{open > 0.5 ? panels[1] : (back ?? cover)}</div>
        {/* left flap: hinged on its right edge */}
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '100% 50%', transform: `rotateY(${angL}deg)`, transformStyle: 'preserve-3d', zIndex: open < 0.5 ? 3 : 1}}>
          <div style={{...face, left: 0}}>{panels[0]}</div>
          <div style={{...face, left: 0, transform: 'rotateY(180deg)', background: '#dfe4f0'}}>{open < 0.5 ? cover : null}</div>
        </div>
        {/* right flap: hinged on its left edge */}
        <div style={{position: 'absolute', left: 2 * w, top: 0, width: w, height: h, transformOrigin: '0% 50%', transform: `rotateY(${angR}deg)`, transformStyle: 'preserve-3d', zIndex: 2}}>
          <div style={{...face, left: 0}}>{panels[2]}</div>
          <div style={{...face, left: 0, transform: 'rotateY(180deg)', background: '#dfe4f0'}} />
        </div>
      </div>
    );
  };

export {interpolate, CL};
