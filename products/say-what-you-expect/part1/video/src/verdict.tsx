// The verdict tab: the sign for a test's result, shared unchanged by both of this project's videos.
// (x, y) is the point on the test card's right edge where the tab attaches (its vertical middle); the
// tab slides out from behind that edge on its cue. Place it AFTER the card, so it draws above it.
// Width: 'ok' 92·s, 'FAILED' 172·s, 'ignored' 190·s; height 54·s (verdictW gives the width).
import React from 'react';
import {C, MONO, useS, rgba} from './kit';
import {monoStack} from './palette';

type V = 'ok' | 'FAILED' | 'ignored';
const COL: Record<V, string> = {ok: C.green, FAILED: C.red, ignored: C.gold};
const W: Record<V, number> = {ok: 92, FAILED: 172, ignored: 190};
export const verdictW = (v: V, s = 1) => W[v] * s;

export const Verdict: React.FC<{x: number; y: number; v: V; at: string | number; d?: number; s?: number}> = ({x, y, v, at, d = 0, s = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d, {damping: 13, stiffness: 150, mass: 0.7});
  const c = COL[v], w = W[v] * s, h = 54 * s;
  return (
    <div style={{position: 'absolute', left: x, top: y - h / 2, width: w, height: h, clipPath: `inset(${-30 * s}px ${-40 * s}px ${-40 * s}px 0px)`}}>
      <div style={{position: 'absolute', inset: 0, left: -30 * s, transform: `translateX(${(p - 1) * (w + 4)}px)`,
        borderRadius: `0 ${12 * s}px ${12 * s}px 0`, background: `linear-gradient(180deg, ${c}, ${c} 55%, ${rgba(c, 0.82)}), #000`,
        boxShadow: `0 ${8 * s}px ${18 * s}px rgba(0,0,0,0.45), inset 0 ${2 * s}px 0 rgba(255,255,255,0.35), inset 0 ${-3 * s}px 0 rgba(0,0,0,0.18)`}}>
        <div style={{position: 'absolute', left: 30 * s, right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: monoStack(MONO), fontSize: 32 * s, fontWeight: 700, color: '#14171c', whiteSpace: 'pre'}}>{v}</div>
      </div>
      {/* the card edge's shadow on the tab, so it reads as coming out from behind it */}
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 12 * s, background: 'linear-gradient(90deg, rgba(0,0,0,0.45), transparent)', opacity: Math.min(1, p)}} />
    </div>
  );
};
