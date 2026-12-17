// Fx applies @remotion/effects to a block of HTML/SVG (pass [] to render it plainly).
// Keep each wrapper inside the frame and at full opacity (REMOTION_GUIDE.md §8, HtmlInCanvas limits).
import React from 'react';
import {HtmlInCanvas} from 'remotion';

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
