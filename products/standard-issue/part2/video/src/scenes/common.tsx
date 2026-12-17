// Part 2 helpers shared by the scene files. Everything drawn as a value comes from the engine.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from '../kit';
import {Session, ex, val0, TypeChip, tyColor, VALC, ERRC, CONC} from '../motifs';

export type SS = ReturnType<typeof useS>;
/** The printed value of an expression, from a fresh session (after optional setup phrases). */
export const evalV = (src: string, ...setup: string[]) => { const s = new Session(); setup.forEach(p => s.run(p)); return val0(ex(s, src)).value; };
/** The printed type of an expression. */
export const typeOf = (src: string, ...setup: string[]) => { const s = new Session(); setup.forEach(p => s.run(p)); return val0(ex(s, src)).type; };
/** The engine value of an expression, for drawing as a constructor tree. */
export const valueOf = (src: string, ...setup: string[]) => { const s = new Session(); setup.forEach(p => s.run(p)); s.run(`val it_ = ${src};`); return s.d.get('it_')!; };
/** Throws unless the reply to a phrase is a value line equal to `want` (guards drawn values against the engine). */
export const must = (got: string, want: string, where: string) => { if (got !== want) throw new Error(`${where}: engine says ${got}, scene draws ${want}`); return got; };
export const inSub = (p: string, root: string) => p === root || p.startsWith(root + '.');
/** A pattern hovering, then seating (as in Part 1). */
export const drop2 = (S: SS, hover: string | number, seat: string | number, hd = 0, sd = 0) => 0.3 * S.ease(hover, 14, hd) + 0.7 * S.ease(seat, 22, sd);

/** A value chip: gold text in a box whose rim is its type's colour. */
export const VChip: React.FC<{v: string; ty?: string; s?: number; style?: React.CSSProperties}> = ({v, ty = 'int', s = 34, style}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: s, color: VALC, padding: `${s * 0.08}px ${s * 0.36}px`, borderRadius: s * 0.3, border: `3px solid ${tyColor(ty)}`, background: rgba(C.bg, 0.92), whiteSpace: 'pre', lineHeight: 1.2, ...style}}>{v}</span>
);

/** A function drawn as a bar with a port at each end, each port edged in its type's colour. */
export const PortBar: React.FC<{x: number; y: number; w: number; dom: string; rng: string; label?: React.ReactNode; o?: number; glow?: number}> = ({x, y, w, dom, rng, label, o = 1, glow = 0}) => {
  const h = 70;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', left: 40, right: 40, top: 12, height: h - 24, borderRadius: 14, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`, boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(C.blue, 0.6 * glow)}` : undefined}} />
      {[0, 1].map(k => (
        <div key={k} style={{position: 'absolute', left: k ? w - 56 : 0, top: 0, width: 56, height: h, borderRadius: 16, background: C.bg, border: `5px solid ${tyColor(k ? rng : dom)}`, boxSizing: 'border-box'}} />
      ))}
      {label ? <div style={{position: 'absolute', left: 0, width: w, top: -52, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{label}</div> : null}
      <div style={{position: 'absolute', left: -10, top: h + 6, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: tyColor(dom), letterSpacing: 1.5, textTransform: 'uppercase'}}>{dom}</div>
      <div style={{position: 'absolute', right: -10, top: h + 6, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: tyColor(rng), letterSpacing: 1.5, textTransform: 'uppercase'}}>{rng}</div>
    </div>
  );
};

/** A numbered marker disc. */
export const Marker: React.FC<{n: number | string; x: number; y: number; p: number; c?: string}> = ({n, x, y, p, c = C.amber}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: c, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.4 + 0.6 * Math.min(1, p)})`, opacity: Math.min(1, p * 1.5)}}>{n}</div>
);

/** A row of mono tokens, each with its own colour; returns nothing fancy, just inline spans. */
export const Toks: React.FC<{t: [string, string?][]; s?: number}> = ({t, s = 40}) => (
  <span style={{fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre'}}>{t.map(([x, c], i) => <span key={i} style={{color: c || C.text}}>{x}</span>)}</span>
);

export {TypeChip, ERRC, CONC, VALC, interpolate, CL};
