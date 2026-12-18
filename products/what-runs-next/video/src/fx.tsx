// Fx applies @remotion/effects to a block of HTML or SVG (pass [] to render it plainly);
// Illus labels anything drawn for the video rather than taken from the source.
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, rgba, useS} from './kit';
type K = string | number;

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w: w0, h: h0, effects, children, style}) => {
  // HtmlInCanvas needs whole-pixel sizes
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
      {effects.length ? (
        <HtmlInCanvas width={w} height={h} effects={effects}>
          <div style={{position: 'relative', width: w, height: h}}>{children}</div>
        </HtmlInCanvas>
      ) : <div style={{position: 'relative', width: w, height: h}}>{children}</div>}
    </div>
  );
};

export const Illus: React.FC<{x: number; y: number; t?: string; at?: K; d?: number}> = ({x, y, t = 'illustration', at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.82)}}>{t}</div>;
};
