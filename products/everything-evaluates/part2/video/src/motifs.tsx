// Build It, Take It Apart: this video's recurring elements and its carpenter's-workshop props.
// The constructor frame (an open lilac joinery frame, no lid: a tab naming the constructor, one slot per field),
// the stencil (a dashed plywood template of the same footprint, with named holes), the bead-string (a cord with
// a zero cap on the right and one bead per succ, outermost on the left), evaluation steps joined by ⇒, and the
// helpers that place things on a LeanCard's grid. Positions are in the 1920×1080 frame unless a component says local.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintLean} from './lean';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

/** Pale wood, for workshop props (drawn in line, faintly hatched). */
export const WOOD = '#c8b48c';
export const hatch = (a = 0.09) => `repeating-linear-gradient(135deg, ${rgba(WOOD, a)} 0 2px, transparent 2px 13px)`;

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Painted Lean inline. */
export const L = (t: string, k: React.Key = 'l') => <>{paintLean(t, k)}</>;

/** A caption on a key (centred in w unless left). */
export const Cap: React.FC<{at: K; d?: number; y: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; it?: boolean; w8?: number; from?: any; children?: React.ReactNode}> = ({at, d = 0, y, x = 100, w = 1720, c = C.text, s = 32, out, left, it = true, w8 = 600, from = 'fade', children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from={from} out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: it ? 'italic' : 'normal', fontWeight: w8, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** Absolute div at x,y with a given opacity (nothing rendered at 0). */
export const At: React.FC<{x: number; y: number; o?: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, o = 1, w, h, style, children}) =>
  o <= 0.001 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, o), ...style}}>{children}</div>;

// ---------------------------------------------------------------- code grid
/** Geometry of a LeanCard at (x, y) with font size s (and a title bar or not): line tops and column x. */
export const cg = (x: number, y: number, s = 28, title = false) => {
  const lh = s * 1.45, cw = s * 0.6, padL = s * 0.8;
  const top = y + 2 + (title ? s * 0.72 * 1.25 + s * 0.68 + 1 : 0) + s * 0.5;
  return {
    lh, cw,
    /** top of line l (1-based) */
    line: (l: number) => top + (l - 1) * lh,
    /** x of column c (0-based) */
    col: (c: number) => x + 2 + padL + c * cw,
  };
};
type G = ReturnType<typeof cg>;
/** A highlight on a LeanCard: columns a..b (end exclusive) of line l. kind: fill (soft box), ring (outline), under. */
export const CHi: React.FC<{g: G; l: number; a: number; b: number; c?: string; o?: number; kind?: 'fill' | 'ring' | 'under'; pad?: number}> = ({g, l, a, b, c = C.gold, o = 1, kind = 'fill', pad = 4}) => {
  if (o <= 0.001) return null;
  const x = g.col(a) - pad, w = (b - a) * g.cw + 2 * pad, y = g.line(l) + 2, h = g.lh - 4;
  if (kind === 'under') return <div style={{position: 'absolute', left: x, top: y + h - 2, width: w, height: 4, borderRadius: 2, background: c, opacity: o}} />;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 8, opacity: o, boxSizing: 'border-box',
    background: kind === 'fill' ? rgba(c, 0.2) : undefined, border: `${kind === 'ring' ? 3 : 2}px solid ${rgba(c, kind === 'ring' ? 1 : 0.7)}`, boxShadow: kind === 'fill' ? `0 0 18px ${rgba(c, 0.35)}` : undefined}} />;
};

// ---------------------------------------------------------------- the constructor frame (recurring 2)
export type Slot = {n: string; v?: React.ReactNode; vo?: number; vc?: string; vdy?: number; vdx?: number; lit?: number; lc?: string; empty?: boolean};
export const FR = {pad: 20, lab: 34, sh: 92, gap: 18, tabH: 46};
/** Width and height of a frame with n slots of width sw. */
export const frameSize = (n: number, sw = 150, sh = FR.sh) => ({w: FR.pad * 2 + Math.max(0, n) * sw + Math.max(0, n - 1) * FR.gap + (n === 0 ? 120 : 0), h: FR.pad * 2 + (n ? FR.lab + sh : 60)});
/** Slot i's box (frame-local). */
export const slotBox = (i: number, sw = 150, sh = FR.sh) => ({x: FR.pad + i * (sw + FR.gap), y: FR.pad + FR.lab, w: sw, h: sh});

/**
 * The constructor frame: an open lilac joinery frame (left, right and bottom rails, no lid), a filled tab above
 * its top-left naming the constructor, and one recessed slot per field with the field name over it and the value
 * (gold) inside. tabP writes the tab's text (0..1); sq < 1 racks the frame out of square; c recolours the rails.
 */
export const Frame: React.FC<{x: number; y: number; tab?: string; tabP?: number; slots: Slot[]; sw?: number; sh?: number; o?: number; c?: string; tabC?: string; sq?: number; glow?: number; vs?: number; scale?: number; origin?: string; style?: React.CSSProperties; noTab?: boolean; tabS?: number; minW?: number}> =
  ({x, y, tab = 'Point.mk', tabP = 1, slots, sw = 150, sh = FR.sh, o = 1, c = C.violet, tabC, sq = 1, glow = 0, vs = 36, scale = 1, origin = '0 0', style, noTab, tabS = 26, minW = 0}) => {
    if (o <= 0.001) return null;
    const fz = frameSize(slots.length, sw, sh), w = Math.max(fz.w, minW), h = fz.h;
    const tc = tabC || c;
    const shown = tab.slice(0, Math.round(tab.length * clamp01(tabP)));
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${scale}) skewX(${(1 - sq) * -9}deg)`, transformOrigin: origin, ...style}}>
        {/* rails: left, right, bottom; the top is open */}
        <div style={{position: 'absolute', inset: 0, borderLeft: `8px solid ${c}`, borderRight: `8px solid ${c}`, borderBottom: `8px solid ${c}`, borderRadius: '0 0 14px 14px', background: rgba(c, 0.07), boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(c, 0.55 * glow)}` : '0 14px 30px rgba(0,0,0,0.35)'}} />
        {/* short stubs at the top of each upright, so the frame reads as open */}
        <div style={{position: 'absolute', left: 0, top: 0, width: 26, height: 8, background: c, borderRadius: 3}} />
        <div style={{position: 'absolute', right: 0, top: 0, width: 26, height: 8, background: c, borderRadius: 3}} />
        {!noTab ? (
          <div style={{position: 'absolute', left: 0, top: -FR.tabH + 4, height: FR.tabH - 8, minWidth: 40, padding: '0 16px', borderRadius: '10px 10px 0 0', background: tc, display: 'flex', alignItems: 'center', ...txt(tabS, 700, C.bg, true)}}>{shown || ' '}</div>
        ) : null}
        {slots.map((s, i) => {
          const b = slotBox(i, sw, sh);
          const lit = s.lit || 0;
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: b.x, top: b.y - 32, width: b.w, textAlign: 'center', ...txt(24, 700, s.lc || mix(C.dim, C.text, lit), true)}}>{s.n}</div>
              <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box', borderRadius: 10, background: '#111318', border: `2.5px solid ${mix(rgba(c, 0.55), C.gold, lit)}`, boxShadow: `inset 0 6px 12px rgba(0,0,0,0.6)${lit ? `, 0 0 ${20 * lit}px ${rgba(C.gold, 0.5 * lit)}` : ''}`}} />
              {s.v !== undefined && (s.vo ?? 1) > 0 ? (
                <div style={{position: 'absolute', left: b.x + (s.vdx || 0), top: b.y + (s.vdy || 0), width: b.w, height: b.h, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: s.vo ?? 1, ...txt(vs, 700, s.vc || C.gold, true)}}>{s.v}</div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

/** A gold value tile (a loose part before it is seated). */
export const Tile: React.FC<{x: number; y: number; v: string; o?: number; w?: number; h?: number; s?: number; c?: string}> = ({x, y, v, o = 1, w = 130, h = 76, s = 36, c = C.gold}) =>
  o <= 0.001 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 10, background: rgba(c, 0.14), border: `3px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 700, c, true)}}>{v}</div>;

// ---------------------------------------------------------------- the stencil (recurring 3)
export type Hole = {n: string; o?: number; c?: string};
/**
 * A pattern as a plywood stencil: a dashed outline cut to a constructor's shape (the same footprint as a Frame
 * with as many slots as holes), lettered with its pattern; each hole is dashed, its name in green once named.
 * fit 0..1 turns the outline green; miss 0..1 dims it.
 */
export const Stencil: React.FC<{x: number; y: number; label?: React.ReactNode; holes: Hole[]; sw?: number; sh?: number; o?: number; fit?: number; miss?: number; named?: number; c?: string; scale?: number; labelS?: number; style?: React.CSSProperties; slotless?: boolean; labelY?: number; glow?: number}> =
  ({x, y, label, holes, sw = 150, sh = FR.sh, o = 1, fit = 0, miss = 0, named = 0, c = C.violet, scale = 1, labelS = 28, style, slotless, labelY = -50, glow = 0}) => {
    if (o <= 0.001) return null;
    const {w, h} = frameSize(holes.length, sw, sh);
    const col = mix(c, C.green, fit);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o * (1 - 0.65 * miss), transform: `scale(${scale})`, transformOrigin: '0 0', ...style}}>
        <div style={{position: 'absolute', inset: -6, borderRadius: 16, border: `4px dashed ${col}`, background: `${hatch(0.07)}, ${rgba(col, 0.05)}`, boxShadow: fit || glow ? `0 0 ${24 * fit + 30 * glow}px ${rgba(C.green, 0.45 * fit + 0.4 * glow)}` : undefined}} />
        {label ? <div style={{position: 'absolute', left: -6, top: labelY, ...txt(labelS, 700, col, true)}}>{label}</div> : null}
        {slotless ? null : holes.map((hh, i) => {
          const b = slotBox(i, sw, sh);
          const hc = hh.c || C.green;
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box', borderRadius: 10, border: `3px dashed ${rgba(col, 0.85)}`}} />
              <div style={{position: 'absolute', left: b.x, top: b.y - 34, width: b.w, textAlign: 'center', opacity: (hh.o ?? 1) * named, ...txt(28, 800, hc, true)}}>{hh.n}</div>
            </React.Fragment>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- the bead-string (recurring 4)
export type BeadMod = {dx?: number; dy?: number; o?: number; dash?: boolean; c?: string; s?: number; glow?: number; ghost?: number};
/** x of bead i's centre (0 = outermost, leftmost) on a string of n beads whose cap's left edge is at capX. */
export const beadX = (capX: number, n: number, i: number, gap = 58) => capX - 10 - (n - i - 0.5) * gap;
/**
 * A Nat as a bead-string (SVG, local or frame coords): a cord, a zero cap on the right (its left edge at x),
 * one lilac bead per succ, the outermost on the left. mod(i) shifts, fades or dashes bead i.
 */
export const Beads: React.FC<{x: number; y: number; n: number; gap?: number; r?: number; o?: number; cap?: boolean; capLabel?: string; capGlow?: number; cord?: number; mod?: (i: number) => BeadMod | undefined; c?: string; capDx?: number; cordFrom?: number}> =
  ({x, y, n, gap = 58, r = 23, o = 1, cap = true, capLabel = 'zero', capGlow = 0, cord, mod, c = C.violet, capDx = 0, cordFrom}) => {
    if (o <= 0.001) return null;
    const x0 = cordFrom ?? (n ? beadX(x, n, 0, gap) - r - 18 : x - 50);
    return (
      <g opacity={o}>
        <line x1={x0} y1={y} x2={x + capDx} y2={y} stroke={C.dim} strokeWidth={4} strokeLinecap="round" opacity={cord ?? 0.9} />
        {cap ? (
          <g transform={`translate(${x + capDx},0)`}>
            {capGlow ? <rect x={-8} y={y - 42} width={82} height={84} rx={16} fill="none" stroke={C.gold} strokeWidth={4} opacity={capGlow} /> : null}
            <rect x={0} y={y - 34} width={66} height={68} rx={12} fill={rgba(C.violet, 0.12)} stroke={c} strokeWidth={4} />
            <rect x={44} y={y - 34} width={22} height={68} rx={6} fill={c} opacity={0.8} />
            {capLabel ? <text x={33} y={y + 66} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24} fontWeight={700}>{capLabel}</text> : null}
          </g>
        ) : null}
        {Array.from({length: n}, (_, i) => {
          const m = (mod && mod(i)) || {};
          const bo = m.o ?? 1;
          if (bo <= 0.001) return null;
          const cx = beadX(x, n, i, gap) + (m.dx || 0), cy = y + (m.dy || 0), rr = r * (m.s ?? 1), bc = m.c || c;
          return (
            <g key={i} opacity={bo}>
              {m.glow ? <circle cx={cx} cy={cy} r={rr + 9} fill="none" stroke={C.gold} strokeWidth={4} opacity={m.glow} /> : null}
              <circle cx={cx} cy={cy} r={rr} fill={m.dash ? 'none' : rgba(bc, 0.28 + 0.5 * (1 - (m.ghost || 0)))} stroke={bc} strokeWidth={4} strokeDasharray={m.dash ? '7 6' : undefined} />
              {!m.dash ? <ellipse cx={cx - rr * 0.32} cy={cy - rr * 0.38} rx={rr * 0.28} ry={rr * 0.18} fill="#ffffff" opacity={0.35 * (1 - (m.ghost || 0))} /> : null}
            </g>
          );
        })}
      </g>
    );
  };

// ---------------------------------------------------------------- evaluation steps
export type Step = {t: string; at: K; glow?: string; glowAt?: K; glowOut?: K; c?: string; first?: boolean};
/** Evaluation steps: rows of Lean joined by ⇒, each arriving on a key; a substring can glow gold before it changes. */
export const Steps: React.FC<{x: number; y: number; rows: Step[]; s?: number; gap?: number; arrowC?: string; o?: number}> = ({x, y, rows, s = 28, gap = 14, arrowC = C.dim, o = 1}) => {
  const S = useS();
  const lh = s * 1.45 + gap;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {rows.map((r, i) => {
        if (!S.on(r.at)) return null;
        const p = S.ease(r.at, 12);
        const gi = r.glow ? r.t.indexOf(r.glow) : -1;
        const gOn = r.glow && S.on(r.glowAt ?? r.at) && (r.glowOut === undefined || !S.on(r.glowOut)) ? S.lin(r.glowAt ?? r.at, 8) : 0;
        const first = r.first ?? i === 0;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: i * lh + (1 - p) * 14, opacity: p, whiteSpace: 'pre', display: 'flex', alignItems: 'center'}}>
            <span style={{...txt(s, 700, arrowC, true), width: s * 1.6, display: 'inline-block'}}>{first ? '' : '⇒'}</span>
            <span style={{...txt(s, 500, r.c || C.text, true), position: 'relative'}}>
              {gi >= 0 && gOn > 0 ? <span style={{position: 'absolute', left: gi * s * 0.6 - 4, top: -2, width: r.glow!.length * s * 0.6 + 8, height: s * 1.4, borderRadius: 8, background: rgba(C.gold, 0.22 * gOn), border: `2px solid ${rgba(C.gold, 0.8 * gOn)}`, boxShadow: `0 0 16px ${rgba(C.gold, 0.4 * gOn)}`}} /> : null}
              <span style={{position: 'relative'}}>{r.c ? r.t : paintLean(r.t, i)}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
};

/** A small ✓ or ✗ in a circle (SVG-free), beside a result. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; o?: number; s?: number}> = ({x, y, ok = true, o = 1, s = 44}) =>
  o <= 0.001 ? null : <div style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s / 2, opacity: o, border: `3px solid ${ok ? C.green : C.red}`, background: rgba(ok ? C.green : C.red, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s * 0.62, 800, ok ? C.green : C.red), transform: `scale(${0.6 + 0.4 * o})`}}>{ok ? '✓' : '✗'}</div>;

/** A teal type tag on a string (hung from a point above it). */
export const HangTag: React.FC<{x: number; y: number; t: string; len?: number; o?: number; c?: string; s?: number; swing?: number}> = ({x, y, t, len = 46, o = 1, c = C.teal, s = 28, swing = 0}) =>
  o <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transformOrigin: '0 0', transform: `rotate(${swing}deg)`}}>
      <div style={{position: 'absolute', left: -1.5, top: 0, width: 3, height: len, background: rgba(c, 0.8)}} />
      <div style={{position: 'absolute', left: -7, top: -7, width: 14, height: 14, borderRadius: 7, background: C.gold}} />
      <div style={{position: 'absolute', left: -30, top: len, padding: '6px 16px', borderRadius: '6px 14px 14px 6px', background: rgba(c, 0.14), border: `2.5px solid ${c}`, ...txt(s, 700, c, true)}}>{paintLean(t, 'tag')}</div>
    </div>
  );

// ---------------------------------------------------------------- an infoview with a fixed row grid
/** Geometry of a Says strip: row tops and column x, so marks can sit on its text. */
export const sg = (x: number, y: number, s = 26) => {
  const lh = s * 1.45, cw = s * 0.6, padL = s * 0.7 + 2, top = y + 2 + 8 + 34;
  return {lh, cw, line: (l: number) => top + (l - 1) * lh, col: (c: number) => x + padL + c * cw};
};
/** What Lean replies, in the Info look (teal edge, "Lean says"), with rows on a fixed grid (see sg). */
export const Says: React.FC<{x: number; y: number; w: number; s?: number; rows: {t: string; at?: K; c?: string; dim?: number}[]; at?: K; out?: K; title?: string; c?: string; minRows?: number}> = ({x, y, w, s = 26, rows, at = 0, out, title = 'Lean says', c = C.teal, minRows}) => {
  const S = useS();
  const lh = s * 1.45;
  const n = Math.max(minRows ?? rows.length, 1);
  return (
    <In at={at} out={out} x={x} y={y} w={w} from="up">
      <div style={{position: 'relative', boxSizing: 'border-box', width: '100%', height: 2 + 8 + 34 + n * lh + 12, borderRadius: 14, background: rgba(c, 0.07), border: `2px solid ${rgba(c, 0.8)}`}}>
        <div style={{position: 'absolute', left: s * 0.7, top: 8, ...txt(22, 700, c)}}>{title}</div>
        {rows.map((r, i) => {
          if (r.at !== undefined && !S.on(r.at)) return null;
          const p = r.at === undefined ? 1 : S.ease(r.at, 12);
          return <div key={i} style={{position: 'absolute', left: s * 0.7, top: 8 + 34 + i * lh + (1 - p) * 10, opacity: p * (1 - 0.6 * (r.dim || 0)), fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: r.c || C.text}}>{r.c ? r.t : paintLean(r.t, i)}</div>;
        })}
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- the wooden form (a structure declaration)
/** A structure's declaration as an empty wooden form (illustration): the Frame's footprint, pale-wood outline,
    one dashed cavity per field, the type name stamped teal on its side. lit[i] lights cavity i. */
export const Form: React.FC<{x: number; y: number; fields: string[]; sw?: number; sh?: number; o?: number; stamp?: string; lit?: number[]; bad?: number[]; scale?: number; extraW?: number}> = ({x, y, fields, sw = 150, sh = FR.sh, o = 1, stamp, lit = [], bad = [], scale = 1, extraW = 0}) => {
  if (o <= 0.001) return null;
  const {w, h} = frameSize(fields.length, sw, sh);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w + extraW, height: h, opacity: o, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `3px solid ${rgba(WOOD, 0.75)}`, background: `${hatch(0.1)}, ${rgba(WOOD, 0.05)}`}} />
      {fields.map((f, i) => {
        const b = slotBox(i, sw, sh);
        const l = lit[i] || 0, bd = bad[i] || 0;
        const bc = bd ? mix(rgba(WOOD, 0.7), C.red, bd) : mix(rgba(WOOD, 0.7), C.gold, l);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: b.x, top: b.y - 32, width: b.w, textAlign: 'center', ...txt(24, 700, bd ? mix(C.dim, C.red, bd) : mix(C.dim, C.text, l), true)}}>{f}</div>
            <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box', borderRadius: 8, border: `3px dashed ${bc}`, background: '#121419', boxShadow: l ? `0 0 ${16 * l}px ${rgba(C.gold, 0.45 * l)}` : undefined}} />
          </React.Fragment>
        );
      })}
      {stamp ? <div style={{position: 'absolute', right: -14 - extraW * 0, bottom: -18, padding: '2px 12px', borderRadius: 6, background: C.bg, border: `2px solid ${C.teal}`, ...txt(24, 700, C.teal, true)}}>{stamp}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- stencils for Nat patterns
/** Local geometry of a Nat stencil: the socket for the outer bead (succ) or the cap (zero), and the hole for k. */
export const NS = {h: 140, sock: 62, holeX: 112};
/** Where to put a bead-string's cap (its left edge) so that it sits in a NatStencil at x (n beads). */
export const capUnder = (x: number, kind: 'zero' | 'succ', n: number, w = 340, gap = 58) => kind === 'zero' ? x + w / 2 - 33 : x + NS.sock + 10 + (n - 0.5) * gap;
/**
 * A pattern on Nat as a plywood stencil (recurring 3): `Nat.zero` has one cap-shaped socket; `Nat.succ k` has a
 * round socket for the outer bead and a long hole for everything inside it, named k (green once named).
 */
export const NatStencil: React.FC<{x: number; y: number; kind: 'zero' | 'succ'; w?: number; o?: number; fit?: number; miss?: number; named?: number; k?: string; label?: string; labelS?: number; kGlow?: number}> =
  ({x, y, kind, w = 340, o = 1, fit = 0, miss = 0, named = 0, k = 'k', label, labelS = 30, kGlow = 0}) => {
    if (o <= 0.001) return null;
    const col = mix(C.violet, C.green, fit);
    const lab = label ?? (kind === 'zero' ? 'Nat.zero' : `Nat.succ ${k}`);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: NS.h, opacity: o * (1 - 0.65 * miss)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `4px dashed ${col}`, background: `${hatch(0.08)}, ${rgba(col, 0.05)}`, boxShadow: fit ? `0 0 ${24 * fit}px ${rgba(C.green, 0.4 * fit)}` : undefined}} />
        <div style={{position: 'absolute', left: 0, top: -48, ...txt(labelS, 700, col, true)}}>{lab}</div>
        {kind === 'zero' ? (
          <div style={{position: 'absolute', left: w / 2 - 41, top: NS.h / 2 - 42, width: 82, height: 84, borderRadius: 14, border: `3px dashed ${rgba(col, 0.9)}`}} />
        ) : (
          <>
            <div style={{position: 'absolute', left: NS.sock - 31, top: NS.h / 2 - 31, width: 62, height: 62, borderRadius: 31, border: `3px dashed ${rgba(col, 0.9)}`}} />
            <div style={{position: 'absolute', left: NS.holeX, top: 22, width: w - NS.holeX - 18, height: NS.h - 44, borderRadius: 12, border: `3px dashed ${mix(rgba(col, 0.9), C.green, kGlow)}`, background: kGlow ? rgba(C.green, 0.12 * kGlow) : undefined, boxShadow: kGlow ? `0 0 ${20 * kGlow}px ${rgba(C.green, 0.5 * kGlow)}` : undefined}} />
            <div style={{position: 'absolute', left: NS.holeX + 10, top: NS.h - 20, padding: '0 8px', background: C.bg, opacity: named, ...txt(28, 800, C.green, true)}}>{k}</div>
          </>
        )}
      </div>
    );
  };
