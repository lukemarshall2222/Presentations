// Count from One: this video's drawings. Sketch cards for other languages, nested Pos rings, class and type cards, threads.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {paintLean, fixW} from './lean';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (t: number) => { const u = cl01(t); return u * u * (3 - 2 * u); };
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), u = cl01(t);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('');
};
export const LIL = C.violet, TEAL = C.teal, GOLD = C.gold, ROSE = C.red, GREEN = C.green, SLATE = C.slate;

/** Inline painted Lean, for labels. */
export const Ln: React.FC<{t: string; s?: number; c?: string; w?: number; style?: React.CSSProperties}> = ({t, s = 28, c, w = 500, style}) => (
  <span style={{fontFamily: MONO, fontSize: s, fontWeight: w, whiteSpace: 'pre', color: c ?? C.text, ...style}}>{c ? fixW(t, 'l') : paintLean(t, 'l')}</span>
);

/** An other-language sketch: grey mono lines in a slate card, tagged "sketch". */
export const Sketch: React.FC<{x: number; y: number; w: number; s?: number; title?: string; lines: React.ReactNode[]; o?: number; tag?: string; style?: React.CSSProperties}> = ({x, y, w, s = 28, title, lines, o = 1, tag = 'sketch', style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, ...style}}>
    <div style={{boxSizing: 'border-box', borderRadius: 14, background: rgba(C.slate, 0.08), border: `2px dashed ${rgba(C.slate, 0.55)}`, padding: `${s * 0.5}px ${s * 0.75}px`}}>
      {title || tag ? <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: s * 0.3}}>
        <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.slate}}>{title}</span>
        {tag ? <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 9px'}}>{tag}</span> : null}
      </div> : null}
      {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.5, color: C.slate, whiteSpace: 'pre'}}>{l}</div>)}
    </div>
  </div>
);

/** A grey sketch tile (one other-language type or method) with soft light. */
export const Tile: React.FC<{x: number; y: number; w: number; h?: number; s?: number; c?: string; text: React.ReactNode; o?: number; dash?: boolean; style?: React.CSSProperties}> = ({x, y, w, h = 84, s = 26, c = C.slate, text, o = 1, dash, style}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 14,
    background: dash ? rgba(c, 0.05) : `linear-gradient(180deg, ${mix('#2c313c', c, 0.12)}, ${C.panel})`, border: `2.5px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.7)}`,
    boxShadow: dash ? undefined : `inset 0 2px 0 ${rgba('#ffffff', 0.08)}, 0 10px 24px rgba(0,0,0,0.35)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: MONO, fontSize: s, fontWeight: 600, color: mix(c, '#ffffff', 0.25), whiteSpace: 'pre', ...style}}>{text}</div>
);

/** Nested Pos values: Pos.one in the middle, each Pos.succ a lilac ring round the last. n rings shown (fractional = the
    outermost one arriving). Drawn with its left edge at x, centred on y. Returns nothing outside the drawing. */
export const Rings: React.FC<{x: number; y: number; n: number; s?: number; pad?: number; label?: boolean; o?: number; brackets?: number}> = ({x, y, n, s = 24, pad = 16, label = true, o = 1, brackets = 0}) => {
  const coreW = s * 0.6 * 7 + s * 1.2, coreH = s * 1.9;
  const full = Math.ceil(n);
  const rings = Array.from({length: full}, (_, i) => i);
  const W = coreW + 2 * pad * full, Hh = coreH + 2 * pad * full;
  return (
    <svg style={{position: 'absolute', left: x, top: y - Hh / 2 - 6, overflow: 'visible', opacity: o}} width={W + 4} height={Hh + 12}>
      <defs>
        <linearGradient id="rg-core" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix(LIL, '#ffffff', 0.12)} stopOpacity="0.35" /><stop offset="1" stopColor={LIL} stopOpacity="0.12" /></linearGradient>
      </defs>
      {rings.slice().reverse().map(i => {
        const k = i + 1; // ring k sits k pads out from the core
        const p = cl01(n - i);
        if (p <= 0) return null;
        const sc = lerp(1.18, 1, smooth(p));
        const w = coreW + 2 * pad * k, h = coreH + 2 * pad * k;
        const cx = 2 + W / 2, cy = 6 + Hh / 2;
        return (
          <g key={i} opacity={cl01(p * 1.6)} transform={`translate(${cx},${cy}) scale(${sc}) translate(${-cx},${-cy})`}>
            <rect x={cx - w / 2} y={cy - h / 2 + 3} width={w} height={h} rx={h / 2} fill="none" stroke="#000" strokeWidth={6} opacity={0.35} />
            <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={h / 2} fill="none" stroke={mix(LIL, '#3d2f6e', 0.25)} strokeWidth={6.5} />
            <path d={`M${cx - w / 2 + h * 0.3},${cy - h / 2 + 1.5} L${cx + w / 2 - h * 0.3},${cy - h / 2 + 1.5}`} stroke={mix(LIL, '#ffffff', 0.55)} strokeWidth={2} strokeLinecap="round" opacity={0.8} />
            {brackets > i ? <>
              <text x={cx - w / 2 + 10} y={cy + s * 0.36} fontFamily={MONO} fontSize={s} fill={C.text} opacity={cl01((brackets - i) * 1.5)}>(</text>
              <text x={cx + w / 2 - 10 - s * 0.6} y={cy + s * 0.36} fontFamily={MONO} fontSize={s} fill={C.text} opacity={cl01((brackets - i) * 1.5)}>)</text>
            </> : null}
          </g>
        );
      })}
      <rect x={2 + W / 2 - coreW / 2} y={6 + Hh / 2 - coreH / 2} width={coreW} height={coreH} rx={coreH / 2} fill="url(#rg-core)" stroke={LIL} strokeWidth={2.5} />
      {label ? <text x={2 + W / 2} y={6 + Hh / 2 + s * 0.36} textAnchor="middle" fontFamily={MONO} fontSize={s} fontWeight={600} fill={LIL}>Pos.one</text> : null}
    </svg>
  );
};
export const ringsSize = (n: number, s = 24, pad = 16) => ({w: s * 0.6 * 7 + s * 1.2 + 2 * pad * n, h: s * 1.9 + 2 * pad * n});

/** A small type card (teal), lifted or flat. */
export const TypeCard: React.FC<{x: number; y: number; w?: number; h?: number; t: string; s?: number; c?: string; sub?: string; style?: React.CSSProperties}> = ({x, y, w = 200, h = 110, t, s = 34, c = TEAL, sub, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(180deg, ${mix('#24303a', c, 0.18)}, #1a2027)`,
    border: `2.5px solid ${rgba(c, 0.85)}`, borderTop: `6px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...style}}>
    <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: c}}>{t}</div>
    {sub ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, marginTop: 4}}>{sub}</div> : null}
  </div>
);

/** A thread (teal, with end dots) along a quadratic curve; draws on with p. */
export const Thread: React.FC<{x1: number; y1: number; x2: number; y2: number; bend?: number; p: number; c?: string; w?: number; fail?: boolean}> = ({x1, y1, x2, y2, bend = -60, p, c = TEAL, w = 4, fail}) => {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend;
  const d = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
  return (
    <g>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={fail ? '0.03 0.025' : '1 1'} strokeDashoffset={fail ? 0 : 1 - p} opacity={fail ? p : 1} />
      <circle cx={x1} cy={y1} r={w * 1.5} fill={c} />
      {p >= 0.98 && !fail ? <circle cx={x2} cy={y2} r={w * 1.5} fill={c} /> : null}
    </g>
  );
};

/** A tag on screen saying the message was cropped. */
export const Trimmed: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>output trimmed</div>
);

/** A lilac class label with method slots: [name, filled-with or null]. */
export const ClassSlots: React.FC<{x: number; y: number; w: number; name: string; slots: {m: string; fill?: string; p?: number}[]; s?: number; lit?: number; style?: React.CSSProperties}> = ({x, y, w, name, slots, s = 30, lit = 0, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, ...style}}>
    <div style={{boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(180deg, ${mix(C.panel2, LIL, 0.1)}, ${C.panel})`, border: `2.5px solid ${rgba(LIL, 0.7 + 0.3 * lit)}`, borderTop: `6px solid ${LIL}`,
      padding: `${s * 0.45}px ${s * 0.7}px`, boxShadow: `0 16px 36px rgba(0,0,0,0.4)${lit ? `, 0 0 ${24 * lit}px ${rgba(LIL, 0.45 * lit)}` : ''}`}}>
      <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700}}><span style={{color: LIL}}>class </span><span style={{color: TEAL}}>{name}</span></div>
      {slots.map((sl, i) => {
        const p = sl.p ?? 0;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: s * 0.4, marginTop: s * 0.35}}>
            <span style={{fontFamily: MONO, fontSize: s * 0.9, color: C.text}}>{sl.m} :=</span>
            <span style={{position: 'relative', display: 'inline-block', minWidth: s * 4.6, height: s * 1.35, borderRadius: 8, border: `2px dashed ${rgba(C.dim, 0.7 * (1 - p))}`, background: rgba(C.blue, 0.12 * p)}}>
              {sl.fill ? <span style={{position: 'absolute', left: s * 0.3, top: 0, lineHeight: `${s * 1.35}px`, fontFamily: MONO, fontSize: s * 0.9, color: C.blue, opacity: p, whiteSpace: 'pre'}}>{sl.fill}</span> : null}
            </span>
          </div>
        );
      })}
    </div>
  </div>
);

/** A soft spotlight-free highlight box around a region (for "this part lights"). */
export const HiBox: React.FC<{x: number; y: number; w: number; h: number; c?: string; p: number; r?: number}> = ({x, y, w, h, c = GOLD, p, r = 8}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, border: `2.5px solid ${rgba(c, 0.9 * p)}`, background: rgba(c, 0.12 * p), boxSizing: 'border-box'}} />
);

/** Time helper: 0..1 between two frames, eased. */
export const span = (f: number, a: number, b: number) => smooth(interpolate(f, [a, b], [0, 1], CL));
export type {K};

/** Where a Nope card drawn at (x, y) with size s puts its message lines: top(i) of line i (0-based), mid(i), col(c). */
export const nopeGeom = (x: number, y: number, s = 26) => {
  const tf = Math.max(22, s * 0.8);
  const top0 = y + 2.5 + s * 0.4 + tf * 1.22 + s * 0.25, lh = s * 1.45, cw = s * 0.6;
  return {lh, cw, top: (i: number) => top0 + i * lh, mid: (i: number) => top0 + (i + 0.5) * lh, col: (c: number) => x + 2.5 + s * 0.7 + c * cw,
    height: (n: number, plain = 0) => 2.5 * 2 + s * 0.4 + tf * 1.22 + s * 0.25 + n * lh + s * 0.5 + plain};
};
/** Where an Info card drawn at (x, y) with size s puts its lines. */
export const infoGeom = (x: number, y: number, s = 28) => {
  const tf = Math.max(22, s * 0.72);
  const top0 = y + 2 + s * 0.4 + tf * 1.22 + s * 0.2, lh = s * 1.45, cw = s * 0.6;
  return {lh, cw, top: (i: number) => top0 + i * lh, mid: (i: number) => top0 + (i + 0.5) * lh, col: (c: number) => x + 2 + s * 0.7 + c * cw,
    height: (n: number) => 4 + s * 0.4 + tf * 1.22 + s * 0.2 + n * lh + s * 0.5};
};
