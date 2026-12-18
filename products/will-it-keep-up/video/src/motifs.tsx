// Will It Keep Up?'s recurring elements (outline R1 to R4) and shared helpers.
//   Thread        R1 data as twine: gold when raw, teal once processed; slack, tension, a fuzz of loose fibres
//   MillPlan      R2 a floor plan, bottom right, with the part being explained lit
//   Slip          R3 the ledger slip on which every sum is written, units included
//   Weave         cloth as over-and-under stitches; a stitch is a pixel
//   Bobbin        a small walking bobbin (the mill's workers are never people)
// The countdown ring (R4) is the kit's Ring.
import React from 'react';
import {cutPath, getLength, getPointAtLength, getTangentAtLength} from '@remotion/paths';
import {Easing} from 'remotion';
import {C, FONT, MONO, rgba, rnd, useS} from './kit';
import {M} from './palette';

export type KK = string | number;
export type SS = ReturnType<typeof useS>;
export type P2 = [number, number];
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** eased 0..1 from a cue (0 before it) */
export const ez = (S: SS, k: KK, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const lin = (S: SS, k: KK, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
/** 0 before k, 1 from k, back to 0 after j */
export const win = (S: SS, k: KK, j: KK, fade = 10, dk = 0, dj = 0) => lin(S, k, fade, dk) * (1 - lin(S, j, fade, dj));
/** a quick there-and-back 0 -> 1 -> 0 starting at k */
export const pulse = (S: SS, k: KK, dur = 18, d = 0) => {
  if (!S.on(k, d)) return 0;
  const t = (S.f - S.at(k, d)) / dur;
  return t >= 1 ? 0 : Math.sin(Math.PI * t);
};
/** smooth in and out, 0..1, from a cue */
export const io = (S: SS, k: KK, dur = 30, d = 0) => (S.on(k, d) ? Easing.inOut(Easing.cubic)(clamp01((S.f - S.at(k, d)) / dur)) : 0);
/** frames since a cue (0 before it) */
export const since = (S: SS, k: KK, d = 0) => Math.max(0, S.f - S.at(k, d));
/** steps a value through [cue, value, delay] entries, easing between them */
export const steps = (S: SS, v0: number, list: [KK, number, number?][], dur = 16) => {
  let v = v0;
  for (const [k, to, d] of list) if (S.on(k, d || 0)) v = lerp(v, to, S.ease(k, dur, d || 0));
  return v;
};
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), u = clamp01(t);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('');
};
export const shade = (c: string, k: number) => (k >= 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));

// ================================================================ text
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w, center, right, o = 1, mono, wt = 600, style, children}) => (
    o <= 0 ? null :
    <div style={{position: 'absolute', left: center && w === undefined ? x - 500 : right && w === undefined ? x - 1000 : x, top: y, width: w ?? (center || right ? 1000 : undefined), textAlign: center ? 'center' : right ? 'right' : undefined,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'pre', lineHeight: 1.25, opacity: Math.min(1, o), ...style}}>{children}</div>
  );
/** SVG text */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; mono?: boolean; wt?: number; a?: 'start' | 'middle' | 'end'; o?: number; children?: React.ReactNode}> = ({x, y, s = 24, c = C.text, mono, wt = 700, a = 'middle', o = 1, children}) =>
  <text x={x} y={y} textAnchor={a} fontFamily={mono ? MONO : FONT} fontWeight={wt} fontSize={s} fill={c} opacity={o}>{children}</text>;
export const Mono: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.gold, children}) => <span style={{fontFamily: MONO, fontSize: '0.92em', color: c, fontWeight: 700}}>{children}</span>;
/** `code` spans in a plain string become mono runs */
export const md = (s: string, c: string = C.gold): React.ReactNode => <>{s.split('`').map((t, i) => (i % 2 ? <Mono key={i} c={c}>{t}</Mono> : <React.Fragment key={i}>{t}</React.Fragment>))}</>;

/** A beat's on-screen statements: short lines that arrive on cues, with a coloured tick. */
export const Lines: React.FC<{x: number; y: number; w: number; items: {at: KK; d?: number; t: string; c?: string; dim?: number}[]; s?: number; step?: number}> = ({x, y, w, items, s = 32, step}) => {
  const S = useS();
  const h = step ?? s * 1.3 + 30;
  return <>
    {items.map((it, i) => {
      if (!S.on(it.at, it.d || 0)) return null;
      const p = S.sp(it.at, it.d || 0);
      return <div key={i} style={{position: 'absolute', left: x, top: y + i * h, width: w, opacity: Math.min(1, p * 1.5) * (1 - 0.6 * (it.dim || 0)), transform: `translateX(${(1 - p) * 30}px)`, display: 'flex', gap: 18, alignItems: 'stretch'}}>
        <div style={{width: 8, borderRadius: 4, background: it.c || C.gold, flex: 'none'}} />
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.28, padding: '5px 0'}}>{md(it.t, it.c || C.gold)}</div>
      </div>;
    })}
  </>;
};
/** A term with its short definition, said once where it first appears. */
export const Term: React.FC<{x: number; y: number; at: KK; d?: number; word: string; def: string; c?: string; w?: number; s?: number; out?: KK}> = ({x, y, at, d = 0, word, def, c = C.gold, w, s = 27, out}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d) * (out === undefined ? 1 : 1 - lin(S, out, 8));
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 16}px)`, fontFamily: FONT, fontSize: s, lineHeight: 1.3, color: C.text, background: rgba(C.panel, 0.94), border: `2px solid ${rgba(c, 0.65)}`, borderRadius: 12, padding: '9px 18px', whiteSpace: w ? undefined : 'nowrap'}}>
    <span style={{color: c, fontWeight: 800}}>{word}</span><span style={{fontWeight: 500}}>{':  '}{def}</span>
  </div>;
};

// ================================================================ R1: the thread
/** a smooth curve through points (Catmull-Rom as cubic Béziers) */
export const crv = (p: P2[]): string => {
  let d = `M ${p[0][0].toFixed(2)} ${p[0][1].toFixed(2)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
    d += ` C ${(b[0] + (c[0] - a[0]) / 6).toFixed(2)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(2)}, ${(c[0] - (e[0] - b[0]) / 6).toFixed(2)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(2)}, ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;
  }
  return d;
};
/** a thread hung between two points; sag 0 is taut */
export const hang = (x1: number, y1: number, x2: number, y2: number, sag = 0): string => `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`;
/** Twine: a body, dark twists, a light ply, an optional fuzz of loose fibres. p draws it on; flow moves the twist along it. */
export const Thread: React.FC<{d: string; w?: number; c?: string; p?: number; flow?: number; fuzz?: number; seed?: string; o?: number; shadow?: boolean}> = ({d, w = 9, c = M.gold, p = 1, flow = 0, fuzz = 0, seed = 'f', o = 1, shadow = true}) => {
  if (p <= 0.001 || o <= 0) return null;
  const dd = p >= 1 ? d : cutPath(d, getLength(d) * p);
  const hairs: string[] = [];
  if (fuzz > 0) {
    const L = getLength(dd), n = Math.floor(L / 9);
    for (let i = 0; i < n; i++) {
      if (rnd(seed + i) > fuzz) continue;
      const u = (i + rnd(seed + 'u' + i)) * 9; if (u > L) continue;
      const q = getPointAtLength(dd, u), t = getTangentAtLength(dd, u);
      if (!q || !t) continue;
      const side = rnd(seed + 's' + i) > 0.5 ? 1 : -1, len = w * (0.6 + 1.3 * rnd(seed + 'l' + i)), lean = (rnd(seed + 'k' + i) - 0.5) * 1.6;
      hairs.push(`M ${q.x.toFixed(1)} ${q.y.toFixed(1)} q ${((t.x * lean * 0.3 - t.y * side * 0.6) * len).toFixed(1)} ${((t.y * lean * 0.3 + t.x * side * 0.6) * len).toFixed(1)} ${((t.x * lean - t.y * side) * len).toFixed(1)} ${((t.y * lean + t.x * side) * len).toFixed(1)}`);
    }
  }
  const pl = w * 1.15;
  return <g opacity={o} fill="none" strokeLinejoin="round">
    {shadow ? <path d={dd} stroke="rgba(0,0,0,0.38)" strokeWidth={w + 4} strokeLinecap="round" transform={`translate(0,${w * 0.3})`} /> : null}
    {hairs.length ? <path d={hairs.join(' ')} stroke={shade(c, 0.15)} strokeWidth={Math.max(1.4, w * 0.16)} strokeLinecap="round" opacity={0.85} /> : null}
    <path d={dd} stroke={shade(c, -0.12)} strokeWidth={w} strokeLinecap="round" />
    <path d={dd} stroke={shade(c, -0.42)} strokeWidth={w * 0.94} strokeDasharray={`${pl * 0.2} ${pl * 0.8}`} strokeDashoffset={-flow} />
    <path d={dd} stroke={shade(c, 0.34)} strokeWidth={w * 0.38} strokeDasharray={`${pl * 0.55} ${pl * 0.45}`} strokeDashoffset={-flow - pl * 0.3} />
  </g>;
};
/** a frayed end: a few splayed plies */
export const Fray: React.FC<{x: number; y: number; a: number; w?: number; c?: string; o?: number}> = ({x, y, a, w = 9, c = M.gold, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${a})`} opacity={o} fill="none" stroke={shade(c, 0.15)} strokeWidth={w * 0.22} strokeLinecap="round">
    {[-26, -13, 0, 12, 25].map((k, i) => <path key={i} d={`M -2 0 Q ${w * 1.1} ${k * 0.1} ${w * (2 + (i % 2) * 0.5)} ${k * w / 22}`} />)}
  </g>
);

// ================================================================ cloth: over and under
/** A woven patch: every cell is one stitch, alternately over and under. color(r, c) null leaves a hole. */
export const Weave: React.FC<{x: number; y: number; rows: number; cols: number; cell: number; ch?: number; color: (r: number, c: number) => string | null; back?: string | null; o?: number; shine?: boolean}> = ({x, y, rows, cols, cell, ch = cell, color, back = '#12151d', o = 1, shine = true}) => {
  if (o <= 0) return null;
  const g: Record<string, {h: string[]; v: string[]}> = {};
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const k = color(r, c); if (!k) continue;
    const q = (g[k] = g[k] || {h: [], v: []});
    const cx = x + (c + 0.5) * cell, cy = y + (r + 0.5) * ch;
    if ((r + c) % 2 === 0) q.h.push(`M${(cx - cell * 0.28).toFixed(1)} ${cy.toFixed(1)}h${(cell * 0.56).toFixed(1)}`);
    else q.v.push(`M${cx.toFixed(1)} ${(cy - ch * 0.28).toFixed(1)}v${(ch * 0.56).toFixed(1)}`);
  }
  const m = Math.min(cell, ch), w = m * 0.8;
  return <g opacity={o} fill="none" strokeLinecap="round">
    {back ? <rect x={x} y={y} width={cols * cell} height={rows * ch} fill={back} /> : null}
    {Object.entries(g).map(([k, q]) => <g key={k}>
      {q.v.length ? <path d={q.v.join('')} stroke={shade(k, -0.16)} strokeWidth={w} /> : null}
      {q.h.length ? <path d={q.h.join('')} stroke={k} strokeWidth={w} /> : null}
      {shine && m >= 9 ? <path d={q.v.join('')} stroke={shade(k, 0.1)} strokeWidth={w * 0.24} transform={`translate(${-w * 0.2},0)`} /> : null}
      {shine && m >= 9 ? <path d={q.h.join('')} stroke={shade(k, 0.28)} strokeWidth={w * 0.24} transform={`translate(0,${-w * 0.2})`} /> : null}
    </g>)}
  </g>;
};

// ================================================================ bobbins and spools
/** A spool of thread standing on (x, y): two flanges and a wound barrel; fill 0..1 is how much thread is on it. */
export const Spool: React.FC<{x: number; y: number; s?: number; c?: string; fill?: number; o?: number; rot?: number}> = ({x, y, s = 1, c = M.gold, fill = 1, o = 1, rot = 0}) => {
  if (o <= 0) return null;
  const r = 13 + 17 * fill;
  return <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`} opacity={o}>
    <rect x={-9} y={-76} width={18} height={66} fill={M.woodLo} />
    <rect x={-r} y={-70} width={2 * r} height={56} rx={5} fill={shade(c, -0.1)} />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-r + 1} ${-63 + i * 8} Q 0 ${-59 + i * 8} ${r - 1} ${-66 + i * 8}`} stroke={shade(c, i % 2 ? 0.28 : -0.34)} strokeWidth={2.4} fill="none" />)}
    <rect x={-33} y={-82} width={66} height={13} rx={5} fill={M.woodHi} stroke={M.woodLo} strokeWidth={2} />
    <rect x={-33} y={-14} width={66} height={14} rx={5} fill={M.woodHi} stroke={M.woodLo} strokeWidth={2} />
  </g>;
};
/** A walking bobbin: a spool on two short legs. step is the walk phase; its feet stand on (x, y). */
export const Bobbin: React.FC<{x: number; y: number; s?: number; c?: string; step?: number; walk?: boolean; lean?: number; fill?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, c = M.teal, step = 0, walk = false, lean = 0, fill = 1, o = 1, children}) => {
  const a = walk ? Math.sin(step) : 0, hop = walk ? Math.abs(Math.cos(step)) * 4 : 0;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={2} rx={36} ry={6} fill="rgba(0,0,0,0.35)" />
    {[-1, 1].map(k => { const t = a * k * 16; const up = walk ? Math.max(0, Math.cos(step) * k) * 7 : 0; return <g key={k} stroke={M.woodLo} strokeWidth={8} strokeLinecap="round" fill="none"><path d={`M ${k * 10} -26 L ${k * 10 + t * 0.5} ${-13 - up} L ${k * 10 + t} ${-4 - up} h 9`} /></g>; })}
    <g transform={`translate(0,${-24 - hop}) rotate(${lean})`}><Spool x={0} y={0} c={c} fill={fill} />{children}</g>
  </g>;
};
/** a paper tag tied on with thread */
export const Tag: React.FC<{x: number; y: number; t: string; s?: number; c?: string; bg?: string; mono?: boolean; rot?: number; o?: number; w?: number}> = ({x, y, t, s = 22, c = M.ink, bg = M.linen, mono, rot = 0, o = 1, w}) => {
  if (o <= 0) return null;
  const W = w ?? t.length * s * (mono ? 0.62 : 0.54) + s * 1.7, H = s * 1.75;
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <path d={`M ${-W / 2 + H * 0.35} ${-H / 2} H ${W / 2} V ${H / 2} H ${-W / 2 + H * 0.35} L ${-W / 2} 0 Z`} fill={bg} stroke="rgba(0,0,0,0.35)" strokeWidth={1.5} />
    <circle cx={-W / 2 + H * 0.4} cy={0} r={H * 0.11} fill={M.dusk} />
    <text x={H * 0.2} y={s * 0.36} textAnchor="middle" fontFamily={mono ? MONO : FONT} fontWeight={700} fontSize={s} fill={c}>{t}</text>
  </g>;
};

// ================================================================ R2: the mill plan
export type Room = 'buttons' | 'sensor' | 'processor' | 'flash' | 'screen' | 'bus';
const ROOMS: {id: Room; x: number; y: number; w: number; h: number}[] = [
  {id: 'sensor', x: 0, y: 0, w: 84, h: 66}, {id: 'buttons', x: 0, y: 72, w: 84, h: 66},
  {id: 'processor', x: 96, y: 0, w: 88, h: 138}, {id: 'flash', x: 196, y: 0, w: 84, h: 66}, {id: 'screen', x: 196, y: 72, w: 84, h: 66},
];
/** R2: the floor plan, bottom right. The lit room is the part being explained. */
export const MillPlan: React.FC<{lit: Room | Room[]; x?: number; y?: number; at?: KK; o?: number}> = ({lit, x = 1556, y = 850, at = 0, o = 1}) => {
  const S = useS();
  const L = Array.isArray(lit) ? lit : [lit];
  const p = S.sp(at, 6);
  if (o <= 0 || !S.on(at)) return null;
  return <svg width={300} height={160} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: Math.min(1, p * 1.5) * o}}>
    <rect x={-10} y={-10} width={300} height={158} rx={8} fill={rgba(M.ironDk, 0.94)} stroke={M.iron} strokeWidth={3} />
    {L.includes('bus') ? null : null}
    {[[84, 33, 96], [84, 105, 96], [184, 33, 196], [184, 105, 196]].map(([a, b, c], i) => <line key={i} x1={a} y1={b} x2={c} y2={b} stroke={L.includes('bus') ? M.goldHi : M.iron} strokeWidth={L.includes('bus') ? 8 : 4} />)}
    {ROOMS.map(r => {
      const on = L.includes(r.id);
      return <g key={r.id}>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={4} fill={on ? lerpGold(p) : rgba(M.iron, 0.18)} stroke={on ? M.goldHi : rgba(M.iron, 0.7)} strokeWidth={2} />
        <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 7} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} letterSpacing={-0.4} fill={on ? M.ink : rgba(C.dim, 0.75)} transform={r.id === 'processor' ? `rotate(0)` : undefined}>{r.id === 'processor' ? 'logic' : r.id}</text>
      </g>;
    })}
  </svg>;
};
export const rgbaM = rgba;
const lerpGold = (p: number) => mix(M.ironDk, M.gold, p);

// ================================================================ R3: the ledger slip
export type SlipLine = {t: React.ReactNode; at?: KK; d?: number; big?: boolean; c?: string; small?: boolean; rule?: boolean; strike?: KK};
/** R3: a strip of ledger paper. Lines are written in on their cues; the paper is as tall as all its lines from the start. */
export const Slip: React.FC<{x: number; y: number; w: number; lines: SlipLine[]; at?: KK; d?: number; s?: number; rot?: number; title?: string; o?: number; pin?: boolean; from?: 'down' | 'right'}> = ({x, y, w, lines, at = 0, d = 0, s = 30, rot = 0, title, o = 1, pin = true, from = 'down'}) => {
  const S = useS();
  if (!S.on(at, d) || o <= 0) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.6) * o, transform: `translate(${from === 'right' ? (1 - p) * 60 : 0}px, ${from === 'down' ? (1 - p) * -50 : 0}px) rotate(${rot}deg)`, transformOrigin: '50% 0', boxSizing: 'border-box',
    background: `linear-gradient(90deg, transparent 33px, ${rgba(M.red, 0.45)} 33px, ${rgba(M.red, 0.45)} 35px, transparent 35px), repeating-linear-gradient(180deg, ${M.linen} 0 ${s * 1.5 - 2}px, #ddd1ba ${s * 1.5 - 2}px ${s * 1.5}px)`, backgroundColor: M.linen, borderRadius: 4, padding: `${s * (title ? 0.25 : 0.55)}px 22px ${s * 0.3}px 50px`, boxShadow: '0 12px 28px rgba(0,0,0,0.45)'}}>
    {pin ? <div style={{position: 'absolute', left: '50%', top: -9, width: 20, height: 20, marginLeft: -10, borderRadius: 10, background: `radial-gradient(circle at 35% 35%, ${M.redHi}, ${M.red})`, boxShadow: '0 3px 5px rgba(0,0,0,0.4)'}} /> : null}
    {title ? <div style={{fontFamily: FONT, fontSize: 21, lineHeight: `${s * 1.5}px`, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: M.inkDim}}>{title}</div> : null}
    {lines.map((l, i) => {
      const q = l.at === undefined ? 1 : lin(S, l.at, 14, l.d || 0);
      const st = l.strike === undefined ? 0 : ez(S, l.strike, 14);
      return <div key={i} style={{position: 'relative', height: s * 1.5, lineHeight: `${s * 1.5}px`, whiteSpace: 'pre', fontFamily: MONO, fontSize: l.small ? s * 0.8 : s, fontWeight: l.big ? 800 : 600, color: l.c || M.ink, borderTop: l.rule ? `3px solid ${M.ink}` : undefined, boxSizing: 'border-box', clipPath: q >= 1 ? undefined : `inset(0 ${(1 - q) * 100}% 0 0)`}}>
        {l.t}{st > 0 ? <div style={{position: 'absolute', left: -6, top: '50%', width: `${st * 100}%`, height: 4, background: M.red}} /> : null}
      </div>;
    })}
  </div>;
};

/** Small arrowhead at (x, y) pointing along a (degrees). */
export const Head: React.FC<{x: number; y: number; a: number; s?: number; c?: string; o?: number}> = ({x, y, a, s = 12, c = M.gold, o = 1}) => <polygon points={`${s},0 ${-s * 0.8},${-s * 0.75} ${-s * 0.4},0 ${-s * 0.8},${s * 0.75}`} fill={c} stroke="rgba(0,0,0,0.4)" strokeWidth={1.5} transform={`translate(${x},${y}) rotate(${a})`} opacity={o} />;
/** a diode symbol on a wire at (x, y), pointing along a */
export const Diode: React.FC<{x: number; y: number; a: number; s?: number; c?: string; o?: number}> = ({x, y, a, s = 16, c = M.linen, o = 1}) => <g transform={`translate(${x},${y}) rotate(${a})`} opacity={o}><polygon points={`${-s * 0.8},${-s} ${s * 0.8},0 ${-s * 0.8},${s}`} fill={c} stroke={M.ink} strokeWidth={2} /><line x1={s * 0.9} y1={-s} x2={s * 0.9} y2={s} stroke={c} strokeWidth={s * 0.35} /></g>;
/** A round push-button standing on the cloth. down 0..1 sinks it. */
export const Key: React.FC<{x: number; y: number; r?: number; t?: string; down?: number; c?: string; o?: number; s?: number}> = ({x, y, r = 40, t, down = 0, c = M.linen, o = 1, s}) => {
  if (o <= 0) return null;
  const h = r * 0.24 * (1 - down);
  return <g opacity={o}>
    <ellipse cx={x} cy={y + r * 0.2} rx={r * 1.08} ry={r * 1.02} fill="rgba(0,0,0,0.45)" />
    <circle cx={x} cy={y + r * 0.08} r={r} fill={shade(c, -0.45)} />
    <circle cx={x} cy={y - h} r={r * 0.96} fill={shade(c, -0.12 * down)} stroke={shade(c, -0.25)} strokeWidth={2} />
    <circle cx={x} cy={y - h} r={r * 0.74} fill="none" stroke={shade(c, -0.14)} strokeWidth={2} />
    {t ? <text x={x} y={y - h + (s ?? r * 0.9) * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={s ?? r * 0.9} fill={M.ink}>{t}</text> : null}
  </g>;
};
/** The processor: a plain chip with legs. */
export const ChipBox: React.FC<{x: number; y: number; w?: number; h?: number; t?: string; pins?: number; lit?: number; s?: number}> = ({x, y, w = 200, h = 200, t = 'processor', pins = 6, lit = 0, s = 24}) => (
  <g>
    {Array.from({length: pins}, (_, i) => { const u = (i + 0.5) / pins; return <g key={i} fill={M.ironHi}><rect x={x - 16} y={y + h * u - 6} width={18} height={12} /><rect x={x + w - 2} y={y + h * u - 6} width={18} height={12} /></g>; })}
    <rect x={x} y={y} width={w} height={h} rx={10} fill="#11151e" stroke={mix(M.iron, M.goldHi, lit)} strokeWidth={4} />
    <circle cx={x + 22} cy={y + 22} r={7} fill={M.iron} />
    <text x={x + w / 2} y={y + h / 2 + 8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={s} fill={C.text}>{t}</text>
  </g>
);
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 30, c = C.teal, p = 1}) => p <= 0 ? null : <path d={`M ${x - s * 0.45} ${y} l ${s * 0.32} ${s * 0.34} l ${s * 0.6} ${-s * 0.72}`} fill="none" stroke={c} strokeWidth={s * 0.2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1`} />;
/** wooden board or beam */
export const Plank: React.FC<{x: number; y: number; w: number; h: number; c?: string; rx?: number}> = ({x, y, w, h, c = M.wood, rx = 4}) => <g><rect x={x} y={y} width={w} height={h} rx={rx} fill={c} stroke={M.woodLo} strokeWidth={2.5} /><path d={`M ${x + 8} ${y + h * 0.33} H ${x + w - 14} M ${x + 20} ${y + h * 0.68} H ${x + w - 8}`} stroke={shade(c, -0.2)} strokeWidth={1.6} /></g>;
