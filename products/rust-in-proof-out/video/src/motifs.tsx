// Rust In, Proof Out: this video's recurring elements and its translation-bureau props.
//   LangCard   the Rust card / Lean card (folded corner, language tag, gutter bar) round the kit's CodePanel
//   tok        where a character column of a CodePanel line sits, for overlays (JetBrains Mono: 0.6 em a char)
//   Route      the route strip: six numbered stations (compact at the bottom, or big)
//   Square     the input square for add_overflow (axes, diagonal, the gold triangle "the sum fits")
//   Term       a terminal sketch, lines typing on keys
//   Paper      a bureau prop (order form, slip, dictionary card, certificate): paper outline over a card
//   Seal       the green certified seal
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {P, monoStack} from './palette';
import {CodePanel, CHL} from './lean';
import {Illus} from './fx';

type K = string | number;
export const MAG = '#f07ad8';   // LLBC, the pivot language (S1–S3 only)
export const PAPER = '#d8ccb4'; // bureau props
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const fmtN = (n: number) => Math.round(n).toLocaleString('en-US');

/** Offsets inside a CodePanel (no title) for line `line` (0-based), column `col`, font size s. */
export const tok = (s: number, line: number, col: number, len = 1) => ({
  x: 2 + 6 + 0.9 * s + col * 0.6 * s, y: 2 + 0.45 * s + line * 1.4 * s, w: len * 0.6 * s, h: 1.4 * s,
});
/** Column of the nth occurrence of t in a line. */
export const colOf = (ln: string, t: string, nth = 0) => {
  let i = -1;
  for (let k = 0; k <= nth; k++) i = ln.indexOf(t, i + 1);
  return i;
};
export const codeH = (s: number, n: number) => 4 + 0.9 * s + n * 1.4 * s;

/** The Rust card / Lean card: the kit's CodePanel with a folded top-right corner, a language tag and a gutter bar. */
export const LangCard: React.FC<{x: number; y: number; w: number; lang: 'rust' | 'lean'; code: string; s?: number; file?: string; hl?: CHL[];
  show?: (i: number) => number; o?: number; children?: React.ReactNode; style?: React.CSSProperties; tag?: boolean}> =
  ({x, y, w, lang, code, s = 30, file, hl, show, o = 1, children, style, tag = true}) => {
    const col = lang === 'rust' ? P.rust : C.violet;
    const n = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n').length;
    const h = codeH(s, n);
    const F = 30;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
        <div style={{position: 'absolute', left: -12, top: 10, bottom: 10, width: 4, borderRadius: 2, background: col}} />
        <CodePanel x={0} y={0} w={w} h={h} s={s} code={code} lang={lang} hl={hl} show={show} color={col}
          style={{clipPath: `polygon(0 0, ${w - F}px 0, ${w}px ${F}px, ${w}px 100%, 0 100%)`, borderRadius: 14}} />
        <svg width={F + 2} height={F + 2} style={{position: 'absolute', left: w - F - 1, top: -1, overflow: 'visible'}}>
          <path d={`M1,1 L1,${F + 1} L${F + 1},${F + 1} Z`} fill={C.panel2} stroke={rgba(col, 0.6)} strokeWidth={2} strokeLinejoin="round" />
        </svg>
        {tag ? <div style={{position: 'absolute', left: 18, top: -17, display: 'flex', gap: 10, alignItems: 'center'}}>
          <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, color: col, background: P.panel, border: `2px solid ${rgba(col, 0.7)}`, borderRadius: 8, padding: '1px 10px', letterSpacing: 1}}>{lang === 'rust' ? 'Rust' : 'Lean'}</span>
          {file ? <span style={{fontFamily: MONO, fontSize: 20, fontWeight: 600, color: C.dim, background: P.panel, borderRadius: 8, padding: '1px 8px'}}>{file}</span> : null}
        </div> : null}
        {children}
      </div>
    );
  };

/** A small card with a language tag and sketch bars instead of code (for diagrams where code would be too small). */
export const MiniCard: React.FC<{x: number; y: number; w: number; h: number; lang: 'rust' | 'lean' | 'llbc'; name?: string; bars?: number[]; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, lang, name, bars = [0.8, 0.55, 0.7, 0.4], o = 1, style, children}) => {
    const col = lang === 'rust' ? P.rust : lang === 'lean' ? C.violet : MAG;
    const F = 22;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
        <div style={{position: 'absolute', inset: 0, background: P.panel, border: `2px solid ${rgba(col, 0.6)}`, borderRadius: 12, clipPath: `polygon(0 0, ${w - F}px 0, ${w}px ${F}px, ${w}px 100%, 0 100%)`}} />
        <svg width={F + 2} height={F + 2} style={{position: 'absolute', left: w - F - 1, top: -1, overflow: 'visible'}}>
          <path d={`M1,1 L1,${F + 1} L${F + 1},${F + 1} Z`} fill={C.panel2} stroke={rgba(col, 0.6)} strokeWidth={2} />
        </svg>
        <div style={{position: 'absolute', left: -10, top: 10, bottom: 10, width: 4, borderRadius: 2, background: col}} />
        {name ? <div style={{position: 'absolute', left: 16, top: 12, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: col}}>{name}</div> : null}
        {bars.map((b, i) => <div key={i} style={{position: 'absolute', left: 18, top: (name ? 56 : 22) + i * 26, width: (w - 50) * b, height: 10, borderRadius: 5, background: rgba(col === MAG ? MAG : C.slate, 0.35)}} />)}
        {children}
      </div>
    );
  };

// ---------------------------------------------------------------- route strip
export const STATIONS = [
  {t: 'Rust → LLBC', c: 'charon'}, {t: 'LLBC → Lean', c: 'aeneas'}, {t: 'a Lean project', c: 'lakefile.lean'},
  {t: 'a spec', c: '@[step]'}, {t: 'a proof', c: 'step'}, {t: 'a full build', c: 'lake build'},
];
export const routeX = (i: number, big?: boolean) => big ? 230 + i * 292 : 120 + i * 290;
export const ROUTE_Y = 978;
/** The route strip. fill: keys on which each station's label appears (default: shown). lit: stations lit (stay lit).
    cur: one station lit as "current" from its key. once: the build-once mark. marker: S0-2's gold marker. */
export const Route: React.FC<{y?: number; big?: boolean; draw?: K; fill?: (K | undefined)[]; lit?: {i: number; at: K}[]; once?: K; onceAt?: number; marker?: K; o?: number; dy?: number; done?: boolean[]}> =
  ({y = ROUTE_Y, big, draw, fill, lit = [], once, marker, o = 1, dy = 0}) => {
    const S = useS();
    const dp = draw === undefined ? 1 : S.ease(draw, 24);
    if (dp <= 0) return null;
    const r = big ? 30 : 16;
    const x0 = routeX(0, big), x5 = routeX(5, big);
    const oP = once === undefined ? 0 : S.sp(once, 0, {damping: 12});
    return (
      <div style={{position: 'absolute', left: 0, top: dy, width: 1920, height: 1080, opacity: o, pointerEvents: 'none'}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={x0} y1={y} x2={x0 + (x5 - x0) * dp} y2={y} stroke={C.line} strokeWidth={big ? 5 : 3} strokeLinecap="round" />
        </svg>
        {STATIONS.map((st, i) => {
          const x = routeX(i, big);
          const appear = interpolate(dp, [i / 6, i / 6 + 0.12], [0, 1], CL);
          const fk = fill ? fill[i] : undefined;
          const lab = fill ? (fk !== undefined && S.on(fk) ? S.lin(fk, 10) : 0) : 1;
          const L = lit.find(l => l.i === i);
          const lp = L && S.on(L.at) ? S.lin(L.at, 10) : 0;
          const pulse = L && S.on(L.at) ? Math.max(0, 1 - (S.f - S.at(L.at)) / 24) : 0;
          const col = interpolate(lp, [0, 1], [0, 1]);
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: 99, boxSizing: 'border-box',
                border: `${big ? 4 : 3}px solid ${lp > 0 ? C.blue : lab > 0 ? rgba(C.slate, 0.7) : C.line}`, background: lp > 0 ? rgba(C.blue, 0.25 + 0.6 * col) : P.panel,
                opacity: appear, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: big ? 30 : 20,
                color: lp > 0.5 ? C.bg : C.dim, boxShadow: pulse > 0 ? `0 0 0 ${10 * (1 - pulse) + 2}px ${rgba(C.blue, 0.5 * pulse)}` : undefined}}>{lab > 0 || lp > 0 ? i + 1 : ''}</div>
              {big ? (
                <div style={{position: 'absolute', left: x - 140, top: y + r + 12, width: 280, textAlign: 'center', opacity: lab}}>
                  <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: lp > 0 ? C.text : C.slate, transform: `translateY(${(1 - lab) * 10}px)`}}>{st.t}</div>
                  <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 600, color: st.c === '@[step]' ? C.green : C.blue, marginTop: 4}}>{st.c}</div>
                </div>
              ) : (
                <div style={{position: 'absolute', left: x + r + 10, top: y - 30, opacity: lab * (0.55 + 0.45 * lp), whiteSpace: 'nowrap'}}>
                  <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, lineHeight: '30px', color: lp > 0 ? C.text : C.slate}}>{st.t}</div>
                  <div style={{fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 600, lineHeight: '28px', color: st.c === '@[step]' ? C.green : C.blue}}>{st.c}</div>
                </div>
              )}
            </React.Fragment>
          );
        })}
        {once !== undefined && S.on(once) ? (() => {
          const xm = routeX(3, big) - 34;
          return (
            <div style={{position: 'absolute', left: xm - 62, top: y - 88 - (1 - oP) * 40, opacity: Math.min(1, oP * 1.5), width: 124, textAlign: 'center'}}>
              <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.blue, background: P.panel, border: `2px solid ${C.blue}`, borderRadius: 8, padding: '2px 8px', whiteSpace: 'nowrap'}}>build once</div>
              <div style={{width: 3, height: 32, background: C.blue, margin: '0 auto'}} />
            </div>
          );
        })() : null}
        {marker !== undefined && S.on(marker) ? (() => {
          const mp = S.sp(marker, 0, {damping: 13});
          const xm = routeX(0, big) - (big ? 120 : 60);
          return (
            <>
              <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, mp * 1.5)}}>
                <polygon points={`${xm},${y - 22 - (1 - mp) * 40} ${xm + 18},${y - (1 - mp) * 40} ${xm},${y + 22 - (1 - mp) * 40} ${xm - 18},${y - (1 - mp) * 40}`} fill={C.gold} />
              </svg>
              <div style={{position: 'absolute', left: xm - 30, top: y - (big ? 135 : 100), opacity: Math.min(1, mp * 1.5), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>first: what Aeneas does</div>
            </>
          );
        })() : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the input square
/** The input square: a along the bottom, b up the side, each 0..U32.max; the diagonal a.val + b.val = U32.max.
    axes/diag draw 0..1; tri: faint gold fill of the triangle under the diagonal; solid: the sweep (0..1) that fills
    the triangle solid gold and the rest slate. Children are drawn in the square's own coordinates (0..s, y down). */
export const Square: React.FC<{x: number; y: number; s: number; id: string; axes?: number; diag?: number; tri?: number; solid?: number;
  diagColor?: string; diagW?: number; labels?: number; fs?: number; children?: React.ReactNode; o?: number}> =
  ({x, y, s, id, axes = 1, diag = 1, tri = 0, solid = 0, diagColor = C.gold, diagW = 4, labels = 1, fs = 26, children, o = 1}) => {
    const R = s * 1.45 * solid;
    return (
      <g transform={`translate(${x},${y})`} opacity={o}>
        <defs><clipPath id={`sw-${id}`}><circle cx={0} cy={s} r={R} /></clipPath></defs>
        <rect x={0} y={0} width={s} height={s} fill={rgba(C.panel, 0.6)} stroke={rgba(C.line, 0.8 * axes)} strokeWidth={2} />
        {tri > 0 ? <polygon points={`0,0 0,${s} ${s},${s}`} fill={rgba(C.gold, 0.16 * tri)} /> : null}
        {solid > 0 ? (
          <g clipPath={`url(#sw-${id})`}>
            <polygon points={`0,0 0,${s} ${s},${s}`} fill={rgba(C.gold, 0.85)} />
            <polygon points={`0,0 ${s},0 ${s},${s}`} fill={rgba(C.slate, 0.22)} />
          </g>
        ) : null}
        {/* axes */}
        <line x1={0} y1={s} x2={s * axes} y2={s} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
        <line x1={0} y1={s} x2={0} y2={s - s * axes} stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
        {diag > 0 ? <line x1={s} y1={s} x2={s - s * diag} y2={s - s * diag} stroke={diagColor} strokeWidth={diagW} strokeLinecap="round" /> : null}
        {labels > 0 ? (
          <g opacity={labels * axes} fontFamily={MONO} fontSize={fs} fontWeight={600}>
            <text x={0} y={s + fs + 8} fill={C.dim} textAnchor="middle">0</text>
            <text x={s} y={s + fs + 8} fill={C.dim} textAnchor="end">U32.max</text>
            <text x={s / 2} y={s + fs + 10} fill={C.text} textAnchor="middle" fontWeight={700}>a</text>
            <text x={-14} y={6 + fs * 0.35} fill={C.dim} textAnchor="end">U32.max</text>
            <text x={-14} y={s / 2 + fs * 0.35} fill={C.text} textAnchor="end" fontWeight={700}>b</text>
          </g>
        ) : null}
        {children}
      </g>
    );
  };

// ---------------------------------------------------------------- terminal sketch
export type TLine = {p?: string; t: string; at: K; d?: number; dur?: number; c?: string; instant?: boolean};
/** A terminal sketch. Each line types on its key (dur frames for the whole line). */
export const Term: React.FC<{x: number; y: number; w: number; h?: number; s?: number; lines: TLine[]; o?: number; label?: boolean; children?: React.ReactNode}> =
  ({x, y, w, h, s = 28, lines, o = 1, label = true, children}) => {
    const S = useS();
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: '#070b18', border: `2px solid ${rgba(C.blue, 0.4)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
        <div style={{height: 34, display: 'flex', alignItems: 'center', gap: 9, padding: '0 16px', borderBottom: `1px solid ${rgba(C.line, 0.8)}`, background: rgba(C.panel2, 0.9)}}>
          {[C.red, C.gold, C.green].map((c, i) => <span key={i} style={{width: 13, height: 13, borderRadius: 99, background: rgba(c, 0.7)}} />)}
          <span style={{marginLeft: 10, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>terminal</span>
        </div>
        <div style={{padding: `${s * 0.5}px ${s * 0.8}px`, position: 'relative'}}>
          {lines.map((ln, i) => {
            if (!S.on(ln.at, ln.d ?? 0)) return <div key={i} style={{height: s * 1.45}} />;
            const n = ln.instant ? ln.t.length : Math.ceil(ln.t.length * S.lin(ln.at, ln.dur ?? Math.max(8, ln.t.length * 0.9), ln.d ?? 0));
            const typing = n < ln.t.length;
            return (
              <div key={i} style={{fontFamily: monoStack(MONO), fontSize: s, lineHeight: `${s * 1.45}px`, whiteSpace: 'pre', color: ln.c ?? C.text}}>
                {ln.p ? <span style={{color: C.green, fontWeight: 700}}>{ln.p} </span> : null}
                <span style={{fontWeight: 600}}>{ln.t.slice(0, n)}</span>
                {typing ? <span style={{display: 'inline-block', width: s * 0.55, height: s * 1.05, verticalAlign: 'middle', background: C.text, opacity: 0.8}} /> : null}
              </div>
            );
          })}
          {children}
        </div>
        {label ? <div style={{position: 'absolute', right: 12, top: 4}}><Illus x={-130} y={0} t="sketch" /></div> : null}
      </div>
    );
  };
/** x offset of column col in a Term line (after the panel's left padding), and y of line i (from the panel top). */
export const termX = (s: number, col: number) => 2 + s * 0.8 + col * 0.6 * s;
export const termY = (s: number, i: number) => 2 + 34 + s * 0.5 + i * s * 1.45;

// ---------------------------------------------------------------- bureau props
export const Paper: React.FC<{x: number; y: number; w: number; h?: number; o?: number; dashed?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, o = 1, dashed, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', background: C.panel, border: `2px ${dashed ? 'dashed' : 'solid'} ${rgba(PAPER, 0.45)}`, borderRadius: 14, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', color: C.text, fontFamily: FONT, ...style}}>{children}</div>
  );

/** The green certified seal, pressed on with p (0..1). */
export const Seal: React.FC<{x: number; y: number; r?: number; p?: number; dim?: number; style?: React.CSSProperties}> = ({x, y, r = 40, p = 1, dim = 0, style}) => {
  if (p <= 0) return null;
  const n = 20, pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * 0.88 : r;
    pts.push(`${r + 4 + Math.cos(a) * rr},${r + 4 + Math.sin(a) * rr}`);
  }
  const sc = 1 + 0.6 * (1 - p);
  const col = dim > 0 ? `rgba(95,224,138,${1 - 0.6 * dim})` : C.green;
  return (
    <svg width={2 * r + 8} height={2 * r + 8} style={{position: 'absolute', left: x - r - 4, top: y - r - 4, overflow: 'visible', opacity: Math.min(1, p * 1.4), transform: `scale(${sc}) rotate(${-12 * (1 - p)}deg)`, ...style}}>
      <polygon points={pts.join(' ')} fill={rgba(C.green, 0.22)} stroke={col} strokeWidth={3} />
      <circle cx={r + 4} cy={r + 4} r={r * 0.66} fill="none" stroke={col} strokeWidth={2.5} />
      <path d={`M${r + 4 - r * 0.32},${r + 4} l${r * 0.22},${r * 0.24} l${r * 0.42},${-r * 0.46}`} fill="none" stroke={col} strokeWidth={r * 0.13} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** A highlight box over a token of a code panel (coordinates already absolute). */
export const TokBox: React.FC<{x: number; y: number; w: number; h: number; c?: string; p?: number; fill?: number; dash?: boolean; pad?: number; r?: number}> = ({x, y, w, h, c = C.gold, p = 1, fill = 0.16, dash, pad = 4, r = 8}) => {
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: x - pad, top: y, width: w + 2 * pad, height: h, boxSizing: 'border-box', borderRadius: r, border: `2.5px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.95 * p)}`, background: rgba(c, fill * p), pointerEvents: 'none'}} />;
};

/** Plain label that fades/slides in on a key. */
export const Lab: React.FC<{x: number; y: number; at: K; d?: number; s?: number; c?: string; w?: number; mono?: boolean; out?: K; center?: boolean; italic?: boolean; weight?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, at, d = 0, s = 28, c = C.text, w, mono, out, center, italic, weight = 600, children, style}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.ease(at, 12, d);
    const o = out === undefined ? 1 : 1 - S.lin(out, 10);
    return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p * o, transform: `translateY(${(1 - p) * 12}px)`, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: weight, color: c, fontStyle: italic ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>;
  };

/** A point along a quadratic curve. */
export const qpt = (a: [number, number], c: [number, number], b: [number, number], t: number): [number, number] => [
  (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
];
