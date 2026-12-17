// This video's recurring elements: λ-terms laid out one glyph per cell (so any glyph can be found, retyped,
// moved or wired), binding wires and free stubs, the amber redex glow, the puzzle card and its strip, the small
// rule card in the left margin, the green answer tile, the plain-words line, verdict marks, and a demo ring.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25});
export const HUES = ['#5fd3e0', '#ee8fd8', '#b39dff', '#ff9f6b'];

/** Opacity for something that fades in on one key and (optionally) out on another. */
export const useFade = () => {
  const S = useS();
  return (a: K, b?: K, dur = 12) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined ? 1 : 1 - S.lin(b, dur));
};
/** 0 → 1 on key a over dur frames (eased), 0 before. */
export const useP = () => {
  const S = useS();
  return (a: K, dur = 14, d = 0) => (S.on(a, d) ? S.ease(a, dur, d) : 0);
};

// ---------------------------------------------------------------- terms
export const cw = (s: number) => s * 0.6;
export const chars = (t: string) => Array.from(t);
export const tlen = (t: string) => chars(t).length;
/** x of the centre of glyph i of a term set at x with size s. */
export const gx = (x: number, s: number, i: number) => x + (i + 0.5) * cw(s);
/** Width of a term in px. */
export const tw = (t: string, s: number) => tlen(t) * cw(s);

const WORDS = /^(suc|zero|one|two|true|false|iszero|n)$/;
export type Role = {role: 'p' | 'lam' | 'bind' | 'bound' | 'free' | 'word'; h?: number; to?: number};
/** Who binds what: λ glyphs, binder variables (with a hue), bound variables (with their binder's index), free ones. */
export const scan = (src: string, hue0 = 0): Role[] => {
  const ch = chars(src);
  const info: Role[] = ch.map(() => ({role: 'p'}));
  const scopes: {n: string; i: number; d: number; h: number}[] = [];
  let depth = 0, hue = hue0;
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i];
    if (c === '(') { depth++; continue; }
    if (c === ')') { depth--; while (scopes.length && scopes[scopes.length - 1].d > depth) scopes.pop(); continue; }
    if (c === 'λ') {
      info[i] = {role: 'lam'};
      let j = i + 1;
      while (j < ch.length && /[a-z]/.test(ch[j])) {
        const h = hue++ % HUES.length;
        info[j] = {role: 'bind', h};
        scopes.push({n: ch[j], i: j, d: depth, h});
        j++;
      }
      i = j - 1;
      continue;
    }
    if (/[a-z]/.test(c)) {
      let j = i;
      while (j < ch.length && /[a-z]/.test(ch[j])) j++;
      if (j - i > 1 && WORDS.test(ch.slice(i, j).join(''))) {
        for (let k = i; k < j; k++) info[k] = {role: 'word'};
        i = j - 1; continue;
      }
      for (let k = i; k < j; k++) {
        const sc = [...scopes].reverse().find(s => s.n === ch[k]);
        info[k] = sc ? {role: 'bound', h: sc.h, to: sc.i} : {role: 'free'};
      }
      i = j - 1;
    }
  }
  return info;
};

export type GOpt = {c?: string; o?: number; dx?: number; dy?: number; ch?: string; ch2?: string; q?: number; w?: number; bg?: string; bd?: string; sc?: number; hide?: boolean};
export type TmProps = {
  x: number; y: number; s?: number; t: string; o?: number; w?: number; ink?: string;
  /** colour the binding structure: binders blue, bound vars in their binder's hue, free ones dim */
  hues?: boolean; hue0?: number;
  /** per-glyph overrides */
  st?: (i: number, ch: string, r: Role) => GOpt | undefined | void;
  /** draw binding wires (and free stubs) above the term; wo is their opacity */
  wires?: boolean; wo?: number; stubs?: boolean; hueOf?: Record<number, string>; lift?: number;
  anchor?: 'start' | 'middle';
  /** false draws only the wires (a wire skeleton) */
  glyphs?: boolean;
};
/** A λ-term in mono, one glyph per cell. */
export const Tm: React.FC<TmProps> = ({x, y, s = 44, t, o = 1, w = 500, ink = C.text, hues, hue0 = 0, st, wires, wo = 1, stubs = true, hueOf = {}, lift = 0, anchor = 'start', glyphs = true}) => {
  const ch = chars(t);
  const info = scan(t, hue0);
  const c0 = cw(s);
  const x0 = anchor === 'middle' ? x - (ch.length * c0) / 2 : x;
  const lh = s * 1.3;
  const hueAt = (bi: number) => hueOf[bi] ?? HUES[info[bi].h ?? 0];
  const opts = ch.map((c, i) => (st ? st(i, c, info[i]) : undefined) || {});
  const colOf = (i: number) => {
    const r = info[i];
    if (r.role === 'lam') return C.blue;
    if (r.role === 'bind') return hues || wires ? hueAt(i) : C.blue;
    if (ch[i] === '.' && i > 0 && (info[i - 1].role === 'bind')) return C.blue;
    if (r.role === 'bound') return hues || wires ? hueAt(r.to!) : ink;
    if (r.role === 'free') return hues || wires ? C.dim : ink;
    return ink;
  };
  const top = y + s * 0.18;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {wires ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: wo}}>
          {ch.map((c, i) => {
            const r = info[i], g = opts[i];
            if (g.hide || (g.o ?? 1) <= 0) return null;
            const xi = x0 + (i + 0.5) * c0 + (g.dx || 0);
            if (r.role === 'bound') {
              const xb = x0 + (r.to! + 0.5) * c0 + (opts[r.to!].dx || 0);
              const hh = 10 + Math.min(40, Math.abs(xi - xb) * 0.22) + lift;
              return <path key={i} d={`M${xb} ${top} C${xb} ${top - hh} ${xi} ${top - hh} ${xi} ${top}`} fill="none" stroke={hueAt(r.to!)} strokeWidth={3} strokeLinecap="round" opacity={0.95 * (g.o ?? 1)} />;
            }
            if (r.role === 'free' && stubs) {
              return (
                <g key={i} opacity={g.o ?? 1}>
                  <line x1={xi} y1={top} x2={xi} y2={top - 18} stroke={C.dim} strokeWidth={2.5} strokeDasharray="4 4" />
                  <circle cx={xi} cy={top - 23} r={4.5} fill="none" stroke={C.dim} strokeWidth={2.2} />
                </g>
              );
            }
            return null;
          })}
        </svg>
      ) : null}
      {glyphs ? ch.map((c, i) => {
        const g = opts[i];
        if (c === ' ' || g.hide) return null;
        const left = x0 + i * c0 + (g.dx || 0);
        const col = g.c ?? colOf(i);
        const q = g.ch2 !== undefined ? clamp01(g.q ?? 0) : 0;
        const base: React.CSSProperties = {position: 'absolute', top: 0, left: 0, width: c0, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: g.w ?? w, lineHeight: `${lh}px`, height: lh};
        return (
          <div key={i} style={{position: 'absolute', left, top: y + (g.dy || 0), width: c0, height: lh, opacity: g.o ?? 1, transform: g.sc ? `scale(${g.sc})` : undefined}}>
            {g.bg || g.bd ? <div style={{position: 'absolute', left: -2, right: -2, top: lh * 0.08, bottom: lh * 0.08, borderRadius: 6, background: g.bg, border: g.bd ? `2.5px solid ${g.bd}` : undefined}} /> : null}
            <div style={{...base, color: col, opacity: 1 - q, transform: `translateY(${-q * s * 0.5}px)${(g.ch ?? c) === '→' ? ' scaleX(0.62)' : ''}`}}>{g.ch ?? c}</div>
            {g.ch2 !== undefined && q > 0 ? <div style={{...base, color: col, opacity: q, transform: `translateY(${(1 - q) * s * 0.5}px)`}}>{g.ch2}</div> : null}
          </div>
        );
      }) : null}
    </div>
  );
};

/** An amber (or any) glow behind glyphs a..b-1 of a term at (x, y) of size s. */
export const Glow: React.FC<{x: number; y: number; s: number; a: number; b: number; c?: string; o?: number; dx?: number; fill?: number}> = ({x, y, s, a, b, c = C.amber, o = 1, dx = 0, fill = 0.2}) => {
  if (o <= 0) return null;
  const c0 = cw(s);
  return <div style={{position: 'absolute', left: x + a * c0 - 6 + dx, top: y + s * 0.04, width: (b - a) * c0 + 12, height: s * 1.22, borderRadius: 10, background: rgba(c, fill * o), border: `2.5px solid ${rgba(c, 0.95 * o)}`, boxShadow: `0 0 ${24 * o}px ${rgba(c, 0.45 * o)}`}} />;
};
/** An underline under glyphs a..b-1 that draws from left to right with p. */
export const ULine: React.FC<{x: number; y: number; s: number; a: number; b: number; p: number; c?: string; dash?: boolean; o?: number; dy?: number}> = ({x, y, s, a, b, p, c = C.text, dash, o = 1, dy = 0}) => {
  if (p <= 0 || o <= 0) return null;
  const c0 = cw(s);
  const W = (b - a) * c0;
  return <div style={{position: 'absolute', left: x + a * c0, top: y + s * 1.22 + dy, width: W * p, height: 0, borderTop: `${dash ? 3 : 4}px ${dash ? 'dotted' : 'solid'} ${c}`, opacity: o}} />;
};

// ---------------------------------------------------------------- the puzzle card and its strip
export const ProbTag: React.FC<{k: number; s?: number}> = ({k, s = 24}) => (
  <span style={{display: 'inline-block', fontFamily: FONT, fontSize: s, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.bg, background: C.slate, borderRadius: 8, padding: '3px 12px', whiteSpace: 'nowrap'}}>Problem {k} of 10</span>
);
/** The slate question card (recurring element 1). Content is placed absolutely inside it. */
export const QCard: React.FC<{k: number; x?: number; y?: number; w?: number; h: number; at?: K; children?: React.ReactNode; style?: React.CSSProperties}> = ({k, x = 100, y = 140, w = 1420, h, at = 0, children, style}) => {
  const S = useS();
  const p = S.sp(at, 0, {damping: 18, stiffness: 110});
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 120, width: w, height: h, opacity: Math.min(1, p * 1.5), ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.slate, 0.55)}`, borderTop: `6px solid ${C.slate}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 28, top: 24}}><ProbTag k={k} /></div>
      {children}
    </div>
  );
};
/** The card shrunk to a strip along the top of a work slide: tag plus the question in short. */
export const Strip: React.FC<{k: number; children?: React.ReactNode; w?: number}> = ({k, children, w = 1720}) => {
  const S = useS();
  const p = S.sp(0, 0, {damping: 18, stiffness: 120});
  return (
    <div style={{position: 'absolute', left: 100, top: 118, width: w, height: 66, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * -30}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: C.panel, border: `2px solid ${rgba(C.slate, 0.5)}`, borderLeft: `6px solid ${C.slate}`}} />
      <div style={{position: 'absolute', left: 20, top: 0, height: 66, display: 'flex', alignItems: 'center', gap: 22, whiteSpace: 'nowrap'}}>
        <ProbTag k={k} s={22} />
        <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 500, color: C.slate, display: 'flex', alignItems: 'center', gap: 14}}>{children}</div>
      </div>
    </div>
  );
};
/** Inline mono inside running text. */
export const mo = (t: React.ReactNode, c: string = C.text, s?: number) => <span style={{fontFamily: MONO, color: c, fontSize: s ?? '0.95em', whiteSpace: 'pre'}}>{t}</span>;

// ---------------------------------------------------------------- the rule card (small copy, left margin)
export const RULES = ['writing terms', 'renaming (α)', 'substitution', 'β-step', 'normal form'];
export type RGlow = {row: number; at: K; dur?: number};
export type RChip = {t: string; at: K; flash?: K[]};
/** The small rule card in the left margin. glow lights a row briefly; chips dock under the rows. */
export const RuleMini: React.FC<{glow?: RGlow[]; chips?: RChip[]; at?: K; y?: number; o?: number}> = ({glow = [], chips = [], at = 0, y = 214, o = 1}) => {
  const S = useS();
  const p = S.sp(at, 4, {damping: 18});
  const lit = (row: number) => glow.filter(g => g.row === row).reduce((m, g) => {
    if (!S.on(g.at)) return m;
    const d = g.dur ?? 40;
    const v = S.lin(g.at, 6) * (1 - S.lin(g.at, 10, d));
    return Math.max(m, v);
  }, 0);
  return (
    <div style={{position: 'absolute', left: 100, top: y, width: 262, opacity: Math.min(1, p * 1.5) * o, transform: `translateX(${(1 - p) * -40}px)`}}>
      <div style={{borderRadius: 16, background: C.panel, border: `2px solid ${C.line}`, borderTop: `5px solid ${C.blue}`, padding: '12px 14px 14px'}}>
        <div style={{...txt(22, 800, C.blue), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6}}>The toolkit</div>
        {RULES.map((r, i) => {
          const g = lit(i);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '5px 8px', borderRadius: 8, background: rgba(C.amber, 0.22 * g), border: `2px solid ${rgba(C.amber, g)}`}}>
              <span style={{...txt(22, 800, g > 0.3 ? C.amber : C.dim, true)}}>{i + 1}</span>
              <span style={{...txt(24, 600, g > 0.3 ? C.text : C.dim)}}>{r}</span>
            </div>
          );
        })}
        {chips.map((c, i) => {
          if (!S.on(c.at)) return null;
          const q = S.sp(c.at, 0, {damping: 14});
          const fl = (c.flash || []).reduce((m, f) => (S.on(f) ? Math.max(m, S.lin(f, 5) * (1 - S.lin(f, 10, 20))) : m), 0);
          return (
            <div key={'c' + i} style={{marginTop: 8, padding: '6px 8px', borderRadius: 10, background: rgba(C.amber, 0.12 + 0.3 * fl), border: `2px solid ${rgba(C.amber, 0.6 + 0.4 * fl)}`, transform: `scale(${(0.6 + 0.4 * q) * (1 + 0.06 * fl)})`, opacity: Math.min(1, q * 1.5), boxShadow: fl ? `0 0 ${22 * fl}px ${rgba(C.amber, 0.6)}` : undefined}}>
              <span style={{...txt(22, 700, C.amber, true), whiteSpace: 'pre'}}>{c.t}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- answer tile, plain words, marks
export const Check: React.FC<{size?: number; c?: string}> = ({size = 30, c = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 30 30" style={{flex: 'none'}}><path d="M5 16 L12 23 L25 7" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; c?: string}> = ({size = 30, c = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 30 30" style={{flex: 'none'}}><path d="M7 7 L23 23 M23 7 L7 23" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" /></svg>
);
/** The green answer tile (recurring element 5). */
export const Ans: React.FC<{x: number; y: number; at: K; s?: number; children?: React.ReactNode; out?: K}> = ({x, y, at, s = 36, children, out}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 13, stiffness: 150});
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.6) * o, transform: `scale(${0.8 + 0.2 * p})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 14, padding: '10px 22px 10px 16px', borderRadius: 14, background: rgba(C.green, 0.13), border: `2.5px solid ${C.green}`, boxShadow: `0 0 26px ${rgba(C.green, 0.25)}`, whiteSpace: 'nowrap'}}>
      <Check size={s * 0.85} />
      <span style={{fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.text, whiteSpace: 'pre'}}>{children}</span>
    </div>
  );
};
/** The plain-words line, rising along the bottom on its cue and staying (recurring element 5). */
export const Plain: React.FC<{at?: K; children?: React.ReactNode}> = ({at = 't', children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 18, stiffness: 120});
  return (
    <div style={{position: 'absolute', left: 100, top: 918, width: 1720, height: 84, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 50}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: rgba(C.green, 0.08), border: `2px solid ${rgba(C.green, 0.45)}`}} />
      <div style={{position: 'absolute', left: 28, top: 0, height: 84, display: 'flex', alignItems: 'center', gap: 22, whiteSpace: 'nowrap'}}>
        <span style={{...txt(24, 800, C.green), letterSpacing: 2.5, textTransform: 'uppercase'}}>In plain words</span>
        <span style={{...txt(36, 600, C.text)}}>{children}</span>
      </div>
    </div>
  );
};
/** A small verdict: red ✗ (or green ✓) with a short note, popping in on a key. */
export const Verdict: React.FC<{x: number; y: number; at: K; bad?: boolean; s?: number; out?: K; children?: React.ReactNode}> = ({x, y, at, bad = true, s = 28, out, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 12, stiffness: 160});
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const c = bad ? C.red : C.green;
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 10, opacity: Math.min(1, p * 1.6) * o, transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>
      {bad ? <Cross size={s * 1.2} /> : <Check size={s * 1.2} />}
      {children ? <span style={{...txt(s, 700, c)}}>{children}</span> : null}
    </div>
  );
};
/** Small grey note text placed absolutely. */
export const Note: React.FC<{x: number; y: number; at?: K; out?: K; c?: string; s?: number; w?: number; it?: boolean; children?: React.ReactNode; center?: boolean}> = ({x, y, at = 0, out, c = C.dim, s = 26, w, it, children, center}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const o = S.lin(at, 10) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - S.ease(at, 12)) * 12}px)`, ...txt(s, 600, c), fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>;
};
/** A red spark: a small starburst of strokes. */
export const Spark: React.FC<{x: number; y: number; p: number; c?: string; r?: number}> = ({x, y, p, c = C.red, r = 18}) => {
  if (p <= 0 || p >= 1) return null;
  const k = Math.sin(Math.PI * p);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const r0 = r * 0.3 + r * 0.4 * p, r1 = r0 + r * 0.7 * k;
        return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={3.5} strokeLinecap="round" opacity={k} />;
      })}
    </svg>
  );
};

/** A countdown ring that runs between two frames (the S0-1 demo; real pauses use kit's Ring). */
export const DemoRing: React.FC<{x: number; y: number; f0: number; f1: number; r?: number; label?: string}> = ({x, y, f0, f1, r = 70, label = 'demo'}) => {
  const S = useS();
  if (S.f < f0 - 10 || S.f > f1 + 10) return null;
  const p = interpolate(S.f, [f0, f1], [0, 1], CL);
  const appear = interpolate(S.f, [f0 - 10, f0], [0, 1], CL) * interpolate(S.f, [f1, f1 + 10], [1, 0], CL);
  const circ = 2 * Math.PI * r;
  const n = Math.max(1, Math.ceil(4 * (1 - p)));
  return (
    <div style={{position: 'absolute', left: x - r - 20, top: y - r - 20, width: 2 * r + 40, height: 2 * r + 40, opacity: appear, transform: `scale(${0.8 + 0.2 * appear})`}}>
      <svg width={2 * r + 40} height={2 * r + 40}>
        <circle cx={r + 20} cy={r + 20} r={r} fill={rgba(C.amber, 0.08)} stroke={C.line} strokeWidth={10} />
        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke={C.amber} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${circ} ${circ}`} strokeDashoffset={circ * p} transform={`rotate(-90 ${r + 20} ${r + 20})`} />
        <text x={r + 20} y={r + 20 + 22} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={64}>{n}</text>
      </svg>
      <div style={{position: 'absolute', left: -60, right: -60, top: 2 * r + 44, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.amber}}>{label}</div>
    </div>
  );
};

/** A generic placed div that springs in on a key (plain, no card), with optional fade-out. */
export const Pop: React.FC<{x: number; y: number; at?: K; out?: K; d?: number; from?: 'up' | 'down' | 'left' | 'right' | 'pop' | 'fade'; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, at = 0, out, d = 0, from = 'up', w, h, style, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const s = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  if (o <= 0) return null;
  const off = (1 - s) * 40;
  const tr = from === 'up' ? `translateY(${off}px)` : from === 'down' ? `translateY(${-off}px)` : from === 'left' ? `translateX(${-off}px)` : from === 'right' ? `translateX(${off}px)` : from === 'pop' ? `scale(${0.6 + 0.4 * s})` : undefined;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, s * 1.6) * o, transform: tr, ...style}}>{children}</div>;
};

/** A line of working: a mono step with a grey justification to its right, appearing on a key. */
export const Step: React.FC<{x: number; y: number; at: K; t: string; why?: string; s?: number; c?: string; o?: number; wx?: number}> = ({x, y, at, t, why, s = 34, c = C.text, o = 1, wx}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 12);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p * o, transform: `translateX(${(1 - p) * 30}px)`, display: 'flex', alignItems: 'baseline', gap: 26, whiteSpace: 'pre'}}>
      <span style={{fontFamily: MONO, fontSize: s, color: c, width: wx, display: "inline-block"}}>{paint(t, c)}</span>
      {why ? <span style={{...txt(26, 500, C.dim)}}>{why}</span> : null}
    </div>
  );
};

/** A mono string with λ-binders painted blue (no wires), as inline spans. */
export const paint = (t: string, ink: string = C.text): React.ReactNode => {
  const ch = chars(t);
  const info = scan(t);
  return ch.map((c, i) => {
    const r = info[i];
    const blue = r.role === 'lam' || r.role === 'bind' || (c === '.' && i > 0 && info[i - 1].role === 'bind');
    return <span key={i} style={{color: blue ? C.blue : ink}}>{c}</span>;
  });
};
