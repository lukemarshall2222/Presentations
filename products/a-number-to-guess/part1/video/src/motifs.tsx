// A Line and a Crate: this video's recorded elements and its world (a market stall).
// The series cards (RustCard, TerminalCard, CompilerMessage) live in rustkit.tsx, unchanged.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {R, monoStack} from './palette';

type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const MS = monoStack(MONO);

/** Scene helpers: e = eased 0..1 from a key (0 before it), l = linear, on = reached. */
export const useP = () => {
  const S = useS();
  const e = (k: K, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const l = (k: K, n = 14, d = 0) => (S.on(k, d) ? S.lin(k, n, d) : 0);
  return {S, e, l, on: S.on};
};

/** A plain label. */
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 28, w, center, o = 1, mono, wt = 700, style, children}) => (
  o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: mono ? MS : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);

/** A ✓ or ✗ that pops on a key. */
export const Tick: React.FC<{x: number; y: number; at: K; d?: number; s?: number; cross?: boolean; color?: string; o?: number}> = ({x, y, at, d = 0, s = 44, cross, color, o = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: s, fontWeight: 900, lineHeight: 1, color: color ?? (cross ? C.red : C.green), transform: `scale(${p})`, opacity: o}}>{cross ? '✗' : '✓'}</div>;
};

/** One row drawn inside a TerminalCard (for rows whose status word is not green, or typed rows). */
export const TermRow: React.FC<{row: number; s?: number; at: K; d?: number; spans: {t: string; c?: string; b?: boolean}[]; type?: number; fill?: string; fillAt?: K}> = ({row, s = 28, at, d = 0, spans, type, fill, fillAt}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const total = spans.reduce((a, b) => a + b.t.length, 0);
  const n = type ? Math.floor(total * S.lin(at, type, d)) : total;
  let used = 0;
  const top = 46 + 22 + row * s * 1.5;
  return (
    <>
      {fill && fillAt !== undefined && S.on(fillAt) ? <div style={{position: 'absolute', left: 14, right: 14, top, height: s * 1.5, borderRadius: 6, background: rgba(fill, 0.16 * S.lin(fillAt, 10)), borderLeft: `5px solid ${rgba(fill, S.lin(fillAt, 10))}`}} /> : null}
      <div style={{position: 'absolute', left: 32, top, height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: MS, fontSize: s, whiteSpace: 'pre', color: R.termText, opacity: type ? 1 : S.lin(at, 6, d)}}>
        {spans.map((sp, i) => {
          const k = Math.max(0, Math.min(sp.t.length, n - used)); used += sp.t.length;
          return <span key={i} style={{color: sp.c ?? R.termText, fontWeight: sp.b ? 700 : undefined}}>{sp.t.slice(0, k)}</span>;
        })}
      </div>
    </>
  );
};
/** y of the middle of terminal row i, relative to the card. */
export const termRowY = (row: number, s = 28) => 46 + 22 + (row + 0.5) * s * 1.5;

/** A question card for the pause beats (gold). */
export const QCard: React.FC<{x: number; y: number; w: number; h?: number; at: K; children?: React.ReactNode}> = ({x, y, w, h, at, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 22, background: rgba(C.gold, 0.08), border: `3px solid ${rgba(C.gold, 0.75)}`, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 24}px)`}}>
      {children}
    </div>
  );
};

// ------------------------------------------------------------------ the market world
const WOOD = C.orange, WOOD_D = '#9a5a36', PAPER = '#efe4c8', INK = '#2a241a';

/** A paper tag on a string (drawn from its hole at the top centre). */
export const PaperTag: React.FC<{w: number; h: number; string?: number; children?: React.ReactNode; flip?: number; back?: React.ReactNode; style?: React.CSSProperties}> = ({w, h, string = 60, children, flip = 0, back, style}) => {
  // flip 0..1: turns over about the vertical axis; past half it shows the back
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const showBack = flip > 0.5;
  return (
    <div style={{position: 'relative', width: w, height: h + string, ...style}}>
      <div style={{position: 'absolute', left: w / 2 - 1.5, top: 0, width: 3, height: string + 12, background: rgba(C.text, 0.55)}} />
      <div style={{position: 'absolute', left: 0, top: string, width: w, height: h, transform: `scaleX(${Math.max(0.02, sx)})`}}>
        <div style={{position: 'absolute', inset: 0, background: PAPER, borderRadius: 14, clipPath: `polygon(22% 0, 78% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)`, boxShadow: '0 12px 28px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: w / 2 - 9, top: 10, width: 18, height: 18, borderRadius: 9, background: C.bg, border: `2px solid #b9a97f`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 30, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: INK, textAlign: 'center'}}>
          {showBack ? back : children}
        </div>
      </div>
    </div>
  );
};

/** A slatted stock crate, front view. lid 0..1 lifts the lid. */
export const Crate: React.FC<{w: number; h: number; label?: React.ReactNode; s?: number; color?: string; lid?: number; ghost?: boolean; files?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({w, h, label, s = 30, color = WOOD, lid = 0, ghost, files, style, children}) => {
  const slats = 3;
  const edge = ghost ? rgba(C.slate, 0.7) : WOOD_D;
  const face = ghost ? rgba(C.slate, 0.12) : color;
  return (
    <div style={{position: 'relative', width: w, height: h, ...style}}>
      {files ? [0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: w * (0.16 + i * 0.24), top: -22 + i * 6, width: w * 0.2, height: 40, background: '#e9e4d6', borderRadius: '4px 12px 0 0', border: `2px solid #b8b09c`, fontFamily: MS, fontSize: 14, color: INK, textAlign: 'center', lineHeight: '26px', transform: `rotate(${-6 + i * 6}deg)`}}>.rs</div>) : null}
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: ghost ? face : `linear-gradient(180deg, ${face}, ${WOOD_D})`, border: `4px ${ghost ? 'dashed' : 'solid'} ${edge}`, boxSizing: 'border-box', overflow: 'hidden', boxShadow: ghost ? undefined : '0 14px 30px rgba(0,0,0,0.45)'}}>
        {!ghost ? Array.from({length: slats - 1}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: ((i + 1) * h) / slats - 3, height: 5, background: rgba('#000000', 0.28)}} />) : null}
        {!ghost ? <>
          <div style={{position: 'absolute', left: 10, top: 0, bottom: 0, width: 10, background: rgba('#000000', 0.18)}} />
          <div style={{position: 'absolute', right: 10, top: 0, bottom: 0, width: 10, background: rgba('#000000', 0.18)}} />
        </> : null}
        {label !== undefined ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontWeight: 700, fontSize: s, color: ghost ? C.slate : '#2b1a0e', letterSpacing: 1, textAlign: 'center', lineHeight: 1.1}}>{label}</div> : null}
      </div>
      {lid > 0 ? (
        <div style={{position: 'absolute', left: -6, top: -14, width: w + 12, height: 16, borderRadius: 4, background: ghost ? rgba(C.slate, 0.4) : WOOD, border: `3px solid ${edge}`, transformOrigin: '0% 100%', transform: `rotate(${-lid * 28}deg)`}} />
      ) : (
        <div style={{position: 'absolute', left: -6, top: -14, width: w + 12, height: 16, borderRadius: 4, background: ghost ? rgba(C.slate, 0.4) : WOOD, border: `3px solid ${edge}`}} />
      )}
      {children}
    </div>
  );
};

/** A hanging lamp: a cord, a shade and an optional cone of light below it. */
export const Lamp: React.FC<{x: number; y: number; cord?: number; cone?: number; glow?: number; coneW?: number}> = ({x, y, cord = 60, cone = 300, glow = 1, coneW = 520}) => (
  <div style={{position: 'absolute', left: x - coneW / 2, top: y - cord, width: coneW, height: cord + 70 + cone, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: coneW / 2 - 2, top: 0, width: 4, height: cord, background: rgba(C.slate, 0.7)}} />
    {glow > 0 ? <div style={{position: 'absolute', left: 0, top: cord + 56, width: coneW, height: cone, opacity: glow, background: `linear-gradient(180deg, ${rgba('#ffe7a8', 0.30)}, ${rgba('#ffe7a8', 0.05)})`, clipPath: `polygon(${50 - 9}% 0, ${50 + 9}% 0, 100% 100%, 0 100%)`}} /> : null}
    <div style={{position: 'absolute', left: coneW / 2 - 70, top: cord, width: 140, height: 60, background: '#3b4250', border: `3px solid ${C.slate}`, borderBottom: 'none', clipPath: 'polygon(28% 0, 72% 0, 100% 100%, 0 100%)'}} />
    <div style={{position: 'absolute', left: coneW / 2 - 22, top: cord + 44, width: 44, height: 22, borderRadius: '0 0 22px 22px', background: glow > 0 ? `rgba(255,231,168,${0.4 + 0.6 * glow})` : '#555b66'}} />
  </div>
);

/** The stall's counter: a wooden plank with a front board. */
export const Counter: React.FC<{x: number; y: number; w: number; h?: number}> = ({x, y, w, h = 90}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', left: -12, right: -12, top: 0, height: 18, borderRadius: 6, background: '#c57a4c', border: `3px solid ${WOOD_D}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 18, bottom: 0, background: `repeating-linear-gradient(90deg, ${rgba(WOOD, 0.55)} 0 118px, ${rgba(WOOD_D, 0.7)} 118px 124px)`, borderRadius: '0 0 8px 8px', border: `3px solid ${WOOD_D}`, borderTop: 'none'}} />
  </div>
);

/** A wooden post (the stall's upright) with a pin helper. */
export const Post: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 34, height: h, background: `linear-gradient(90deg, ${WOOD_D}, ${WOOD}, ${WOOD_D})`, borderRadius: 6, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}} />
);
export const Pin: React.FC<{x: number; y: number; lift?: number; c?: string}> = ({x, y, lift = 0, c = C.red}) => (
  <div style={{position: 'absolute', left: x - 13, top: y - 13 - lift * 46, width: 26, height: 26, borderRadius: 13, background: c, border: `3px solid ${rgba('#000000', 0.35)}`, boxShadow: `0 ${4 + lift * 16}px ${8 + lift * 10}px rgba(0,0,0,0.5)`, transform: `rotate(${lift * 20}deg)`}} />
);

/** A clipboard (for the delivery note, the stocktake sheet and the stock list). */
export const Clipboard: React.FC<{w: number; h: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w, h, children, style}) => (
  <div style={{position: 'relative', width: w, height: h, ...style}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#6b4a32', border: `3px solid ${WOOD_D}`, boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: 18, right: 18, top: 34, bottom: 18, borderRadius: 8, background: '#22262e', border: `2px solid ${rgba(PAPER, 0.35)}`}} />
    <div style={{position: 'absolute', left: w / 2 - 80, top: -12, width: 160, height: 44, borderRadius: 10, background: 'linear-gradient(180deg, #c9ced6, #8d939e)', border: `2px solid #5d636e`}} />
    <div style={{position: 'absolute', left: 18, right: 18, top: 34, bottom: 18}}>{children}</div>
  </div>
);

/** The supplier's hand cart: a flat bed on two wheels with a handle. */
export const Cart: React.FC<{w: number}> = ({w}) => (
  <div style={{position: 'relative', width: w, height: 90}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 22, borderRadius: 6, background: WOOD, border: `3px solid ${WOOD_D}`}} />
    <div style={{position: 'absolute', right: -90, top: -70, width: 110, height: 8, borderRadius: 4, background: C.slate, transformOrigin: '0% 50%', transform: 'rotate(-35deg)'}} />
    {[0.18, 0.82].map((p, i) => <div key={i} style={{position: 'absolute', left: w * p - 32, top: 22, width: 64, height: 64, borderRadius: 32, border: `8px solid ${C.slate}`, background: C.bg, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 20, top: 20, width: 8, height: 8, borderRadius: 4, background: C.slate}} />
    </div>)}
  </div>
);

/** The version ruler: a slate rule with ticks, and the ^0.8.5 band on it (lo at x0, open end short of x1). */
export const Ruler: React.FC<{x: number; y: number; w: number; ticks: {x: number; t: string}[]; band?: {x0: number; x1: number; p: number; c?: string; fill?: number; closeL?: number; openR?: number}; o?: number; s?: number}> = ({x, y, w, ticks, band, o = 1, s = 28}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <div style={{position: 'absolute', left: x, top: y - 3, width: w, height: 6, borderRadius: 3, background: C.slate}} />
    {ticks.map((t, i) => <React.Fragment key={i}>
      <div style={{position: 'absolute', left: t.x - 2, top: y - 16, width: 4, height: 32, background: C.slate}} />
      <div style={{position: 'absolute', left: t.x - 100, width: 200, top: y + 24, textAlign: 'center', fontFamily: MS, fontSize: s, fontWeight: 700, color: C.slate}}>{t.t}</div>
    </React.Fragment>)}
    {band && band.p > 0 ? (() => {
      const c = band.c ?? C.gold;
      const x1 = lerp(band.x0, band.x1, band.p);
      const fillC = band.fill ? interpolateColor(c, C.green, band.fill) : c;
      return <>
        <div style={{position: 'absolute', left: band.x0, top: y - 40, width: x1 - band.x0, height: 26, borderRadius: 6, background: rgba(fillC, 0.35 + 0.35 * (band.fill ?? 0)), border: `3px solid ${fillC}`, boxSizing: 'border-box'}} />
        {band.closeL ? <div style={{position: 'absolute', left: band.x0 - 12, top: y - 48, width: 12, height: 42, borderRadius: 3, background: fillC, opacity: band.closeL}} /> : null}
        {band.openR ? <div style={{position: 'absolute', left: band.x1 - 4, top: y - 50, width: 30, height: 46, boxSizing: 'border-box', border: `4px solid ${fillC}`, borderLeft: 'none', borderRadius: '0 10px 10px 0', opacity: band.openR}} /> : null}
      </>;
    })() : null}
  </div>
);
const hx = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const interpolateColor = (a: string, b: string, t: number) => {
  const A = hx(a), B = hx(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp01(t))).toString(16).padStart(2, '0')).join('');
};

// ------------------------------------------------------------------ the string strip (recurring 5)
export type Cell = {t: string; nl?: boolean; o?: number; dy?: number; pulse?: number; ring?: string; c?: string; hidden?: boolean};
export const CELL = 70;
/** A String drawn as a row of cells, name on a tag at the left. cells = [] draws a bare pair of brackets. */
export const Strip: React.FC<{x: number; y: number; name: string; cells: Cell[]; nameO?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, name, cells, style, children}) => {
  const TAGW = Math.max(110, name.length * 24 + 52);
  const empty = cells.length === 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, height: CELL, ...style}}>
      <div style={{position: 'absolute', left: 0, top: 10, width: TAGW, height: CELL - 20, background: PAPER, borderRadius: '10px 4px 4px 10px', clipPath: 'polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%)', display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', fontFamily: MS, fontSize: 28, fontWeight: 700, color: INK}}>{name}</div>
      <div style={{position: 'absolute', left: TAGW + 10, top: 0, height: CELL, display: 'flex', alignItems: 'center', gap: 6}}>
        <div style={{fontFamily: MS, fontSize: 52, color: C.slate, lineHeight: 1}}>[</div>
        {cells.map((c, i) => (
          <div key={i} style={{width: CELL - 8, height: CELL - 8, borderRadius: 10, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: c.o ?? 1,
            transform: `translateY(${c.dy ?? 0}px) scale(${1 + 0.12 * (c.pulse ?? 0)})`,
            background: c.hidden ? 'transparent' : c.nl ? rgba(C.red, 0.18) : rgba(C.gold, 0.12), border: `3px solid ${c.ring ?? (c.hidden ? 'transparent' : c.nl ? rgba(C.red, 0.85) : rgba(C.gold, 0.7))}`,
            fontFamily: MS, fontSize: c.nl ? 30 : 38, fontWeight: 700, color: c.c ?? (c.nl ? '#ff8f8f' : C.gold)}}>{c.hidden ? '' : c.t}</div>
        ))}
        {empty ? <div style={{width: 18}} /> : null}
        <div style={{fontFamily: MS, fontSize: 52, color: C.slate, lineHeight: 1}}>]</div>
      </div>
      {children}
    </div>
  );
};
/** x of the left edge of cell i, relative to the strip. */
export const cellX = (name: string, i: number) => Math.max(110, name.length * 24 + 52) + 10 + 31 + 6 + i * (CELL - 8 + 6);

/** A key cap. */
export const KeyCap: React.FC<{t: string; w?: number; s?: number; c?: string}> = ({t, w = 90, s = 36, c = C.gold}) => (
  <div style={{width: w, height: 84, boxSizing: 'border-box', borderRadius: 14, background: 'linear-gradient(180deg, #3a404d, #262b35)', border: `3px solid ${rgba(c, 0.8)}`, borderBottomWidth: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: s, fontWeight: 700, color: c}}>{t}</div>
);

/** A folder icon. */
export const Folder: React.FC<{w?: number; c?: string; open?: number}> = ({w = 120, c = C.blue, open = 0}) => (
  <div style={{position: 'relative', width: w, height: w * 0.78}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w * 0.42, height: w * 0.2, borderRadius: '8px 8px 0 0', background: rgba(c, 0.85)}} />
    <div style={{position: 'absolute', left: 0, top: w * 0.14, width: w, height: w * 0.64, borderRadius: 10, background: rgba(c, 0.55), border: `3px solid ${c}`, boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: 0, top: w * 0.26, width: w, height: w * 0.52, borderRadius: 10, background: rgba(c, 0.85), transformOrigin: '50% 100%', transform: `skewX(${-open * 14}deg) scaleY(${1 - open * 0.25})`}} />
  </div>
);

/** A strike-through line across a box. */
export const Strike: React.FC<{w: number; p: number; c?: string; top?: number}> = ({w, p, c = C.red, top = 50}) => (
  p <= 0 ? null : <div style={{position: 'absolute', left: -8, top: `${top}%`, width: (w + 16) * p, height: 5, borderRadius: 3, background: c, transform: 'rotate(-8deg)', transformOrigin: '0 50%'}} />
);
