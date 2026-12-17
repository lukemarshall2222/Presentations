// Lock to the Ceiling's recurring elements (outline header R1–R5) and shared helpers.
//   Line, Station parts   R1 the kitchen line seen from the front: tile wall, pass shelf, four stations, dish pit, knobs
//   Cook, Toque           R2 a cook's silhouette whose toque height is its priority at that instant; R4 name badge
//   Scale                 R2 the faint 0–3 height scale on the back wall
//   Console               R3 the series console strip: run command, then output lines (task-colour marker per line)
//   TaskCard, ResTag      R4 task cards (mint / orange / steel blue / grey) and resource tags (amber shared, lilac local)
//   Code                  the series code pane (Rust colours), scrolling, line lights, a margin sticker
//   Lines, Term, Refused  short on-screen statements, a term with its definition, a compile-error strike
// The countdown ring (R5) is the kit's Ring.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import {K, CODE, CON, ERR, PRIO, Role} from './palette';

export type KK = string | number;
type SS = ReturnType<typeof useS>;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** eased 0..1 from a cue (0 before it) */
export const ez = (S: SS, k: KK, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const lin = (S: SS, k: KK, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
/** 0 before k, 1 from k, back to 0 after j */
export const win = (S: SS, k: KK, j: KK, fade = 10, dk = 0, dj = 0) => lin(S, k, fade, dk) * (1 - lin(S, j, fade, dj));
/** a quick there-and-back pulse 0 -> 1 -> 0 starting at k */
export const pulse = (S: SS, k: KK, dur = 18, d = 0) => {
  if (!S.on(k, d)) return 0;
  const t = (S.f - S.at(k, d)) / dur;
  return t >= 1 ? 0 : Math.sin(Math.PI * t);
};
/** steps a value through a list of [cue, value] pairs, easing between them */
export const steps = (S: SS, v0: number, list: [KK, number, number?][], dur = 16) => {
  let v = v0;
  for (const [k, to, d] of list) { if (S.on(k, d || 0)) v = lerp(v, to, S.ease(k, dur, d || 0)); }
  return v;
};
export const easeIO = Easing.inOut(Easing.cubic);

// ================================================================ text
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w, center, right, o = 1, mono, wt = 600, style, children}) => (
    o <= 0 ? null :
    <div style={{position: 'absolute', left: center && w === undefined ? x - 400 : right && w === undefined ? x - 800 : x, top: y, width: w ?? (center || right ? 800 : undefined), textAlign: center ? 'center' : right ? 'right' : undefined,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'pre', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );
/** inline mono run */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.gold, children}) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, fontWeight: 600}}>{children}</span>;
/** `code` spans in a plain string become mono runs */
export const md = (s: string, c: string = C.gold): React.ReactNode => <>{s.split('`').map((t, i) => (i % 2 ? <M key={i} c={c}>{t}</M> : <React.Fragment key={i}>{t}</React.Fragment>))}</>;

/** The on-screen statements of a beat: short lines that arrive on cues, with a coloured tick. */
export const Lines: React.FC<{x: number; y: number; w: number; items: {at: KK; d?: number; t: string; c?: string}[]; s?: number; gap?: number}> = ({x, y, w, items, s = 30, gap = 22}) => {
  const S = useS();
  let cy = y;
  return <>
    {items.map((it, i) => {
      const top = cy; cy += s * 1.3 * Math.ceil(it.t.length * s * 0.47 / (w - 40)) + gap + 18;
      if (!S.on(it.at, it.d || 0)) return null;
      const p = S.sp(it.at, it.d || 0);
      return <div key={i} style={{position: 'absolute', left: x, top, width: w, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 30}px)`, display: 'flex', gap: 16, alignItems: 'flex-start'}}>
        <div style={{width: 8, alignSelf: 'stretch', borderRadius: 4, background: it.c || C.gold, flex: 'none'}} />
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.3, padding: '6px 0'}}>{md(it.t, it.c || C.gold)}</div>
      </div>;
    })}
  </>;
};

/** A term with its short definition, said once where it first appears. */
export const Term: React.FC<{x: number; y: number; at: KK; d?: number; word: string; def: string; c?: string; w?: number}> = ({x, y, at, d = 0, word, def, c = C.gold, w}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 16}px)`, fontFamily: FONT, fontSize: 25, color: C.dim, background: rgba(C.panel, 0.92), border: `1.5px solid ${rgba(c, 0.6)}`, borderRadius: 12, padding: '8px 16px', whiteSpace: w ? undefined : 'nowrap'}}>
    <span style={{color: c, fontWeight: 800}}>{word}</span><span style={{fontWeight: 500}}>{'  '}{def}</span>
  </div>;
};

/** A compile-time refusal: a red strike across a span and a short reason (series rule). */
export const Refused: React.FC<{x: number; y: number; w: number; at: KK; d?: number; reason: React.ReactNode; s?: number; label?: string}> = ({x, y, w, at, d = 0, reason, s = 24, label = 'compile error'}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 12, d);
  return <div style={{position: 'absolute', left: x, top: y, width: w}}>
    <div style={{height: 5, borderRadius: 3, background: ERR, width: `${p * 100}%`, boxShadow: `0 0 10px ${rgba(ERR, 0.6)}`}} />
    <div style={{marginTop: 8, opacity: S.lin(at, 10, d + 6), display: 'flex', gap: 12, alignItems: 'baseline', fontFamily: FONT}}>
      <span style={{fontSize: s * 0.8, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: '#fff', background: ERR, borderRadius: 6, padding: '2px 10px'}}>{label}</span>
      <span style={{fontSize: s, fontWeight: 600, color: ERR}}>{reason}</span>
    </div>
  </div>;
};

// ================================================================ R4: task cards and resource tags
export const TaskCard: React.FC<{x: number; y: number; name: string; role: Role; prio?: number | string; at?: KK; d?: number; s?: number; o?: number; glow?: number}> = ({x, y, name, role, prio, at = 0, d = 0, s = 28, o = 1, glow = 0}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const col = K[role];
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.6) * o, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontSize: s, fontWeight: 700,
    background: rgba(col, 0.16), border: `2.5px solid ${col}`, borderRadius: 14, padding: '6px 14px', color: C.text, boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(col, 0.8 * glow)}` : undefined}}>
    <span>{name}</span>
    {prio !== undefined ? <span style={{fontSize: s * 0.8, color: '#0d1117', background: col, borderRadius: 8, padding: '1px 8px'}}>{typeof prio === 'number' ? `p${prio}` : prio}</span> : null}
  </div>;
};
export const ResTag: React.FC<{x: number; y: number; name: string; kind: 'shared' | 'local'; ceil?: number; at?: KK; d?: number; s?: number; lit?: number; o?: number}> = ({x, y, name, kind, ceil, at = 0, d = 0, s = 26, lit = 0, o = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const col = K[kind];
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.6) * o, display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontSize: s, fontWeight: 700,
    background: rgba(col, 0.14 + 0.2 * lit), border: `2.5px dashed ${col}`, borderRadius: 10, padding: '5px 14px', color: col}}>
    <span>{name}</span>
    {ceil !== undefined ? <span style={{color: lit ? '#fff' : col, fontWeight: 800, textShadow: lit ? `0 0 12px ${col}` : undefined}}>⌈{ceil}⌉</span> : null}
  </div>;
};

// ================================================================ R1, R2: the kitchen line (SVG, local units)
export const U = 46;              // toque height per priority level
export const HEAD = 128;          // shoulder line to top of head
export const BAND = 18;           // toque band height
/** y of the top of a toque at level L, for a cook standing with shoulders on baseline 0 */
export const toqueTop = (L: number) => -HEAD - BAND - L * U;

/** A toque: a band, and above it a pleated crown whose height is the level. */
export const Toque: React.FC<{level: number; num?: boolean; numO?: number; crownClip?: React.ReactNode}> = ({level, num, numO = 1}) => {
  const h = Math.max(0, level) * U;
  const y0 = -HEAD - BAND;
  return <g>
    {h > 0.5 ? <g>
      <path d={`M -33 ${y0 + 2} L -36 ${y0 - h + 14} Q -36 ${y0 - h} -22 ${y0 - h} L 22 ${y0 - h} Q 36 ${y0 - h} 36 ${y0 - h + 14} L 33 ${y0 + 2} Z`} fill={K.toque} stroke={K.toqueShade} strokeWidth={2} />
      {[-16, 0, 16].map(px => <line key={px} x1={px} y1={y0 - 2} x2={px * 1.1} y2={y0 - h + 8} stroke={K.toqueShade} strokeWidth={2} opacity={Math.min(1, h / 20)} />)}
    </g> : null}
    <rect x={-31} y={y0} width={62} height={BAND} rx={3} fill={K.toque} stroke={K.toqueShade} strokeWidth={2} />
    {num ? <text x={0} y={y0 + 14.5} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={15} fill="#1a1f26" opacity={numO}>{Math.round(level)}</text> : null}
  </g>;
};

/** A cook from the shoulders up, standing with shoulders on (x, y). Colour by role; toque height = level. */
export const Cook: React.FC<{x: number; y: number; role: Role; level: number; name?: string; prio?: number | string; num?: boolean; o?: number; s?: number; red?: number; lean?: number; face?: number; children?: React.ReactNode; badge?: boolean}> =
  ({x, y, role, level, name, prio, num, o = 1, s = 1, red = 0, lean = 0, children, badge = true}) => {
    if (o <= 0) return null;
    const col = K[role];
    return <g transform={`translate(${x},${y}) scale(${s}) rotate(${lean})`} opacity={o}>
      <path d="M -70 30 L -70 -6 C -70 -44 -42 -62 -18 -66 L 18 -66 C 42 -62 70 -44 70 -6 L 70 30 Z" fill={col} stroke={red ? ERR : rgba('#000000', 0.25)} strokeWidth={red ? 5 * red : 2} />
      <rect x={-13} y={-80} width={26} height={18} fill={col} />
      <circle cx={0} cy={-98} r={31} fill={col} stroke={red ? ERR : rgba('#000000', 0.25)} strokeWidth={red ? 5 * red : 2} />
      <Toque level={level} num={num} />
      {red ? <path d={`M -36 ${toqueTop(level) - 6} L 36 ${toqueTop(level) - 6}`} stroke={ERR} strokeWidth={0} /> : null}
      {badge && name ? <g>
        <rect x={-50} y={-44} width={100} height={34} rx={8} fill="#11161d" stroke={rgba('#ffffff', 0.25)} strokeWidth={1.5} />
        <text x={prio !== undefined ? -6 : 0} y={-21} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} fill={col}>{name}</text>
        {prio !== undefined ? <text x={38} y={-21} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={15} fill={C.text}>{typeof prio === 'number' ? `p${prio}` : prio}</text> : null}
      </g> : null}
      {children}
    </g>;
  };

/** The tile wall behind the line. */
export const Wall: React.FC<{x: number; y: number; w: number; h: number; id: string; o?: number}> = ({x, y, w, h, id, o = 1}) => (
  <g opacity={o}>
    <defs>
      <pattern id={`tile-${id}`} width={44} height={30} patternUnits="userSpaceOnUse" x={x} y={y}>
        <rect width={44} height={30} fill={K.tile} />
        <path d="M 0 0.5 H 44 M 0.5 0 V 15 M 22.5 15 V 30 M 0 15.5 H 44" stroke={K.tileLine} strokeWidth={1.4} />
      </pattern>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#tile-${id})`} rx={6} />
  </g>
);

/** R2: the faint height scale on the back wall, levels 0..3, for cooks standing on baseline y. */
export const Scale: React.FC<{x: number; w: number; y: number; p?: number; max?: number; lit?: number}> = ({x, w, y, p = 1, max = 3, lit = -1}) => {
  if (p <= 0) return null;
  const n = Math.ceil(p * (max + 1));
  return <g>
    {Array.from({length: n}, (_, L) => {
      const yy = y + toqueTop(L);
      return <g key={L} opacity={0.55 * Math.min(1, p * (max + 1) - L)}>
        <line x1={x + 34} y1={yy} x2={x + w} y2={yy} stroke={L === lit ? K.shared : rgba(K.ink, 0.35)} strokeWidth={L === lit ? 3 : 1.6} strokeDasharray="10 10" />
        <text x={x + 12} y={yy + 8} fontFamily={MONO} fontWeight={700} fontSize={22} fill={PRIO[L]}>{L}</text>
      </g>;
    })}
  </g>;
};

/** R1: the pass shelf (stainless, drawn from the left by p). */
export const Shelf: React.FC<{x: number; y: number; w: number; p?: number}> = ({x, y, w, p = 1}) => (
  p <= 0 ? null :
  <g>
    <rect x={x} y={y} width={w * p} height={26} rx={4} fill={K.steel} />
    <rect x={x} y={y} width={w * p} height={6} rx={3} fill={K.steelHi} />
    <rect x={x} y={y + 22} width={w * p} height={4} fill={K.steelLo} />
  </g>
);
/** R1: four stations' front panels under the shelf, numbers low, a row of burner knobs (knob = 0 off .. 1 on). */
export const Stations: React.FC<{x: number; y: number; sw: number; n?: number; p?: number; numP?: number; knob?: number | number[]; h?: number; labels?: string[]}> = ({x, y, sw, n = 4, p = 1, numP = 1, knob = 1, h = 120, labels}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const pp = clamp01(p * n - i);
      if (pp <= 0) return null;
      const sx = x + i * sw;
      const kv = Array.isArray(knob) ? knob[i] : knob;
      return <g key={i} opacity={pp}>
        <rect x={sx + 6} y={y + 30} width={sw - 12} height={h * pp} rx={6} fill="#1d232c" stroke={rgba(K.steel, 0.45)} strokeWidth={2} />
        {[0, 1, 2].map(k => {
          const cx = sx + sw / 2 + (k - 1) * 46, cy = y + 62;
          const ang = lerp(-120, 0, kv);
          return <g key={k} transform={`translate(${cx},${cy}) rotate(${ang})`}>
            <circle r={15} fill={K.steelLo} stroke={K.steelHi} strokeWidth={2} />
            <line x1={0} y1={0} x2={0} y2={-12} stroke={K.ink} strokeWidth={3.5} strokeLinecap="round" />
          </g>;
        })}
        <text x={sx + sw / 2} y={y + h + 14} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={rgba(K.ink, 0.85 * numP)}>{labels ? labels[i] : i}</text>
      </g>;
    })}
  </g>
);
/** R1: the dish pit at the far left (a sink). */
export const DishPit: React.FC<{x: number; y: number; p?: number}> = ({x, y, p = 1}) => (
  p <= 0 ? null :
  <g opacity={p}>
    <rect x={x} y={y + 30} width={150} height={120} rx={6} fill="#1a2027" stroke={rgba(K.steel, 0.45)} strokeWidth={2} />
    <rect x={x - 4} y={y} width={158} height={26} rx={4} fill={K.steelLo} />
    <path d={`M ${x + 120} ${y} v -52 q 0 -14 -16 -14 h -18`} fill="none" stroke={K.steel} strokeWidth={6} strokeLinecap="round" />
    <text x={x + 75} y={y + 134} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={19} fill={rgba(K.ink, 0.6)}>dish pit</text>
  </g>
);
/** A thought bubble with a value, over a cook's head (cook-local units, above the toque). */
export const Bubble: React.FC<{x: number; y: number; v: React.ReactNode; o?: number; c?: string}> = ({x, y, v, o = 1, c = '#111'}) => (
  o <= 0 ? null :
  <g opacity={o}>
    <circle cx={x - 26} cy={y + 46} r={7} fill={K.board} />
    <circle cx={x - 12} cy={y + 28} r={10} fill={K.board} />
    <ellipse cx={x + 16} cy={y - 6} rx={42} ry={32} fill={K.board} />
    <text x={x + 16} y={y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={c}>{v}</text>
  </g>
);
/** A plate seen from the front, with optional piped text on its rim. */
export const Plate: React.FC<{x: number; y: number; o?: number; piped?: React.ReactNode; glow?: number; w?: number}> = ({x, y, o = 1, piped, glow = 0, w = 120}) => (
  o <= 0 ? null :
  <g opacity={o}>
    {glow ? <ellipse cx={x} cy={y - 6} rx={w * 0.62} ry={22} fill={K.lamp} opacity={0.35 * glow} /> : null}
    <ellipse cx={x} cy={y} rx={w / 2} ry={13} fill={K.plateRim} />
    <ellipse cx={x} cy={y - 3} rx={w / 2 - 6} ry={10} fill={K.plate} />
    <ellipse cx={x} cy={y - 5} rx={w / 2 - 26} ry={6} fill={rgba('#000000', 0.06)} />
    {piped !== undefined ? <text x={x} y={y + 2} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={w > 150 ? 22 : 18} fill={K.sauce}>{piped}</text> : null}
  </g>
);

// ================================================================ the series code pane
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

export type CHL = {at: KK; d?: number; until?: KK; a: number; b?: number; sub?: string; c?: string};
export type Sticker = {at: KK; d?: number; line: number; text: string; c?: string};
export const LH = 1.42;
/** The series code pane. code is shown verbatim (a "⋮" before #[rtic::app is the folded prelude chip).
    rows = visible lines; scroll = [[cue, firstLine], ...]; hl lights a line (or a substring of it) from a cue. */
export const Code: React.FC<{x: number; y: number; w: number; rows: number; s?: number; code: string; scroll?: [KK, number, number?][]; hl?: CHL[]; sticker?: Sticker; o?: number; at?: KK; d?: number; dim?: number; children?: React.ReactNode}> =
  ({x, y, w, rows, s: s0 = 24, code, scroll = [], hl = [], sticker, o = 1, at, d = 0, dim = 0, children}) => {
    let s = s0;
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const p = at !== undefined ? S.sp(at, d) : 1;
    const lines = code.split('\n');
    const first = steps(S, 0, scroll, 24);
    // shrink the face so the longest line fits the pane
    const maxLen = Math.max(...lines.map(l => l.length));
    s = Math.min(s, (w - 16) / (0.6 * maxLen + 1.6));
    const lh = s * LH;
    const pad = s * 0.5;
    const h = rows * lh + pad * 2;
    const live = hl.filter(hh => S.on(hh.at, hh.d || 0) && !(hh.until !== undefined && S.on(hh.until)));
    const cur = live[live.length - 1];
    const lp = cur ? S.lin(cur.at, 8, cur.d || 0) : 0;
    return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o * Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`, boxSizing: 'border-box', borderRadius: 14, background: CODE.bg, border: `2px solid ${CODE.border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: pad - first * lh}}>
        {lines.map((ln, i) => {
          const on = cur && i >= cur.a && i <= (cur.b ?? cur.a);
          const hc = (cur && cur.c) || C.gold;
          const isPrelude = ln.trim() === '⋮' && (lines[i + 1] || '').startsWith('#[rtic::app');
          const fade = dim && !on ? 1 - dim : 1;
          const base: React.CSSProperties = {height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: CODE.text, padding: `0 ${s * 0.8}px`, borderLeft: `5px solid ${on ? rgba(hc, lp) : 'transparent'}`, background: on && !cur!.sub ? rgba(hc, 0.13 * lp) : undefined, opacity: cur && !on ? 1 - 0.35 * lp * (cur.sub ? 0 : 1) : fade, position: 'relative'};
          if (isPrelude) return <div key={i} style={base}><span style={{fontFamily: FONT, fontSize: s * 0.75, fontWeight: 700, color: C.dim, border: `1.5px solid ${C.line}`, borderRadius: 999, padding: `1px ${s * 0.5}px`, background: C.bg}}>⋯ prelude</span></div>;
          if (ln.trim() === '⋮') return <div key={i} style={{...base, color: C.dim}}>{ln}</div>;
          if (on && cur!.sub && ln.includes(cur!.sub)) {
            const a = ln.indexOf(cur!.sub);
            return <div key={i} style={base}>
              <span style={{position: 'absolute', left: s * 0.8 + a * s * 0.6 - 4, top: 3, width: cur!.sub.length * s * 0.6 + 8, height: lh - 6, borderRadius: 6, background: rgba(hc, 0.28 * lp), boxShadow: `0 0 0 2px ${rgba(hc, 0.8 * lp)}`}} />
              <span style={{position: 'relative'}}>{paintRust(ln)}</span>
            </div>;
          }
          return <div key={i} style={base}>{paintRust(ln || ' ')}</div>;
        })}
      </div>
      {sticker && S.on(sticker.at, sticker.d || 0) ? (() => {
        const sp = S.sp(sticker.at, sticker.d || 0, {damping: 11, stiffness: 160});
        const sy = pad + (sticker.line - first) * lh + lh / 2;
        const lnLen = lines[sticker.line].length;
        const sx = Math.min(w - 120, s * 0.8 + lnLen * s * 0.6 + 70);
        return <div style={{position: 'absolute', left: sx - 60, top: sy - 60, width: 120, height: 120, borderRadius: 60, background: sticker.c || K.dayDot, transform: `scale(${sp}) rotate(${-8 + 8 * sp}deg)`, boxShadow: '0 6px 16px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 19, lineHeight: 1.1, color: '#1a1a1a', padding: 10, boxSizing: 'border-box'}}>{sticker.text}</div>;
      })() : null}
      {children}
    </div>;
  };
/** y (page) of the middle of line i in a Code pane at (x, y) with the given first visible line. */
export const codeLineY = (y: number, s: number, i: number, first = 0) => y + s * 0.5 + (i - first + 0.5) * s * LH;
export const codeColX = (x: number, s: number, c: number) => x + 2 + 5 + s * 0.8 + c * s * 0.6;

// ================================================================ R3: the console strip
export type CLine = {t: string; at?: KK; d?: number; who?: string};
/** The series console: the run command in muted text, then output lines in green, each with a dot in its task's colour. */
export const Console: React.FC<{x: number; y: number; w: number; cmd: string; lines: CLine[]; s?: number; rows?: number; at?: KK; d?: number; empty?: React.ReactNode}> =
  ({x, y, w, cmd, lines, s = 26, rows, at, d = 0, empty}) => {
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const p = at !== undefined ? S.ease(at, 14, d) : 1;
    const lh = s * 1.4;
    const n = rows ?? lines.length;
    const shown = lines.filter(l => l.at === undefined || S.on(l.at, l.d || 0));
    return <div style={{position: 'absolute', left: x, top: y, width: w, height: lh * (n + 1) + 24, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, boxSizing: 'border-box', background: CON.bg, border: `1.5px solid ${C.line}`, borderRadius: 12, padding: '12px 0', overflow: 'hidden'}}>
      <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: CON.cmd, padding: '0 22px 0 46px'}}>{cmd}</div>
      {lines.map((l, i) => {
        const on = l.at === undefined || S.on(l.at, l.d || 0);
        if (!on) return null;
        const pp = l.at === undefined ? 1 : S.lin(l.at, 6, l.d || 0);
        return <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: CON.out, padding: '0 22px 0 46px', opacity: pp}}>
          {l.who ? <span style={{position: 'absolute', left: 20, top: lh / 2 - 6, width: 12, height: 12, borderRadius: 6, background: l.who}} /> : null}
          {l.t}
        </div>;
      })}
      {shown.length === 0 && empty ? <div style={{padding: '0 22px 0 46px', fontFamily: FONT, fontSize: s * 0.85, lineHeight: `${lh}px`, color: C.dim}}>{empty}</div> : null}
    </div>;
  };

/** A frame of braces drawn in the air: { ... } around a box, drawing in with p. */
export const Braces: React.FC<{x: number; y: number; w: number; h: number; p: number; c?: string; label?: string; sw?: number}> = ({x, y, w, h, p, c = C.gold, label, sw = 5}) => {
  if (p <= 0) return null;
  const br = (side: 1 | -1) => {
    const cx = side < 0 ? x : x + w;
    const k = 22 * side;
    return `M ${cx + k} ${y} Q ${cx} ${y} ${cx} ${y + 24} L ${cx} ${y + h / 2 - 16} Q ${cx} ${y + h / 2} ${cx - k} ${y + h / 2} Q ${cx} ${y + h / 2} ${cx} ${y + h / 2 + 16} L ${cx} ${y + h - 24} Q ${cx} ${y + h} ${cx + k} ${y + h}`;
  };
  const L = h + 80;
  return <g opacity={Math.min(1, p * 2)}>
    <path d={br(-1)} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
    <path d={br(1)} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
    {label ? <text x={x + w / 2} y={y - 14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={c} opacity={p}>{label}</text> : null}
  </g>;
};

/** Headline for a beat (top left, under the chapter pill). */
export const Head: React.FC<{children: React.ReactNode; sub?: React.ReactNode; at?: KK; y?: number}> = ({children, sub, at = 0, y = 112}) => {
  const S = useS();
  const p = S.ease(at, 20, 2);
  return <div style={{position: 'absolute', left: 100, top: y, opacity: p, transform: `translateX(${(1 - p) * -24}px)`, display: 'flex', gap: 20, alignItems: 'stretch'}}>
    <div style={{width: 8, borderRadius: 4, background: C.gold}} />
    <div>
      <div style={{fontFamily: FONT, fontSize: 50, fontWeight: 800, color: C.text, lineHeight: 1.05}}>{children}</div>
      {sub ? <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 500, color: C.dim, marginTop: 6}}>{sub}</div> : null}
    </div>
  </div>;
};

export const SvgL: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export {interpolate, CL};
