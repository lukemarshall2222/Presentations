// Nobody Promised That's recurring elements (outline R1 to R5) and shared helpers.
//   Rock, Bolt    R1 the wall and the clauses fixed in it
//   Dots          R2 a requirement as a dotted chalk route
//   Bag           R3 the sandbag in its harness (the check)
//   Plate, PlateH R4 the enamel verdict plate (SVG and HTML)
//   Tag5          R5 the chalk outline: planned, or built but not connected
// The countdown ring (R6) is the kit's Ring. The wide wall itself is in wall.tsx.
import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, MONO, rgba, rnd, useS} from './kit';
import {M, VC} from "./palette";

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

/** a smooth curve through points (Catmull-Rom as cubic Béziers) */
export const crv = (p: P2[]): string => {
  let d = `M ${p[0][0].toFixed(2)} ${p[0][1].toFixed(2)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
    d += ` C ${(b[0] + (c[0] - a[0]) / 6).toFixed(2)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(2)}, ${(c[0] - (e[0] - b[0]) / 6).toFixed(2)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(2)}, ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;
  }
  return d;
};

// ================================================================ Rust
export const CODE = {bg: '#15171c', border: '#4a515d', text: '#f2efe6', kw: '#f2a35e', type: '#8fc7e8', fn: '#ecd88f', str: '#a5d8ad', num: '#c3b3f0', com: '#8b929c'};
const RS_KW = /^(fn|let|mut|mod|use|struct|async|loop|if|else|pub|impl|return|as|match|move|self|crate|super|where|for|in|while|const|static|unsafe|true|false|Some|None)$/;
const RS_TY = /^([A-Z][A-Za-z0-9_]*|u8|u16|u32|u64|i32|i64|usize|bool|str)$/;
/** Colours one line of Rust: keywords, types and attributes, strings, comments, numbers, macros and functions. */
export const paintRust = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, k = 0;
  const push = (t: string, c?: string, it?: boolean) => out.push(<span key={k++} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i);
    let m: RegExpExecArray | null;
    if (rest.startsWith('//')) { push(rest, CODE.com, true); break; }
    if ((m = /^#!?\[[^\]]*(\[[^\]]*\][^\]]*)*\]/.exec(rest))) { push(m[0], CODE.type); i += m[0].length; continue; }
    if ((m = /^"(?:[^"\\]|\\.)*"/.exec(rest))) { push(m[0], CODE.str); i += m[0].length; continue; }
    if ((m = /^'static\b/.exec(rest))) { push(m[0], CODE.kw); i += m[0].length; continue; }
    if ((m = /^(0x[0-9a-fA-F]+|\d+)\b/.exec(rest))) { push(m[0], CODE.num); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_][A-Za-z0-9_]*!/.exec(rest))) { push(m[0], CODE.fn); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(rest))) {
      const w = m[0];
      const next = ln.slice(i + w.length);
      if (RS_KW.test(w)) push(w, CODE.kw);
      else if (RS_TY.test(w)) push(w, CODE.type);
      else if (/^\s*\(/.test(next) || /^::<?\(/.test(next)) push(w, CODE.fn);
      else push(w, CODE.text);
      i += w.length; continue;
    }
    push(ln[i], CODE.text); i++;
  }
  return out;
};


export type CHL = {at: KK; d?: number; until?: KK; a: number; b?: number; c?: string};
export const LH = 1.5;
/** A Rust pane. The code is shown as given; hl lights lines from a cue; show reveals lines one by one; strike crosses one out. */
export const Code: React.FC<{x: number; y: number; w: number; code: string; s?: number; hl?: CHL[]; at?: KK; d?: number; o?: number; show?: (i: number) => number; title?: string; c?: string; blur?: (i: number) => number}> =
  ({x, y, w, code, s: s0 = 27, hl = [], at, d = 0, o = 1, show, title, c = CODE.border, blur}) => {
    const S = useS();
    if (o <= 0 || (at !== undefined && !S.on(at, d))) return null;
    const p = at !== undefined ? S.sp(at, d) : 1;
    const lines = code.split('\n'), maxLen = Math.max(...lines.map(l => l.length));
    const s = Math.min(s0, (w - 16) / (0.6 * maxLen + 1.8)), lh = s * LH;
    const live = hl.filter(h => S.on(h.at, h.d || 0) && !(h.until !== undefined && S.on(h.until)));
    const cur = live[live.length - 1], lp = cur ? S.lin(cur.at, 8, cur.d || 0) : 0;
    return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`, boxSizing: 'border-box', borderRadius: 14, background: CODE.bg, border: `2px solid ${c}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', padding: `${s * 0.5}px 0`, overflow: 'hidden'}}>
      {title ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, padding: `0 ${s * 0.9}px ${s * 0.2}px`}}>{title}</div> : null}
      {lines.map((ln, i) => {
        const on = cur && i >= cur.a && i <= (cur.b ?? cur.a), hc = (cur && cur.c) || C.gold, q = show ? show(i) : 1;
        if (q <= 0) return <div key={i} style={{height: lh}} />;
        const bl = blur ? blur(i) : 0;
        return <div key={i} style={{height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: CODE.text, padding: `0 ${s * 0.7}px`, borderLeft: `5px solid ${on ? rgba(hc, lp) : 'transparent'}`, background: on ? rgba(hc, 0.16 * lp) : undefined, opacity: (cur && !on ? 1 - 0.45 * lp : 1) * q * (1 - bl * 0.75), filter: bl > 0.01 ? `blur(${bl * 7}px)` : undefined}}>{paintRust(ln || ' ')}</div>;
      })}
    </div>;
  };

// ================================================================ curves that a bag can climb
export type Curve = {L: number; at: (u: number) => P2; d: (a?: number, b?: number) => string; pts: P2[]};
const CURVES: Record<string, Curve> = {};
/** A smooth curve through points, sampled once: position at a fraction, and the path between two fractions. */
export const curve = (p: P2[]): Curve => {
  const key = p.map(q => q.join()).join(';');
  if (CURVES[key]) return CURVES[key];
  const pts: P2[] = [], n = 24;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
    const b1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], c1 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    for (let k = i ? 1 : 0; k <= n; k++) { const t = k / n, u = 1 - t; pts.push([0, 1].map(j => u * u * u * b[j] + 3 * u * u * t * b1[j] + 3 * u * t * t * c1[j] + t * t * t * c[j]) as P2); }
  }
  const acc = [0]; for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = acc[acc.length - 1] || 1;
  const at = (u: number): P2 => { const s = clamp01(u) * L; let i = 1; while (i < acc.length - 1 && acc[i] < s) i++; const t = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1); return [lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t)]; };
  const d = (a = 0, b = 1) => { const A = at(a), B = at(b); const mid = pts.filter((_, i) => acc[i] > a * L && acc[i] < b * L); return 'M' + [A, ...mid, B].map(q => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L'); };
  return (CURVES[key] = {L, at, d, pts});
};

// ================================================================ R1: bolts
/** A climbing bolt seen from the front: a steel hanger with its eye, held by a hex nut. (x, y) is the nut.
    drive 0..1 screws it in; pull 0..1 lifts it off the rock. */
export const Bolt: React.FC<{x: number; y: number; s?: number; c?: string; drive?: number; pull?: number; glow?: number; o?: number; rot?: number; painted?: boolean}> = ({x, y, s = 1, c = M.steel, drive = 1, pull = 0, glow = 0, o = 1, rot = 0, painted}) => {
  if (drive <= 0 || o <= 0) return null;
  const a = (1 - drive) * -420 + pull * 300, off = (1 - drive) * 46 + pull * 26, k = 1 + (1 - drive) * 0.5 + pull * 0.25;
  const lo = mix(c, '#000000', 0.45), hi = mix(c, '#ffffff', 0.55);
  const hex = Array.from({length: 6}, (_, i) => { const t = (i * 60 + 30) * Math.PI / 180; return `${(Math.cos(t) * 15).toFixed(1)},${(Math.sin(t) * 15).toFixed(1)}`; }).join(' ');
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o * Math.min(1, drive * 3)}>
    {glow > 0 ? <circle r={62} fill={rgba(M.ropeHi, 0.28 * glow)} /> : null}
    {!painted ? <g transform={`translate(${6 + off * 0.8},${10 + off})`} opacity={0.5}><path d="M -25 -22 Q 0 -34 25 -22 L 22 34 Q 0 62 -22 34 Z" fill="#000" /></g> : null}
    <circle r={9} fill="#0e0f12" />
    <g transform={`translate(0,${-off}) scale(${k}) rotate(${rot})`}>
      <path d="M -25 -22 Q 0 -34 25 -22 L 22 34 Q 0 62 -22 34 Z M -10 33 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0 Z" fillRule="evenodd" fill={c} stroke={lo} strokeWidth={2.5} />
      <path d="M -20 -18 Q 0 -28 20 -18" fill="none" stroke={hi} strokeWidth={3} strokeLinecap="round" opacity={painted ? 0.5 : 1} />
      <circle r={20} fill={mix(c, '#000000', 0.16)} stroke={lo} strokeWidth={1.5} />
      <polygon points={hex} fill={mix(c, '#ffffff', 0.18)} stroke={lo} strokeWidth={2} transform={`rotate(${a})`} />
      <circle r={6.5} fill={mix(c, '#000000', 0.3)} stroke={hi} strokeWidth={1.4} />
    </g>
  </g>;
};
/** a small label on its own backing, for a bolt or an object on the rock */
export const Tab: React.FC<{x: number; y: number; t: string; s?: number; c?: string; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; bg?: string; line?: string}> = ({x, y, t, s = 25, c = C.text, mono, a = 'middle', o = 1, bg = '#15171c', line = '#59616e'}) => {
  if (o <= 0) return null;
  const W = t.length * s * (mono ? 0.6 : 0.53) + s * 1.1, H = s * 1.65, x0 = a === 'start' ? x : a === 'end' ? x - W : x - W / 2;
  return <g opacity={o}><rect x={x0} y={y - H / 2} width={W} height={H} rx={H * 0.22} fill={bg} stroke={line} strokeWidth={2} /><text x={x0 + W / 2} y={y + s * 0.35} textAnchor="middle" fontFamily={mono ? MONO : FONT} fontWeight={700} fontSize={s} fill={c}>{t}</text></g>;
};

// ================================================================ R2: chalk
/** A dotted chalk line along a curve, drawn on from a to b. Each dab is a little different. */
export const Dots: React.FC<{c: Curve; p?: number; from?: number; gap?: number; r?: number; col?: string; o?: number; seed?: string; skip?: (p: P2) => number}> = ({c, p = 1, from = 0, gap = 26, r = 6.5, col = M.chalk, o = 1, seed = 'd', skip}) => {
  if (p <= 0 || o <= 0) return null;
  const n = Math.floor(c.L / gap), out: React.ReactElement[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n; if (u > p || u < from) continue;
    const [x, y] = c.at(u), k = 0.75 + 0.5 * rnd(seed + i), f = skip ? skip([x, y]) : 1;
    if (f <= 0) continue;
    out.push(<ellipse key={i} cx={x + (rnd(seed + 'x' + i) - 0.5) * r * 0.5} cy={y} rx={r * k} ry={r * (1.45 - k * 0.5)} fill={col} opacity={(0.72 + 0.28 * rnd(seed + 'o' + i)) * f} transform={`rotate(${rnd(seed + 'r' + i) * 90},${x},${y})`} />);
  }
  return <g opacity={o}>{out}</g>;
};
/** A hand-drawn chalk stroke: a thick pass, then a broken rough one over it. */
export const Chalk: React.FC<{d: string; w?: number; c?: string; p?: number; o?: number; dash?: boolean; fill?: string}> = ({d, w = 6, c = M.chalk, p = 1, o = 1, dash, fill = 'none'}) => {
  if (p <= 0 || o <= 0) return null;
  const base = dash ? {strokeDasharray: `${w * 2.6} ${w * 2}`} : {pathLength: 1, strokeDasharray: `${p} 1.01`};
  return <g opacity={o} fill={fill} strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={w} opacity={0.82} {...base} />{dash ? null : <path d={d} stroke={c} strokeWidth={w * 0.45} transform={`translate(${w * 0.35},${-w * 0.3})`} opacity={0.5} pathLength={1} strokeDasharray={`${p} 1.01`} />}</g>;
};

// ================================================================ rope, carabiner, bag, bell
export const Rope: React.FC<{d: string; w?: number; c?: string; o?: number; flow?: number}> = ({d, w = 11, c = M.rope, o = 1, flow = 0}) => o <= 0 ? null : <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
  <path d={d} stroke="#000" strokeWidth={w + 4} opacity={0.35} transform={`translate(${w * 0.3},${w * 0.45})`} />
  <path d={d} stroke={mix(c, '#000000', 0.32)} strokeWidth={w} />
  <path d={d} stroke={c} strokeWidth={w * 0.72} />
  <path d={d} stroke={mix(c, '#ffffff', 0.5)} strokeWidth={w * 0.5} strokeLinecap="butt" strokeDasharray={`${w * 0.32} ${w * 0.95}`} strokeDashoffset={-flow} />
</g>;
/** A carabiner hanging from (x, y); gate 0 shut .. 1 open. */
export const Biner: React.FC<{x: number; y: number; s?: number; rot?: number; gate?: number; c?: string; o?: number}> = ({x, y, s = 1, rot = 0, gate = 0, c = M.steel, o = 1}) => o <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o} fill="none" strokeLinecap="round">
  <path d="M 13 14 C 13 -6 -17 -6 -17 14 L -15 54 C -14 78 16 78 16 56" stroke="#000" strokeWidth={10} opacity={0.35} transform="translate(3,4)" />
  <path d="M 13 14 C 13 -6 -17 -6 -17 14 L -15 54 C -14 78 16 78 16 56" stroke={mix(c, '#000000', 0.35)} strokeWidth={9.5} /><path d="M 13 14 C 13 -6 -17 -6 -17 14 L -15 54 C -14 78 16 78 16 56" stroke={mix(c, '#ffffff', 0.25)} strokeWidth={4} />
  <line x1={16} y1={56} x2={13} y2={16} stroke={M.ropeHi} strokeWidth={7} transform={`rotate(${gate * 34},16,56)`} />
</g>;
export type Straps = {legs?: [number, number]; belt?: number; chest?: number};
/** R3: the sandbag, hung from its tie at (x, y). Straps slide in from the sides, 0..1 each. */
export const Bag: React.FC<{x: number; y: number; s?: number; rot?: number; straps?: Straps; seal?: number; c?: string; o?: number; tag?: string; tagC?: string; face?: number}> = ({x, y, s = 1, rot = 0, straps = {}, seal = 0, c = M.sack, o = 1, tag, tagC = M.blank, face = 1}) => {
  if (o <= 0) return null;
  const {legs = [1, 1], belt = 1, chest = 1} = straps;
  const lo = mix(c, '#000000', 0.34), hi = mix(c, '#ffffff', 0.34);
  const St = ({d, p, w = 15}: {d: string; p: number; w?: number}) => p <= 0 ? null : <g fill="none" strokeLinecap="round"><path d={d} stroke={M.strapLo} strokeWidth={w} pathLength={1} strokeDasharray={`${p} 1.01`} /><path d={d} stroke={M.strap} strokeWidth={w * 0.72} pathLength={1} strokeDasharray={`${p} 1.01`} /><path d={d} stroke={M.strapHi} strokeWidth={2} strokeDasharray="5 6" opacity={p >= 0.99 ? 0.9 : 0} /></g>;
  const Buckle = ({x: bx, y: by, p}: {x: number; y: number; p: number}) => p < 0.9 ? null : <g transform={`translate(${bx},${by})`}><rect x={-13} y={-11} width={26} height={22} rx={4} fill={M.steel} stroke={M.steelDk} strokeWidth={2} /><rect x={-6} y={-5} width={12} height={10} fill={M.strapLo} /></g>;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -15 14 C -72 34 -84 136 -50 166 Q 0 182 50 166 C 84 136 72 34 15 14 Z" fill="#000" opacity={0.35} transform="translate(9,12)" />
    <path d="M -13 2 Q -26 -16 -20 -26 Q 0 -14 20 -26 Q 26 -16 13 2 Z" fill={c} stroke={lo} strokeWidth={3} />
    <path d="M -15 14 C -72 34 -84 136 -50 166 Q 0 182 50 166 C 84 136 72 34 15 14 Z" fill={c} stroke={lo} strokeWidth={3.5} />
    <path d="M -46 60 C -62 96 -60 134 -42 156" fill="none" stroke={hi} strokeWidth={9} strokeLinecap="round" opacity={0.55} />
    <path d="M 38 46 C 60 84 62 130 42 160" fill="none" stroke={lo} strokeWidth={10} strokeLinecap="round" opacity={0.35} />
    <path d="M -22 24 Q -30 60 -26 92 M 4 26 Q 6 70 2 100 M 26 28 Q 34 64 30 84" fill="none" stroke={lo} strokeWidth={2.4} opacity={0.45} strokeLinecap="round" />
    <path d="M -15 8 Q 0 17 15 8" fill="none" stroke={M.ropeLo} strokeWidth={10} strokeLinecap="round" /><path d="M -15 7 Q 0 16 15 7" fill="none" stroke={M.rope} strokeWidth={6} strokeLinecap="round" />
    <St d="M -70 112 Q -34 182 -8 124" p={legs[0]} /><St d="M 70 112 Q 34 182 8 124" p={legs[1]} />
    <St d="M -72 112 Q 0 136 72 112" p={belt} w={19} /><St d="M -60 62 Q 0 84 60 62" p={chest} w={15} /><St d="M 0 12 L 0 124" p={Math.min(belt, chest)} w={13} />
    <Buckle x={0} y={124} p={belt} /><Buckle x={0} y={73} p={chest} />
    {seal > 0 ? <g transform={`translate(0,${98}) scale(${seal})`}><circle r={17} fill="#8f99a5" stroke="#4d5661" strokeWidth={3} /><circle r={10.5} fill="none" stroke="#5d6773" strokeWidth={2} /><path d="M -5 0 l 4 4 l 7 -8" fill="none" stroke="#3b434d" strokeWidth={3} strokeLinecap="round" /></g> : null}
    {tag ? <g transform={`scale(${1 / Math.max(0.4, s)})`} opacity={face}><rect x={-(tag.length * 8.2 + 16)} y={s * 186} width={tag.length * 16.4 + 32} height={42} rx={8} fill={tagC} stroke="#15171c" strokeWidth={2.5} /><text x={0} y={s * 186 + 30} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={M.ink}>{tag}</text></g> : null}
  </g>;
};
/** A brass bell hung at (x, y); ring is a swing angle in degrees. */
export const Bell: React.FC<{x: number; y: number; s?: number; ring?: number; o?: number; waves?: number}> = ({x, y, s = 1, ring = 0, o = 1, waves = 0}) => o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
  {waves > 0 && waves < 1 ? [0, 1, 2].map(i => { const r = 50 + waves * 80 + i * 24; return <g key={i} opacity={(1 - waves) * 0.9} stroke={M.brassHi} strokeWidth={5} fill="none" strokeLinecap="round"><path d={`M ${-r * 0.8} ${38 - r * 0.55} A ${r} ${r} 0 0 0 ${-r * 0.8} ${38 + r * 0.55}`} /><path d={`M ${r * 0.8} ${38 - r * 0.55} A ${r} ${r} 0 0 1 ${r * 0.8} ${38 + r * 0.55}`} /></g>; }) : null}
  <g transform={`rotate(${ring})`}><circle cx={Math.sin(ring * 0.05) * -8} cy={66} r={9} fill={M.brassLo} /><path d="M -9 4 Q -9 -8 0 -8 Q 9 -8 9 4 Z" fill={M.brassLo} /><path d="M 0 2 C 28 2 26 36 40 54 L -40 54 C -26 36 -28 2 0 2 Z" fill={M.brass} stroke={M.brassLo} strokeWidth={3} /><path d="M -14 12 C -20 24 -19 36 -26 47" stroke={M.brassHi} strokeWidth={6} fill="none" strokeLinecap="round" /><rect x={-43} y={52} width={86} height={9} rx={4.5} fill={M.brass} stroke={M.brassLo} strokeWidth={2.5} /></g>
</g>;
/** swing of something struck at a cue: degrees, dying away */
export const swing = (S: SS, k: KK, amp = 22, d = 0, rate = 0.5) => { const t = since(S, k, d); return S.on(k, d) ? amp * Math.sin(t * rate) * Math.exp(-t / 22) : 0; };

// ================================================================ R4: the enamel plate
export const SHORT: Record<string, string[]> = {'Proved': ['Proved'], 'Proved with trusted dependencies': ['Proved', 'on trust'], 'Domain gap': ['Domain gap'], 'Contradicted': ['Contradicted'], 'Too weak': ['Too weak'], 'Vacuous': ['Vacuous'], 'Unknown': ['Unknown'], 'Unmapped': ['Unmapped'], 'Out of scope': ['Out of scope']};
/** An enamel plate on two screws, centred on (x, y). p 0..1 turns it from blank to its verdict. */
export const Plate: React.FC<{x: number; y: number; w?: number; h?: number; t?: string[]; c?: string; p?: number; rot?: number; num?: string | number; s?: number; o?: number; sub?: string}> = ({x, y, w = 300, h = 120, t = [], c = M.ok, p = 1, rot = 0, num, s = 42, o = 1, sub}) => {
  if (o <= 0) return null;
  const turn = p > 0 && p < 1 ? Math.abs(Math.cos(p * Math.PI)) : 1, shown = p >= 0.5 && t.length > 0, f = shown ? c : M.blank;
  const n = t.length + (sub ? 0.7 : 0);
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${Math.max(0.03, turn)},1)`} opacity={o}>
    <rect x={-w / 2 + 6} y={-h / 2 + 9} width={w} height={h} rx={16} fill="#000" opacity={0.4} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={f} stroke={mix(f, '#000000', 0.45)} strokeWidth={4} />
    <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={10} fill="none" stroke={mix(f, '#ffffff', 0.5)} strokeWidth={2.5} />
    <path d={`M ${-w / 2 + 14} ${-h / 2 + h * 0.36} Q ${-w * 0.1} ${-h / 2 + h * 0.2} ${w / 2 - 14} ${-h / 2 + h * 0.3} V ${-h / 2 + 18} Q ${w / 2 - 14} ${-h / 2 + 12} ${w / 2 - 20} ${-h / 2 + 12} H ${-w / 2 + 20} Q ${-w / 2 + 14} ${-h / 2 + 12} ${-w / 2 + 14} ${-h / 2 + 18} Z`} fill="#fff" opacity={0.2} />
    {num !== undefined ? <text x={shown ? -w / 2 + 20 : 0} y={shown ? -h / 2 + 20 + s * 0.45 : s * 0.4} textAnchor={shown ? 'start' : 'middle'} fontFamily={MONO} fontWeight={800} fontSize={shown ? s * 0.6 : s} fill={rgba(M.ink, shown ? 0.6 : 0.75)}>{num}</text> : null}
    {shown ? t.map((l, i) => <text key={i} x={0} y={(i - (n - 1) / 2) * s * 1.05 + s * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={s} fill={M.ink}>{l}</text>) : null}
    {shown && sub ? <text x={0} y={(t.length - (n - 1) / 2 - 0.15) * s * 1.05 + s * 0.2} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={s * 0.58} fill={rgba(M.ink, 0.8)}>{sub}</text> : null}
  </g>;
};
/** A verdict plate in the page's own coordinates (top left), turning over on a cue. */
export const PlateH: React.FC<{x: number; y: number; v: string; at: KK; d?: number; w?: number; h?: number; s?: number; sub?: string; t?: string[]; blank?: boolean; c?: string}> = ({x, y, v, at, d = 0, w = 420, h = 110, s = 46, sub, t, blank, c}) => {
  const S = useS();
  const p = lin(S, at, 12, d);
  if (p <= 0 && !blank) return null;
  return <svg width={w + 20} height={h + 24} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}><Plate x={w / 2} y={h / 2} w={w} h={h} t={t || [v]} c={c || VCOL(v)} p={p} s={s} sub={sub} o={blank ? 1 : Math.min(1, p * 3)} /></svg>;
};
export const VCOL = (v: string) => VC[v] || M.grey;

// ================================================================ R5: not running yet
/** A chalk outline with its tag: "planned", or "built, not connected". */
export const Tag5: React.FC<{x: number; y: number; t?: 'planned' | 'built, not connected'; at?: KK; d?: number; s?: number; o?: number}> = ({x, y, t = 'planned', at, d = 0, s = 25, o = 1}) => {
  const S = useS();
  const p = at === undefined ? 1 : lin(S, at, 12, d);
  return p * o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, opacity: p * o, fontFamily: FONT, fontWeight: 700, fontSize: s, lineHeight: 1.2, color: M.chalk, border: `3px dashed ${M.chalk}`, borderRadius: 10, padding: `${s * 0.2}px ${s * 0.6}px`, background: rgba(C.bg, 0.85), whiteSpace: 'nowrap'}}>{t}</div>;
};

// ================================================================ panels
/** A requirement on slate, its EARS words picked out in orange. */
export const Req: React.FC<{x: number; y: number; w: number; t: string; s?: number; at?: KK; d?: number; o?: number; id?: string; from?: 'up' | 'down' | 'left' | 'right'}> = ({x, y, w, t, s = 34, at = 0, d = 0, o = 1, id, from = 'up'}) => {
  const S = useS();
  if (!S.on(at, d) || o <= 0) return null;
  const p = S.sp(at, d), off = (1 - p) * 44;
  const tr = {up: `translateY(${off}px)`, down: `translateY(${-off}px)`, left: `translateX(${-off}px)`, right: `translateX(${off}px)`}[from];
  return <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', opacity: Math.min(1, p * 1.5) * o, transform: tr, background: '#1b1e24', border: `3px solid ${rgba(M.chalk, 0.75)}`, borderRadius: 14, padding: `${s * 0.5}px ${s * 0.75}px`, fontFamily: FONT, fontSize: s, fontWeight: 600, lineHeight: 1.34, color: M.chalk, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
    {id ? <span style={{fontFamily: MONO, fontSize: s * 0.74, color: C.dim, marginRight: s * 0.5}}>{id}</span> : null}{ears(t)}
  </div>;
};
export const ears = (t: string) => t.split(/\b(IF|THEN|SHALL|WHILE|WHEN|WHERE)\b/).map((w, i) => i % 2 ? <span key={i} style={{color: M.rope, fontWeight: 800}}>{w}</span> : <React.Fragment key={i}>{w}</React.Fragment>);
/** A plain dark panel for a statement. */
export const Pane: React.FC<{x: number; y: number; w?: number; at?: KK; d?: number; c?: string; s?: number; o?: number; pad?: number; center?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, at = 0, d = 0, c = C.line, s = 32, o = 1, pad = 18, center, mono, style, children}) => {
  const S = useS();
  if (!S.on(at, d) || o <= 0) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', opacity: Math.min(1, p * 1.5) * o, transform: `translateY(${(1 - p) * 26}px)`, background: rgba('#15171c', 0.93), border: `2.5px solid ${c}`, borderRadius: 14, padding: `${pad * 0.7}px ${pad * 1.3}px`, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 600, lineHeight: 1.34, color: C.text, textAlign: center ? 'center' : undefined, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>;
};
/** The six camps as a small strip, top right: where on the route this step is. */
export const CAMPS = ['read', 'formula', 'bindings', 'harness', 'verdict', 'report'];
export const Strip: React.FC<{on: number | number[]}> = ({on}) => {
  const L = Array.isArray(on) ? on : [on];
  return <svg width={420} height={76} style={{position: 'absolute', left: 1440, top: 34, overflow: 'visible'}}>
    <path d="M -6 52 L 34 34 L 70 44 L 108 22 L 150 38 L 186 26 L 226 34 L 262 12 L 302 26 L 340 8 L 388 20 L 420 46" fill="none" stroke={M.pale} strokeWidth={3} strokeLinejoin="round" opacity={0.6} />
    {CAMPS.map((c, i) => { const x = 28 + i * 73, hot = L.includes(i + 1); return <g key={c} opacity={hot ? 1 : 0.5}><path d={`M ${x - 13} 58 L ${x} 34 L ${x + 13} 58 Z`} fill={hot ? M.rope : '#2a2e36'} stroke={hot ? M.ropeHi : M.pale} strokeWidth={2.5} strokeLinejoin="round" />{hot ? <text x={x} y={82} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={21} fill={C.text}>{c}</text> : null}</g>; })}
  </svg>;
};

// ================================================================ the cash tin
export const Coin: React.FC<{x: number; y: number; r?: number; o?: number; t?: string; flat?: boolean; c?: string}> = ({x, y, r = 22, o = 1, t, flat, c = M.coin}) => o <= 0 ? null : flat
  ? <g opacity={o}><path d={`M ${x - r} ${y} v ${r * 0.36} a ${r} ${r * 0.3} 0 0 0 ${2 * r} 0 v ${-r * 0.36} Z`} fill={mix(c, '#000000', 0.35)} /><ellipse cx={x} cy={y} rx={r} ry={r * 0.3} fill={c} stroke={mix(c, '#000000', 0.35)} strokeWidth={1.6} /></g>
  : <g opacity={o}><circle cx={x} cy={y} r={r} fill={c} stroke={mix(c, '#000000', 0.4)} strokeWidth={r * 0.12} /><circle cx={x} cy={y} r={r * 0.74} fill="none" stroke={mix(c, '#ffffff', 0.45)} strokeWidth={r * 0.08} />{t ? <text x={x} y={y + r * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={r * 0.95} fill={M.ink}>{t}</text> : null}</g>;
/** The account: a cash tin standing on (x, y). lid 0 shut .. 1 open; coins stacked inside show over the rim; crank in turns; flag shows the answer. */
export const Tin: React.FC<{x: number; y: number; s?: number; lid?: number; coins?: number; crank?: number; flag?: string; flagC?: string; op?: string; o?: number; cut?: boolean}> = ({x, y, s = 1, lid = 1, coins = 6, crank = 0, flag, flagC = M.blank, op, o = 1, cut}) => {
  if (o <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={4} cy={4} rx={190} ry={14} fill="#000" opacity={0.4} />
    {/* lid: hinged at the back edge */}
    {lid > 0.02 ? <g><path d={`M -160 -190 L 160 -190 L ${160 - 14 * lid} ${-190 - 96 * lid} L ${-160 + 14 * lid} ${-190 - 96 * lid} Z`} fill={M.tinLo} stroke="#24343f" strokeWidth={4} strokeLinejoin="round" /><path d={`M -140 -196 L 140 -196 L ${128} ${-190 - 84 * lid} L ${-128} ${-190 - 84 * lid} Z`} fill="#2d404d" /></g> : null}
    <rect x={-160} y={-196} width={320} height={26} fill="#1a262e" />
    {lid > 0.1 || cut ? Array.from({length: Math.min(3, Math.ceil(coins / 4))}, (_, c) => { const n = Math.max(0, Math.min(4, coins - c * 4)); return Array.from({length: Math.ceil(n)}, (_, i) => <Coin key={`${c}${i}`} x={-86 + c * 86} y={-178 - i * 13} r={36} flat o={Math.min(1, n - i)} />); }) : null}
    <path d="M -160 -176 L 160 -176 L 160 -14 Q 160 0 146 0 L -146 0 Q -160 0 -160 -14 Z" fill={M.tin} stroke="#24343f" strokeWidth={4} />
    <path d="M -148 -166 L -120 -166 L -120 -12 L -142 -12 Q -148 -12 -148 -18 Z" fill={M.tinHi} opacity={0.4} />
    {lid <= 0.1 ? <g><path d="M -168 -204 H 168 Q 172 -176 166 -170 H -166 Q -172 -176 -168 -204 Z" fill={M.tinHi} stroke="#24343f" strokeWidth={4} /><path d="M -34 -204 q 34 -34 68 0" fill="none" stroke="#24343f" strokeWidth={9} strokeLinecap="round" /></g> : null}
    <rect x={-70} y={-134} width={140} height={58} rx={8} fill="#1d2a33" stroke="#24343f" strokeWidth={3} />
    {flag ? <g><rect x={-64} y={-128} width={128} height={46} rx={5} fill={flagC} /><text x={0} y={-95} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={M.ink}>{flag}</text></g> : null}
    <g transform="translate(160,-84)"><rect x={-4} y={-10} width={30} height={20} fill={M.steelLo} /><g transform={`translate(30,0) scale(0.5,1) rotate(${crank * 360})`}><rect x={-8} y={-64} width={16} height={74} rx={8} fill={M.steel} stroke={M.steelDk} strokeWidth={3} /><circle cx={0} cy={-62} r={17} fill={M.rope} stroke={M.ropeLo} strokeWidth={3} /></g></g>
    {op ? <text x={0} y={-34} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={27} fill="#16222a">{op}</text> : null}
  </g>;
};
/** A shelf of rock to stand things on: its top edge runs from (x, y) to (x + w, y). */
export const Shelf: React.FC<{x: number; y: number; w: number; h?: number; seed?: string; c?: string}> = ({x, y, w, h = 70, seed = 'l', c = M.rock}) => {
  const n = Math.max(3, Math.round(w / 120));
  const bot = Array.from({length: n + 1}, (_, i) => [x + (i / n) * w, y + h * (i === 0 || i === n ? 0.35 : 0.7 + 0.5 * rnd(seed + i))] as P2);
  return <g><polygon points={[[x, y], [x + w, y], ...bot.slice().reverse()].map(p => p.join()).join(' ')} fill={mix(c, '#000000', 0.25)} />
    {bot.slice(0, -1).map((b, i) => { const t0 = x + (i / n) * w, t1 = x + ((i + 1) / n) * w; return <polygon key={i} points={`${t0},${y} ${t1},${y} ${bot[i + 1].join()} ${b.join()}`} fill={mix(c, rnd(seed + 'c' + i) > 0.5 ? '#ffffff' : '#000000', 0.05 + 0.1 * rnd(seed + 'k' + i))} />; })}
    <path d={`M ${x} ${y} H ${x + w}`} stroke={M.rockHi} strokeWidth={6} strokeLinecap="round" /></g>;
};
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; p?: number; w?: number}> = ({x, y, s = 30, c = C.teal, p = 1, w}) => p <= 0 ? null : <path d={`M ${x - s * 0.45} ${y} l ${s * 0.32} ${s * 0.34} l ${s * 0.6} ${-s * 0.72}`} fill="none" stroke={c} strokeWidth={w ?? s * 0.2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1.01`} />;
export const Cross: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 28, c = C.red, p = 1}) => p <= 0 ? null : <path d={`M ${x - s / 2} ${y - s / 2} l ${s} ${s} M ${x + s / 2} ${y - s / 2} l ${-s} ${s}`} stroke={c} strokeWidth={s * 0.2} strokeLinecap="round" opacity={Math.min(1, p * 1.5)} />;

/** A hand-held clicker: the counter. n is the number in its window; press 0..1 pushes the button down. */
export const Clicker: React.FC<{x: number; y: number; s?: number; n: React.ReactNode; press?: number; o?: number; label?: string}> = ({x, y, s = 1, n, press = 0, o = 1, label}) => o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
  <ellipse cx={8} cy={14} rx={130} ry={126} fill="#000" opacity={0.35} />
  <rect x={-20} y={-168 + press * 18} width={40} height={60} rx={9} fill={M.steel} stroke={M.steelDk} strokeWidth={4} /><rect x={-34} y={-128} width={68} height={24} rx={6} fill={M.steelLo} stroke={M.steelDk} strokeWidth={4} />
  <circle r={122} fill={M.steelLo} stroke={M.steelDk} strokeWidth={5} /><circle r={108} fill={M.steel} /><path d="M -84 -44 A 95 95 0 0 1 20 -93" fill="none" stroke={M.steelHi} strokeWidth={11} strokeLinecap="round" opacity={0.8} />
  <rect x={-76} y={-40} width={152} height={80} rx={10} fill="#15171c" stroke={M.steelDk} strokeWidth={5} /><text y={24} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={64} fill={M.chalk}>{n}</text>
  {label ? <text y={80} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={M.ink}>{label}</text> : null}
  <circle cx={146} cy={0} r={22} fill="none" stroke={M.steelLo} strokeWidth={10} />
</g>;
