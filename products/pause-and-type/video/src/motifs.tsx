// This video's recurring elements: the problem frame (tag, question card, strip, answer box, banner), the legend,
// type badges (atomic shapes, arrows, unknowns, the red snap), flag derivations with poles, rule cards, mono terms
// on a fixed character grid (so any letter can be lit or pointed at), towns and roads for the map pictures.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL, interpolate, Svg} from './kit';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mixc = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** Opacity for something that fades in on one key and (optionally) out on another. */
export const useFade = () => {
  const S = useS();
  return (a: K, b?: K, dur = 12) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined || !S.on(b) ? 1 : 1 - S.lin(b, dur));
};
/** 1 while a key range is active (ramped), else 0. */
export const useGlow = () => {
  const S = useS();
  return (a: K, b?: K, dur = 8) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined || !S.on(b) ? 1 : 1 - S.lin(b, dur));
};

/** Inline mono span. */
export const mo = (t: React.ReactNode, c: string = C.text, w = 600) => <span style={{fontFamily: MONO, color: c, fontWeight: w, fontSize: '0.92em'}}>{t}</span>;

// ---------------------------------------------------------------- placed block
/** An absolutely placed block with fade/slide in on a key and optional fade out. */
export const At: React.FC<{x: number; y: number; at?: K; out?: K; d?: number; dy?: number; dx?: number; o?: number; w?: number; h?: number; dur?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, out, d = 0, dy = 18, dx = 0, o = 1, w, h, dur = 12, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.ease(at, dur, d);
    const q = out === undefined || !S.on(out) ? 1 : 1 - S.lin(out, 10);
    if (q <= 0) return null;
    return <div style={{position: 'absolute', left: x + (1 - p) * dx, top: y + (1 - p) * dy, width: w, height: h, opacity: p * q * o, ...style}}>{children}</div>;
  };

// ---------------------------------------------------------------- mono terms on a fixed grid
export const CW = 0.6; // JetBrains Mono advance, in ems
/** A mono string laid out one character per fixed cell, so column i sits at x + i * s * CW.
    paint(i, ch) may return a colour or a style for that character. */
export const Term: React.FC<{t: string; s?: number; c?: string; w?: number; paint?: (i: number, ch: string) => string | React.CSSProperties | undefined; style?: React.CSSProperties}> =
  ({t, s = 30, c = C.text, w = 600, paint, style}) => {
    const cw = s * CW;
    const chars = Array.from(t);
    return (
      <div style={{position: 'relative', height: s * 1.3, width: chars.length * cw, whiteSpace: 'nowrap', ...style}}>
        {chars.map((ch, i) => {
          const p = paint ? paint(i, ch) : undefined;
          const st = typeof p === 'string' ? {color: p} : p || {};
          const wide = ch === '→' || ch === '↦';
          return <span key={i} style={{position: 'absolute', left: i * cw, top: 0, width: cw, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: w, lineHeight: `${s * 1.3}px`, color: c, transform: wide ? 'scaleX(0.68)' : undefined, ...st}}>{ch}</span>;
        })}
      </div>
    );
  };
/** Width in px of a string in Term at size s. */
export const tw = (t: string, s: number) => Array.from(t).length * s * CW;
/** Column of the n-th occurrence (0-based) of sub in t, counted in code points. */
export const col = (t: string, sub: string, n = 0) => {
  let idx = -1;
  for (let k = 0; k <= n; k++) idx = t.indexOf(sub, idx + 1);
  return Array.from(t.slice(0, idx)).length;
};

// ---------------------------------------------------------------- verdict marks
export const Mark: React.FC<{ok?: boolean; s?: number; p?: number; style?: React.CSSProperties}> = ({ok = true, s = 34, p = 1, style}) => {
  const c = ok ? C.green : C.red;
  const L = 60;
  return (
    <svg width={s} height={s} viewBox="0 0 40 40" style={{display: 'inline-block', verticalAlign: 'middle', overflow: 'visible', ...style}}>
      {ok
        ? <path d="M7 21 L16 30 L33 10" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
        : <path d="M9 9 L31 31 M31 9 L9 31" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />}
    </svg>
  );
};
/** A verdict mark with a word beside it, popping in on a key. */
export const Verdict: React.FC<{x: number; y: number; at: K; ok?: boolean; t?: string; s?: number}> = ({x, y, at, ok = true, t, s = 28}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 12);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 10, opacity: Math.min(1, p * 2)}}>
      <Mark ok={ok} s={s * 1.25} p={p} />
      {t ? <span style={txt(s, 700, ok ? C.green : C.red)}>{t}</span> : null}
    </div>
  );
};

// ---------------------------------------------------------------- problem frame
/** Problem tag, top left under the chapter pill. */
export const PTag: React.FC<{k: number; title: string}> = ({k, title}) => (
  <At x={100} y={124} dy={0} dx={-24}>
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <span style={{...txt(26, 800, C.bg), background: C.slate, borderRadius: 10, padding: '4px 14px'}}>Problem {k} of 9</span>
      <span style={txt(36, 800, C.text)}>{title}</span>
    </div>
  </At>
);
/** The slate question card (pause beats). */
export const QCard: React.FC<{x?: number; y?: number; w?: number; h: number; at?: K; children?: React.ReactNode}> = ({x = 100, y = 200, w = 1440, h, at = 0, children}) => (
  <At x={x} y={y} w={w} h={h} at={at} d={4} dy={40} dur={16}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.slate, 0.55)}`, borderTop: `6px solid ${C.slate}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}} />
    <div style={{position: 'absolute', inset: 0}}>{children}</div>
  </At>
);
/** The question, shrunk to a strip along the top of a work slide. */
export const QStrip: React.FC<{children: React.ReactNode}> = ({children}) => (
  <At x={100} y={190} w={1720} h={56} dy={-14} dur={14}>
    <div style={{height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', borderRadius: 14, background: rgba(C.slate, 0.1), border: `2px solid ${rgba(C.slate, 0.45)}`, ...txt(24, 600, C.slate), overflow: 'hidden'}}>
      {children}
    </div>
  </At>
);
/** The green answer box. */
export const Ans: React.FC<{x: number; y: number; at: K; w?: number; s?: number; out?: K; children: React.ReactNode}> = ({x, y, at, w, s = 28, out, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 14, stiffness: 160});
  const q = out === undefined || !S.on(out) ? 1 : 1 - S.lin(out, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.5) * q, transform: `scale(${0.9 + 0.1 * p})`, transformOrigin: 'left center'}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '10px 20px', borderRadius: 14, background: rgba(C.green, 0.1), border: `3px solid ${C.green}`, ...txt(s, 600, C.text, true)}}>
        {children}
      </div>
    </div>
  );
};
/** The takeaway banner along the bottom, left of the legend, from the cue `t` to the end. */
export const Banner: React.FC<{at?: K; w?: number; children: React.ReactNode}> = ({at = 't', w = 1420, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 16);
  return (
    <div style={{position: 'absolute', left: 100, top: 912, width: w, height: 90, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
      <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, background: C.panel2, border: `2px solid ${rgba(C.green, 0.45)}`, borderLeft: `10px solid ${C.green}`, padding: '8px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={txt(24, 700, C.green)}>In plain words</div>
        <div style={{...txt(28, 600, C.text), whiteSpace: 'normal'}}>{children}</div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the legend
export type LRow = 'types' | 'judgement' | 'var' | 'appl' | 'abst' | 'flags' | 'legal' | 'induction';
const LROWS: {k: LRow; t: string; c: string; mono?: boolean}[] = [
  {k: 'types', t: 'α → β', c: C.lilac, mono: true},
  {k: 'judgement', t: 'Γ ⊢ M : σ', c: C.slate, mono: true},
  {k: 'var', t: '(var)', c: C.grey, mono: true},
  {k: 'appl', t: '(appl)', c: C.amber, mono: true},
  {k: 'abst', t: '(abst)', c: C.blue, mono: true},
  {k: 'flags', t: 'flags', c: C.slate},
  {k: 'legal', t: 'legal · inhabitant', c: C.green},
  {k: 'induction', t: 'induction', c: C.green},
];
export const LEG = {x: 1552, y: 664, w: 270, rh: 34};
/** The toolkit as a map legend, bottom right. glow: rows lit in their colour between two keys. */
export const Legend: React.FC<{glow?: [LRow, K, K?][]; at?: K; o?: number; x?: number; y?: number; scale?: number}> = ({glow = [], at = 0, o = 1, x = LEG.x, y = LEG.y, scale = 1}) => {
  const S = useS();
  const g = useGlow();
  if (!S.on(at)) return null;
  const p = S.ease(at, 14);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: LEG.w, opacity: p * o, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
      <div style={{borderRadius: 16, background: rgba(C.panel, 0.92), border: `2px solid ${C.line}`, padding: '8px 12px 10px'}}>
        <div style={{...txt(24, 800, C.dim), letterSpacing: 1, marginBottom: 2}}>Legend</div>
        {LROWS.map(r => {
          const l = Math.max(0, ...glow.filter(q => q[0] === r.k).map(q => g(q[1], q[2])));
          return (
            <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 10, height: LEG.rh, borderRadius: 8, padding: '0 8px', background: rgba(r.c, 0.28 * l), boxShadow: l > 0 ? `0 0 ${18 * l}px ${rgba(r.c, 0.5 * l)}` : undefined}}>
              <div style={{width: 12, height: 12, borderRadius: 6, background: r.c, flexShrink: 0}} />
              <span style={{...txt(r.mono ? 22 : 24, 700, l > 0.5 ? C.text : r.c, r.mono)}}>{r.t}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- type badges
/** Small shape for an atomic type: α circle, β triangle, γ square, δ diamond. */
export const Shape: React.FC<{a: string; s?: number; c?: string; fill?: boolean}> = ({a, s = 22, c = C.lilac, fill = true}) => {
  const f = fill ? rgba(c, 0.35) : 'none';
  const sh = a === 'α' ? <circle cx={12} cy={12} r={9} /> : a === 'β' ? <polygon points="12,3 21,20 3,20" /> : a === 'γ' ? <rect x={4} y={4} width={16} height={16} rx={2} /> : a === 'δ' ? <polygon points="12,2 22,12 12,22 2,12" /> : <circle cx={12} cy={12} r={4} />;
  return <svg width={s} height={s} viewBox="0 0 24 24" style={{display: 'inline-block', verticalAlign: 'middle'}}><g fill={f} stroke={c} strokeWidth={2.2}>{sh}</g></svg>;
};
/** A type badge: lilac pill with the type in mono. kind: 'u' grey unknown, 'x' red snapped, 'ok' green. */
export const Badge: React.FC<{t: string; s?: number; kind?: 'ty' | 'u' | 'x' | 'ok' | 'empty'; shape?: boolean; dash?: boolean; style?: React.CSSProperties}> = ({t, s = 26, kind = 'ty', shape, dash, style}) => {
  const c = kind === 'u' ? C.dim : kind === 'x' ? C.red : kind === 'ok' ? C.green : C.lilac;
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap: 6, padding: `${s * 0.12}px ${s * 0.45}px`, borderRadius: 10, background: kind === 'empty' ? 'transparent' : rgba(c, 0.14), border: `2.5px ${dash || kind === 'empty' ? 'dashed' : 'solid'} ${rgba(c, 0.85)}`, ...txt(s, 700, kind === 'u' ? C.grey : c, true), minWidth: kind === 'empty' ? s * 1.6 : undefined, minHeight: kind === 'empty' ? s * 1.2 : undefined, boxSizing: 'border-box', ...style}}>
      {shape && /^[αβγδ]$/.test(t) ? <Shape a={t} s={s * 0.8} c={c} /> : null}
      {t}
    </span>
  );
};
/** A badge placed absolutely, popping in on a key (optionally out on another). */
export const BadgeAt: React.FC<{x: number; y: number; at: K; out?: K; t: string; s?: number; kind?: 'ty' | 'u' | 'x' | 'ok' | 'empty'; shape?: boolean; center?: boolean; dash?: boolean}> = ({x, y, at, out, t, s, kind, shape, center, dash}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 13, stiffness: 170});
  const q = out === undefined || !S.on(out) ? 1 : 1 - S.lin(out, 8);
  if (q <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.6) * q, transform: `${center ? 'translateX(-50%) ' : ''}scale(${0.6 + 0.4 * p})`, transformOrigin: center ? '0 50%' : 'left center'}}>
      <Badge t={t} s={s} kind={kind} shape={shape} dash={dash} />
    </div>
  );
};

// ---------------------------------------------------------------- flag derivations
export type DRow = {
  k: 'f' | 'l'; d: number; t: string; at: K; c?: string; n?: string; j?: string; close?: K;
  dash?: K; hl?: [K, K?]; hc?: string; fade?: K; ji?: boolean; o?: number; ghost?: boolean; tc?: string; paint?: (i: number, ch: string) => string | React.CSSProperties | undefined; out?: K;
};
/** A derivation in flag format. Flags are boxes whose poles run down beside every row in their scope, growing as
    rows arrive; a pole ends (a short foot) on its flag's close key. Lines carry a number and a grey justification. */
export const Deriv: React.FC<{x: number; y: number; rows: DRow[]; lh?: number; s?: number; ind?: number; jx?: number; shift?: number[]}> = ({x, y, rows, lh = 50, s = 26, ind = 30, jx, shift}) => {
  const S = useS();
  const vis = (r: DRow) => S.on(r.at) && !(r.out !== undefined && S.on(r.out) && S.lin(r.out, 10) >= 1);
  const ap = (r: DRow) => (S.on(r.at) ? S.ease(r.at, 12) : 0) * (r.out !== undefined && S.on(r.out) ? 1 - S.lin(r.out, 10) : 1);
  // row tops, with optional closing-up offsets
  const tops = rows.map((_, i) => y + i * lh + (shift ? shift[i] || 0 : 0));
  const poleX = (d: number) => x + d * ind + 5;
  return (
    <>
      <Svg>
        {rows.map((r, i) => {
          if (r.k !== 'f' || !vis(r)) return null;
          let grow = 0, last = i, j0 = i + 1;
          // a stack of context flags at one depth shares one pole
          while (j0 < rows.length && rows[j0].k === 'f' && rows[j0].d === r.d) { grow += ap(rows[j0]) * (tops[j0] - tops[j0 - 1]); j0++; }
          for (let j = j0; j < rows.length && rows[j].d > r.d; j++) {
            grow += ap(rows[j]) * (tops[j] + lh - (j > i + 1 ? tops[j - 1] + lh : tops[i] + lh));
            if (S.on(rows[j].at)) last = j;
          }
          void last;
          const c = r.c || C.slate;
          const y0 = tops[i] + 6, yb = tops[i] + lh - 4 + grow;
          const cl = r.close !== undefined && S.on(r.close) ? S.ease(r.close, 10) : 0;
          const dash = r.dash !== undefined && S.on(r.dash) ? S.lin(r.dash, 10) : 0;
          return (
            <g key={i} opacity={ap(r) * (r.fade !== undefined && S.on(r.fade) ? 1 - 0.6 * S.lin(r.fade, 10) : 1)}>
              <line x1={poleX(r.d)} y1={y0} x2={poleX(r.d)} y2={yb} stroke={dash > 0.5 ? rgba(C.dim, 0.9) : c} strokeWidth={4} strokeLinecap="round" />
              {cl > 0 ? <line x1={poleX(r.d) - 2} y1={yb} x2={poleX(r.d) + 18 * cl} y2={yb} stroke={c} strokeWidth={4} strokeLinecap="round" /> : null}
            </g>
          );
        })}
      </Svg>
      {rows.map((r, i) => {
        if (!vis(r)) return null;
        const p = ap(r);
        const top = tops[i];
        const fade = r.fade !== undefined && S.on(r.fade) ? 1 - 0.6 * S.lin(r.fade, 10) : 1;
        const hl = r.hl && S.on(r.hl[0]) ? S.lin(r.hl[0], 8) * (r.hl[1] !== undefined && S.on(r.hl[1]) ? 1 - S.lin(r.hl[1], 8) : 1) : 0;
        const hc = r.hc || C.amber;
        if (r.k === 'f') {
          const c = r.c || C.slate;
          const dash = r.dash !== undefined && S.on(r.dash) ? S.lin(r.dash, 10) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: x + r.d * ind + 3, top: top + 4, height: lh - 10, opacity: p * fade * (r.o ?? 1), transform: `translateX(${(1 - p) * -16}px)`, display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{height: '100%', display: 'flex', alignItems: 'center', padding: '0 14px', borderRadius: '0 10px 10px 0', background: dash > 0.5 ? 'transparent' : rgba(c, 0.16 + 0.2 * hl), border: `2.5px ${dash > 0.5 ? 'dashed' : 'solid'} ${dash > 0.5 ? C.dim : rgba(c, 0.9)}`, boxShadow: hl ? `0 0 ${16 * hl}px ${rgba(hc, 0.6 * hl)}` : undefined}}>
                {r.n ? <span style={{...txt(Math.max(22, s * 0.85), 700, C.dim, true), marginRight: 12}}>{r.n}</span> : null}
                <Term t={r.t} s={s} c={dash > 0.5 ? C.dim : r.tc || C.text} paint={r.paint} />
              </div>
            </div>
          );
        }
        return (
          <div key={i} style={{position: 'absolute', left: x + r.d * ind + 22, top, height: lh, opacity: p * fade * (r.o ?? 1) * (r.ghost ? 0.45 : 1), transform: `translateX(${(1 - p) * -16}px)`, display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{position: 'absolute', left: -8, top: 3, height: lh - 6, right: -8, borderRadius: 10, background: rgba(hc, 0.16 * hl), border: hl > 0 ? `2px solid ${rgba(hc, 0.8 * hl)}` : undefined}} />
            {r.n ? <span style={{...txt(Math.max(22, s * 0.85), 700, C.dim, true), position: 'relative', minWidth: s * 1.9}}>{r.n}</span> : null}
            <Term t={r.t} s={s} c={r.tc || C.text} paint={r.paint} style={{position: 'relative'}} />
            {r.j && (jx === undefined || r.ji) ? <span style={{...txt(s >= 28 ? 24 : 22, 500, C.dim, true), position: 'relative', marginLeft: 14}}>{r.j}</span> : null}
            {r.j && jx !== undefined && !r.ji ? <span style={{...txt(s >= 28 ? 24 : 22, 500, C.dim, true), position: 'absolute', left: jx - (x + r.d * ind + 22), top: (lh - 28) / 2}}>{r.j}</span> : null}
          </div>
        );
      })}
    </>
  );
};

/** x of the first character of a line's term in Deriv (n: the line's number label, if any). */
export const lineX = (x: number, d: number, ind: number, s: number, n?: string) => x + d * ind + 22 + (n ? Math.max(s * 1.9, n.length * Math.max(22, s * 0.85) * CW) + 14 : 0);
/** x of the first character of a flag's term in Deriv. */
export const flagX = (x: number, d: number, ind: number, s: number, n?: string) => x + d * ind + 3 + 2.5 + 14 + (n ? n.length * Math.max(22, s * 0.85) * CW + 12 : 0);

// ---------------------------------------------------------------- rule card
/** A rule: premisses over a bar over a conclusion, with its name beside the bar. The bar draws on barAt. */
export const Rule: React.FC<{x: number; y: number; w: number; prem: React.ReactNode[]; concl: React.ReactNode; name?: string; c?: string; at?: K; barAt?: K; s?: number; gap?: number; premO?: number[]}> =
  ({x, y, w, prem, concl, name, c = C.amber, at = 0, barAt, s = 26, gap = 60, premO}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const p = S.ease(at, 12);
    const bar = barAt === undefined ? 1 : S.on(barAt) ? S.ease(barAt, 14) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p}}>
        <div style={{display: 'flex', justifyContent: 'center', gap, minHeight: s * 1.4}}>
          {prem.map((q, i) => <div key={i} style={{...txt(s, 600, C.text, true), opacity: premO ? premO[i] : 1}}>{q}</div>)}
        </div>
        <div style={{position: 'relative', height: 14}}>
          <div style={{position: 'absolute', left: 0, top: 5, height: 4, width: `${bar * 100}%`, background: c, borderRadius: 2}} />
          {name ? <span style={{...txt(24, 700, c, true), position: 'absolute', left: w + 14, top: -10, opacity: bar}}>{name}</span> : null}
        </div>
        <div style={{display: 'flex', justifyContent: 'center', ...txt(s, 600, C.text, true), marginTop: 6}}>{concl}</div>
      </div>
    );
  };

// ---------------------------------------------------------------- map pieces (SVG)
/** A point on the quadratic curve that Arrow draws (same control point). */
export const qp = (x1: number, y1: number, x2: number, y2: number, bend: number, t: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const cx = (x1 + x2) / 2 - ((y2 - y1) / L) * bend, cy = (y1 + y2) / 2 + ((x2 - x1) / L) * bend;
  return [(1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2, (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2];
};
/** A town for an atomic type (shape by letter), in SVG coordinates, with its letter inside. */
export const Town: React.FC<{x: number; y: number; a: string; r?: number; c?: string; o?: number; label?: boolean}> = ({x, y, a, r = 30, c = C.lilac, o = 1, label = true}) => {
  const f = rgba(c, 0.22);
  const sh = a === 'α' ? <circle cx={x} cy={y} r={r} /> : a === 'β' ? <polygon points={`${x},${y - r * 1.15} ${x + r * 1.1},${y + r * 0.75} ${x - r * 1.1},${y + r * 0.75}`} /> : a === 'γ' ? <rect x={x - r * 0.9} y={y - r * 0.9} width={r * 1.8} height={r * 1.8} rx={5} /> : a === 'δ' ? <polygon points={`${x},${y - r * 1.15} ${x + r * 1.15},${y} ${x},${y + r * 1.15} ${x - r * 1.15},${y}`} /> : <circle cx={x} cy={y} r={r} />;
  return (
    <g opacity={o}>
      <g fill={f} stroke={c} strokeWidth={4}>{sh}</g>
      {label ? <text x={x} y={y + (a === 'β' ? 14 : 10)} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={r * 0.95}>{a}</text> : null}
    </g>
  );
};
/** A small map pin at (x, y) (tip at the point). */
export const Pin: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; label?: string}> = ({x, y, c = C.amber, s = 1, o = 1, label}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,0 C-6,-14 -16,-20 -16,-32 A16,16 0 1 1 16,-32 C16,-20 6,-14 0,0 Z" fill={c} stroke={C.bg} strokeWidth={2} />
    <circle cx={0} cy={-32} r={6} fill={C.bg} />
    {label ? <text x={0} y={-58} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={26}>{label}</text> : null}
  </g>
);
/** A path that draws itself between two keys (dur frames), optionally dashed. */
export const Path: React.FC<{d: string; at: K; dur?: number; c?: string; w?: number; dash?: string; len?: number; o?: number; out?: K}> = ({d, at, dur = 18, c = C.lilac, w = 5, dash, len = 2000, o = 1, out}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, dur);
  const q = out === undefined || !S.on(out) ? 1 : 1 - S.lin(out, 10);
  if (dash) {
    const id = `m${String(at).replace(/[^a-z0-9]/gi, '_')}_${d.length}`;
    return (
      <g opacity={o * q}>
        <mask id={id} maskUnits="userSpaceOnUse" x={-200} y={-200} width={2400} height={1500}><path d={d} fill="none" stroke="#fff" strokeWidth={w + 4} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} /></mask>
        <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" mask={`url(#${id})`} />
      </g>
    );
  }
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} opacity={o * q} />;
};

/** A small countdown ring with its own clock (demos and logos, not a pause beat). */
export const MiniRing: React.FC<{x: number; y: number; r?: number; start?: K; per?: number; n?: number; c?: string; o?: number; num?: number}> = ({x, y, r = 34, start, per = 12, n = 4, c = C.amber, o = 1, num}) => {
  const S = useS();
  const f0 = start === undefined ? Infinity : S.at(start);
  const p = start === undefined ? 0 : interpolate(S.f, [f0, f0 + per * n], [0, 1], CL);
  const shown = num ?? (start === undefined || S.f < f0 ? n : Math.max(1, n - Math.floor((S.f - f0) / per)));
  const circ = 2 * Math.PI * r;
  return (
    <svg style={{position: 'absolute', left: x - r - 8, top: y - r - 8, opacity: o, overflow: 'visible'}} width={2 * r + 16} height={2 * r + 16}>
      <circle cx={r + 8} cy={r + 8} r={r} fill={rgba(c, 0.08)} stroke={C.line} strokeWidth={r * 0.16} />
      <circle cx={r + 8} cy={r + 8} r={r} fill="none" stroke={c} strokeWidth={r * 0.16} strokeLinecap="round" strokeDasharray={`${circ} ${circ}`} strokeDashoffset={circ * p} transform={`rotate(-90 ${r + 8} ${r + 8})`} />
      <text x={r + 8} y={r + 8 + r * 0.34} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={r}>{shown}</text>
    </svg>
  );
};

/** Small caption text placed absolutely, fading in on a key. */
export const Cap: React.FC<{x: number; y: number; at: K; out?: K; c?: string; s?: number; w?: number; mono?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, at, out, c = C.dim, s = 26, w = 600, mono, children, style}) => (
  <At x={x} y={y} at={at} out={out} dy={8}><div style={{...txt(s, w, c, mono), ...style}}>{children}</div></At>
);

export {Svg, mixc as mixColor};
