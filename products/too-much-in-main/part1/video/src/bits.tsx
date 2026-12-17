// Small pieces shared by the scenes: an empty code card to fill by hand, and one painted line of code.
import React from 'react';
import {C, MONO, rgba} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

export const mono = monoStack(MONO);
export const M: React.FC<{c?: string; children: React.ReactNode}> = ({c, children}) => <span style={{fontFamily: mono, color: c}}>{children}</span>;
/** A code card's ground and tab, without any code. */
export const Shell: React.FC<{x: number; y: number; w: number; h: number; title?: string; border?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, title, border = C.violet, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
    {title ? <div style={{position: 'absolute', left: 32, top: 10, fontFamily: mono, fontSize: 22, color: C.dim}}>{title}</div> : null}
    {children}
  </div>
);
/** One painted line; (x, y) is the top left of its text box, as rustGeom gives it. */
export const CodeLine: React.FC<{x: number; y: number; s: number; t: string; o?: number; chip?: string; style?: React.CSSProperties}> = ({x, y, s, t, o = 1, chip, style}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: o, ...(chip ? {background: '#232833', boxShadow: `0 0 0 8px #232833, 0 0 0 10.5px ${chip}, 0 12px 26px 8px rgba(0,0,0,0.4)`, borderRadius: 4} : {}), ...style}}>{paintRust(t)}</div>
);
