// What the Middle Learns: plot primitives, the recurring elements (eight-point plot, 64–2–10 network with its
// call-number label, concordance line, shelf) and small drawing helpers. All numbers come from data.json.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import DATA from './data.json';

export const D: any = DATA;
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.2});
/** The ten digit classes: blue, gold, violet, cyan, rose, green, orange, ink, pink, slate. */
export const DIGC = [C.blue, C.gold, C.violet, C.cyan, C.rose, C.green, C.orange, C.text, C.pink, C.slate];

/** Absolutely placed text that fades (and rises a little) in on a key; o multiplies its opacity. */
export const Lb: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; s?: number; w?: number; c?: string; mono?: boolean; o?: number; center?: boolean; right?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, s = 28, w = 600, c = C.text, mono, o = 1, center, right, width, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.ease(at, 14, d);
    const oo = (out === undefined ? 1 : 1 - S.lin(out, 10)) * p * o;
    if (oo <= 0.001) return null;
    const tx = center ? '-50%' : right ? '-100%' : '0';
    return <div style={{position: 'absolute', left: x, top: y, width, opacity: oo, transform: `translate(${tx}, ${(1 - p) * 12}px)`, textAlign: center ? 'center' : right ? 'right' : undefined, whiteSpace: width ? undefined : 'nowrap', ...txt(s, w, c, mono), ...style}}>{children}</div>;
  };

/** Inline subscript / superscript for mono and sans text. */
export const Sub: React.FC<{children?: React.ReactNode}> = ({children}) => <sub style={{fontSize: '0.68em', verticalAlign: '-0.32em', lineHeight: 0}}>{children}</sub>;
export const Sup: React.FC<{children?: React.ReactNode}> = ({children}) => <sup style={{fontSize: '0.68em', verticalAlign: '0.5em', lineHeight: 0}}>{children}</sup>;
/** A letter with a hat over it (x̂). */
export const Hat: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>{children}<span style={{position: 'absolute', left: 0, right: 0, top: '-0.42em', textAlign: 'center', fontSize: '0.9em'}}>^</span></span>
);

// ---------------------------------------------------------------- plots
export type Pl = {x: number; y: number; w: number; h: number; x0: number; x1: number; y0: number; y1: number; log?: boolean};
export const PX = (p: Pl, v: number) => p.x + ((v - p.x0) / (p.x1 - p.x0)) * p.w;
export const PY = (p: Pl, v: number) => p.log
  ? p.y + p.h - ((Math.log10(v) - Math.log10(p.y0)) / (Math.log10(p.y1) - Math.log10(p.y0))) * p.h
  : p.y + p.h - ((v - p.y0) / (p.y1 - p.y0)) * p.h;

/** A polyline through (xs, ys), broken where it leaves [y0, y1], drawn up to x ≤ upto (data units).
    keep(i) can drop segments (used to split a curve into parts drawn at different times). */
export const linePath = (p: Pl, xs: number[], ys: number[], upto = Infinity, keep?: (y: number) => boolean) => {
  let d = '', pen = false;
  for (let i = 0; i < xs.length; i++) {
    const inside = ys[i] >= p.y0 && ys[i] <= p.y1 && xs[i] <= upto && (!keep || keep(ys[i]));
    if (!inside) { pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${PX(p, xs[i]).toFixed(1)},${PY(p, ys[i]).toFixed(1)} `;
    pen = true;
  }
  return d;
};
/** Linear interpolation of a sampled curve. */
export const interpAt = (xs: number[], ys: number[], x: number) => {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) if (x <= xs[i]) { const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return lerp(ys[i - 1], ys[i], t); }
  return ys[ys.length - 1];
};

/** The frame of the eight-point plot: x from −0.5 to 0.5, r from y0 to y1, a zero line and tick labels. */
export const Frame8: React.FC<{p: Pl; o?: number; s?: number; labels?: boolean}> = ({p, o = 1, s = 24, labels = true}) => (
  <g opacity={o}>
    <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={14} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2} />
    <line x1={p.x} y1={PY(p, 0)} x2={p.x + p.w} y2={PY(p, 0)} stroke={rgba(C.dim, 0.35)} strokeWidth={1.5} />
    <line x1={PX(p, 0)} y1={p.y} x2={PX(p, 0)} y2={p.y + p.h} stroke={rgba(C.dim, 0.2)} strokeWidth={1.5} />
    {labels ? <>
      {[-0.5, 0, 0.5].map(v => <text key={v} x={PX(p, v)} y={p.y + p.h + s + 8} fill={C.dim} fontFamily={MONO} fontSize={s} textAnchor="middle">{v === 0 ? '0' : v < 0 ? '−0.5' : '0.5'}</text>)}
      {[p.y0, 0, p.y1].map(v => <text key={v} x={p.x - 12} y={PY(p, v) + s * 0.35} fill={C.dim} fontFamily={MONO} fontSize={s} textAnchor="end">{v < 0 ? `−${-v}` : `${v}`}</text>)}
      <text x={p.x + p.w + 14} y={PY(p, 0) + s * 0.35} fill={C.dim} fontFamily={FONT} fontStyle="italic" fontSize={s + 2}>x</text>
      <text x={PX(p, 0) + 10} y={p.y - 10} fill={C.dim} fontFamily={FONT} fontStyle="italic" fontSize={s + 2}>r</text>
    </> : null}
  </g>
);

export const E8 = D.early;
export const GRID: number[] = D.grid;
export const TRUE: number[] = D.f;

/** The eight blue points of the eight-point plot. */
export const Pts8: React.FC<{p: Pl; o?: number; r?: number; drop?: number}> = ({p, o = 1, r = 10, drop = 1}) => (
  <g opacity={o}>
    {E8.xs.map((x: number, i: number) => {
      const t = clamp01(drop * 1.6 - i * 0.08);
      return <circle key={i} cx={PX(p, x)} cy={PY(p, E8.rs[i]) - (1 - smooth(t)) * 60} r={r} fill={C.blue} stroke={C.bg} strokeWidth={2.5} opacity={smooth(t)} />;
    })}
  </g>
);

// ---------------------------------------------------------------- networks
/** A unit: a circle, optionally with a glyph (sigmoid or straight line). */
export const Unit: React.FC<{x: number; y: number; r?: number; c?: string; fill?: number; glyph?: 'sig' | 'lin'; o?: number; sw?: number}> = ({x, y, r = 16, c = C.blue, fill = 0.22, glyph, o = 1, sw = 3}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={rgba(c, fill)} stroke={c} strokeWidth={sw} />
    {glyph === 'sig' ? <path d={`M${x - r * 0.6},${y + r * 0.4} C${x - r * 0.1},${y + r * 0.4} ${x + r * 0.1},${y - r * 0.4} ${x + r * 0.6},${y - r * 0.4}`} fill="none" stroke={c} strokeWidth={2.5} /> : null}
    {glyph === 'lin' ? <line x1={x - r * 0.55} y1={y + r * 0.45} x2={x + r * 0.55} y2={y - r * 0.45} stroke={c} strokeWidth={2.5} /> : null}
  </g>
);
export const colY = (n: number, cy: number, gap: number) => Array.from({length: n}, (_, i) => cy + (i - (n - 1) / 2) * gap);
/** Wires between two columns of points. */
export const Wires: React.FC<{a: [number, number][]; b: [number, number][]; c?: string; o?: number; w?: number}> = ({a, b, c = C.violet, o = 0.3, w = 1.5}) => (
  <g opacity={o}>{a.flatMap((p, i) => b.map((q, j) => <line key={i + '_' + j} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={c} strokeWidth={w} />))}</g>
);

/** The call-number label: a small library spine label, "64–2–10". */
export const CallNo: React.FC<{x: number; y: number; o?: number; s?: number; rot?: number}> = ({x, y, o = 1, s = 26, rot = -4}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: 'left top'}}>
    <div style={{background: '#efe9dc', borderRadius: 8, padding: `${s * 0.22}px ${s * 0.5}px`, boxShadow: '0 6px 16px rgba(0,0,0,0.5)', border: '2px solid #c9c0ad'}}>
      <div style={{...txt(s * 0.62, 700, '#5b5446'), letterSpacing: 2, textTransform: 'uppercase', textAlign: 'center'}}>call no.</div>
      <div style={{...txt(s, 700, '#22252b', true), textAlign: 'center'}}>64–2–10</div>
    </div>
  </div>
);

/** An 8 × 8 cell image. mode 'grey': values 0..1 as ink on dark; 'w': signed weights, gold positive and blue negative. */
export const Cells: React.FC<{x: number; y: number; cell: number; v: number[][]; mode?: 'grey' | 'w' | 'rose'; o?: number; gap?: number; frame?: string; scale?: number; pos?: number; neg?: number}> =
  ({x, y, cell, v, mode = 'grey', o = 1, gap = 2, frame, scale = 0.6, pos = 1, neg = 1}) => (
    <g opacity={o}>
      <rect x={x - 3} y={y - 3} width={cell * 8 + 6} height={cell * 8 + 6} rx={6} fill={C.bg} stroke={frame || C.line} strokeWidth={2} />
      {v.flatMap((row, i) => row.map((val, j) => {
        let fill: string;
        if (mode === 'grey') fill = interpolateGrey(val);
        else if (mode === 'rose') fill = rgba(C.rose, Math.min(1, val / 0.6));
        else fill = val >= 0 ? rgba(C.gold, Math.min(1, val / scale) * pos) : rgba(C.blue, Math.min(1, -val / scale) * neg);
        return <rect key={i * 8 + j} x={x + j * cell + gap / 2} y={y + i * cell + gap / 2} width={cell - gap} height={cell - gap} rx={2} fill={fill} />;
      }))}
    </g>
  );
const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => { const A = hex(a), B = hex(b); const u = clamp01(t); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
export const interpolateGrey = (v: number) => mix('#23272f', '#ebe7e0', v);

// ---------------------------------------------------------------- the concordance line
export const SENT = ['protesters', 'in', 'Paris', 'clash', 'with', 'the', 'French', 'police'];
/** A word tile. kind: 'ctx' blue, 'ctr' gold, 'plain' dim. */
export const Tile: React.FC<{x: number; y: number; w: string; kind?: 'ctx' | 'ctr' | 'plain'; s?: number; o?: number; lit?: number; center?: boolean; style?: React.CSSProperties}> = ({x, y, w, kind = 'plain', s = 30, o = 1, lit = 0, center = true, style}) => {
  const c = kind === 'ctr' ? C.gold : kind === 'ctx' ? C.blue : C.slate;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: center ? 'translate(-50%, -50%)' : undefined, padding: `${s * 0.24}px ${s * 0.5}px`, borderRadius: 10,
      background: kind === 'ctr' ? rgba(C.gold, 0.2 + 0.5 * lit) : rgba(c, 0.12 + 0.4 * lit), border: `2.5px solid ${rgba(c, 0.75 + 0.25 * lit)}`, whiteSpace: 'nowrap',
      boxShadow: lit > 0.05 ? `0 0 ${24 * lit}px ${rgba(c, 0.6 * lit)}` : undefined, ...txt(s, 700, kind === 'ctr' ? C.gold : kind === 'ctx' ? '#cfe1ff' : C.text), ...style}}>{w}</div>
  );
};
/** Approximate tile width at size s, for layout (Figtree 700). */
export const tileW = (w: string, s = 30) => w.length * s * 0.55 + s;

// ---------------------------------------------------------------- the shelf
export const Shelf: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 22, opacity: o, borderRadius: 4, background: `linear-gradient(180deg, ${C.slate}, #6f7789)`, boxShadow: '0 14px 26px rgba(0,0,0,0.5)'}}>
    <div style={{position: 'absolute', left: 20, top: 22, width: 18, height: 40, background: '#5f6677', borderRadius: '0 0 4px 4px'}} />
    <div style={{position: 'absolute', right: 20, top: 22, width: 18, height: 40, background: '#5f6677', borderRadius: '0 0 4px 4px'}} />
  </div>
);
/** A book spine standing with its foot at (x, y). Text runs bottom to top. gilt: 0..1 for the lettering. */
export const Spine: React.FC<{x: number; y: number; w: number; h: number; c?: string; t?: React.ReactNode; s?: number; gilt?: number; o?: number; tc?: string; style?: React.CSSProperties}> =
  ({x, y, w, h, c = '#3b2f4f', t, s = 40, gilt = 1, o = 1, tc = '#e8c77a', style}) => (
    <div style={{position: 'absolute', left: x, top: y - h, width: w, height: h, opacity: o, borderRadius: '6px 6px 2px 2px', boxShadow: '0 10px 30px rgba(0,0,0,0.55), inset -8px 0 14px rgba(0,0,0,0.35), inset 6px 0 10px rgba(255,255,255,0.06)',
      background: `linear-gradient(90deg, ${mix(c, '#000000', 0.25)}, ${c} 30%, ${mix(c, '#ffffff', 0.08)} 60%, ${mix(c, '#000000', 0.3)})`, ...style}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.07, height: 4, background: rgba('#e8c77a', 0.7 * gilt)}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: h * 0.07, height: 4, background: rgba('#e8c77a', 0.7 * gilt)}} />
      <div style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%) rotate(-90deg)', whiteSpace: 'nowrap', opacity: gilt, ...txt(s, 800, tc), letterSpacing: 1.5, textShadow: '0 1px 0 rgba(0,0,0,0.6)'}}>{t}</div>
    </div>
  );

// ---------------------------------------------------------------- small pieces
/** A card panel (absolutely placed div). */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; title?: React.ReactNode; ts?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, c = C.slate, o = 1, title, ts = 28, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.45)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', ...style}}>
    {title ? <div style={{position: 'absolute', left: 24, top: 14, ...txt(ts, 800, c)}}>{title}</div> : null}
    {children}
  </div>
);
/** A small rounded result card with a coloured border. */
export const Pill: React.FC<{x: number; y: number; c?: string; o?: number; s?: number; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, c = C.green, o = 1, s = 28, center, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: center ? 'translateX(-50%)' : undefined, padding: `${s * 0.35}px ${s * 0.7}px`, borderRadius: 14, background: rgba(c, 0.12), border: `2.5px solid ${rgba(c, 0.85)}`, whiteSpace: 'nowrap', ...txt(s, 700, C.text), ...style}}>{children}</div>
);
/** A gold question card for the pause beats. */
export const Question: React.FC<{x: number; y: number; w: number; o?: number; s?: number; children?: React.ReactNode}> = ({x, y, w, o = 1, s = 38, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '22px 30px', borderRadius: 20, background: rgba(C.gold, 0.1), border: `3px solid ${C.gold}`, boxShadow: '0 18px 40px rgba(0,0,0,0.4)'}}>
    <div style={{...txt(22, 800, C.gold), letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8}}>your turn</div>
    <div style={txt(s, 700, C.text)}>{children}</div>
  </div>
);

/** Ease helper for a value along keyed segments: [[key, value], ...] with dur frames each. */
export const useSteps = () => {
  const S = useS();
  return (steps: [K, number, number?][], v0: number) => {
    let v = v0;
    for (const [k, val, dur = 18] of steps) {
      if (S.on(k)) v = lerp(v, val, S.ease(k, dur));
    }
    return v;
  };
};
export const ease = (t: number) => interpolate(t, [0, 1], [0, 1], {...CL, easing: Easing.bezier(0.2, 0.7, 0.2, 1)});
