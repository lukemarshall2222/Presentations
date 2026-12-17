// The recurring pieces of The Fine Print: the fine-print file (full page, corner thumbnail, footnote
// form) with its nine gold tabs and the explained counter; the integer line; small text helpers.
// The contract card, the Z3 machine, the code card with its mode gutter and the countdown ring come
// from the shared kit (verus.tsx, kit.tsx).
import React from 'react';
import {interpolate} from 'remotion';
import {C, M, FONT, MONO, In, rgba, useS, CL} from './kit';
import {paintRust} from './verus';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ---------------------------------------------------------------- text helpers
/** Absolutely placed text with an explicit colour; springs in on `at` (if given) and fades on `out`. */
export const Lb: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; at?: K; d?: number; out?: K; dim?: K; width?: number; center?: boolean; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 28, c = C.text, w = 600, mono, at, d = 0, out, dim, width, center, from = 'fade', style, children}) => {
    const inner = <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: mono ? 'pre' : 'nowrap', textAlign: center ? 'center' : undefined, lineHeight: 1.25, ...style}}>{children}</div>;
    if (at === undefined && out === undefined && dim === undefined) return <div style={{position: 'absolute', left: x, top: y, width}}>{inner}</div>;
    return <In at={at ?? 0} d={d} out={out} dim={dim} x={x} y={y} w={width} from={from}>{inner}</In>;
  };
/** Painted Rust, inline. */
export const Rs: React.FC<{t: string; s?: number; c?: string}> = ({t, s, c}) => <span style={{fontFamily: MONO, fontSize: s, color: c || C.text, whiteSpace: 'pre'}}>{c ? t : paintRust(t, t)}</span>;
/** A caption line, centred, near the bottom of the content area. */
export const Cap: React.FC<{at: K; d?: number; y?: number; c?: string; s?: number; out?: K; x?: number; w?: number; children?: React.ReactNode}> = ({at, d = 0, y = 900, c = C.text, s = 32, out, x = 200, w = 1520, children}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w}><div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, textAlign: 'center', lineHeight: 1.25}}>{children}</div></In>
);
/** The pause question, set in gold. */
export const Question: React.FC<{at: K; x?: number; y: number; w?: number; children?: React.ReactNode}> = ({at, x = 200, y, w = 1300, children}) => (
  <In at={at} x={x} y={y} w={w} from="up">
    <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.gold, lineHeight: 1.25, padding: '14px 24px', borderRadius: 14, border: `2px solid ${rgba(C.gold, 0.6)}`, background: rgba(C.gold, 0.08)}}>{children}</div>
  </In>
);
/** A dark code box with painted lines (no spring), for pieces that move by hand. */
export const CodeBox: React.FC<{lines: string[]; s?: number; pad?: number; c?: string; border?: string; bg?: string; style?: React.CSSProperties}> = ({lines, s = 26, pad = 14, c, border = C.line, bg = '#111318', style}) => (
  <div style={{display: 'inline-block', background: bg, border: `2px solid ${border}`, borderRadius: 12, padding: `${pad * 0.7}px ${pad}px`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)', ...style}}>
    {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: c || C.text}}>{c ? l : paintRust(l || ' ', i)}</div>)}
  </div>
);
/** A strike-through line drawn across a box of width w on progress p. */
export const StrikeBar: React.FC<{x: number; y: number; w: number; p: number; c?: string; t?: number}> = ({x, y, w, p, c = C.red, t = 5}) =>
  p > 0 ? <div style={{position: 'absolute', left: x, top: y, width: w * clamp01(p), height: t, borderRadius: t, background: c}} /> : null;

// ---------------------------------------------------------------- the fine-print file (recurring element 1)
type FL = {t: string; m: 'e' | 's' | 'p' | ''};
const sp = (t: string): FL => ({t, m: 's'}), pf = (t: string): FL => ({t, m: 'p'}), ex = (t: string): FL => ({t, m: 'e'}), bl: FL = {t: '', m: ''};
export const FILE_A: FL[] = [
  sp('spec fn is_digit(c: char) -> bool {'), sp("    '0' <= c <= '9'"), sp('}'), bl,
  sp('spec fn all_digits(s: Seq<char>) -> bool {'), sp('    &&& s.len() > 0'), sp('    &&& forall|i: int| 0 <= i < s.len()'), sp('            ==> is_digit(#[trigger] s[i])'), sp('}'), bl,
  sp('spec fn bit_len(n: u64) -> nat'), sp('    decreases n'), sp('    via bit_len_ends'), sp('{'), sp('    if n == 0 { 0 } else { 1 + bit_len(n >> 1) }'), sp('}'), bl,
  pf('#[via_fn]'), pf('proof fn bit_len_ends(n: u64) {'), pf('    assert(n != 0 ==> (n >> 1) < n)'), pf('        by (bit_vector);'), pf('}'),
];
export const FILE_B: FL[] = [
  ex('fn digit_value(c: char) -> u32'), ex('    requires'), sp('        is_digit(c),'), ex('    returns'), sp("        (c as u32 - '0' as u32) as u32,"), ex('    no_unwind'), ex('{'), ex("    c as u32 - '0' as u32"), ex('}'), bl,
  ex('fn first_digit(v: &Vec<char>) -> (r: Option<u32>)'), ex('    ensures'), sp('        r matches Some(d) ==> d < 10,'), sp('        r is None <== v@.len() == 0,'), ex('{'),
  ex('    if v.len() == 0 {'), ex('        return None;'), ex('    }'), ex('    let c = v[0];'), ex("    if '0' <= c && c <= '9' {"), ex('        Some(digit_value(c))'), ex('    } else {'), ex('        None'), ex('    }'), ex('}'),
];
/** The nine marked spots: column, line, character range, and where its tab sits. */
export type Spot = {col: 'A' | 'B'; line: number; a: number; b: number};
export const SPOTS: Record<number, Spot[]> = {
  1: [{col: 'A', line: 1, a: 4, b: 19}],
  2: [{col: 'A', line: 5, a: 4, b: 7}, {col: 'A', line: 6, a: 4, b: 7}],
  3: [{col: 'B', line: 13, a: 18, b: 21}],
  4: [{col: 'B', line: 4, a: 8, b: 38}],
  5: [{col: 'B', line: 12, a: 10, b: 17}, {col: 'B', line: 13, a: 10, b: 12}],
  6: [{col: 'A', line: 12, a: 4, b: 7}],
  7: [{col: 'B', line: 3, a: 4, b: 11}],
  8: [{col: 'B', line: 5, a: 4, b: 13}],
  9: [{col: 'A', line: 18, a: 22, b: 23}],
};
export const GLOSS: Record<number, string> = {
  1: 'a char is a number', 2: '&&& ends a forall', 3: '<== reads backwards', 4: 'spec subtraction is int', 5: 'no match ⇒ true',
  6: 'via proves it shrinks', 7: 'returns is ensures r ==', 8: 'never the trapdoor', 9: 'proof variables are ghost',
};
/** Page geometry of the file at full size (s 22). lh is the line height. */
export const FS = 22, FCW = FS * 0.6, PAGE_W = 1640;
export const fileGeo = (lh = 31) => {
  const top = 22;
  const colX = {A: 92, B: 902};
  return {
    lh, top, colX, h: top * 2 + 25 * lh,
    x: (col: 'A' | 'B', ch: number) => colX[col] + ch * FCW,
    y: (line: number) => top + line * lh,
    tabX: (col: 'A' | 'B') => colX[col] - 72,
  };
};
const Lines: React.FC<{lines: FL[]; x: number; top: number; lh: number; gut?: boolean}> = ({lines, x, top, lh, gut = true}) => (
  <>
    {lines.map((l, i) => (
      <div key={i} style={{position: 'absolute', left: x, top: top + i * lh, height: lh, fontFamily: MONO, fontSize: FS, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text}}>
        {gut && l.m ? <div style={{position: 'absolute', left: -18, top: lh * 0.14, width: 5, height: lh * 0.72, borderRadius: 3, background: l.m === 'e' ? M.ex : l.m === 's' ? M.sp : M.pf}} /> : null}
        {paintRust(l.t || ' ', i)}
      </div>
    ))}
  </>
);
/** One numbered gold tab. */
export const Tab: React.FC<{n: number; x: number; y: number; o?: number; sc?: number; glow?: number}> = ({n, x, y, o = 1, sc = 1, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 50, height: 30, opacity: o, transform: `scale(${sc})`, transformOrigin: 'right center', borderRadius: '8px 3px 3px 8px', background: C.gold, boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(C.gold, glow)}` : '0 3px 8px rgba(0,0,0,0.45)', fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: '30px', textAlign: 'center', color: '#16181d'}}>{n}</div>
);
/**
 * The fine-print page at full size, 1640 wide. strokes(n) and tabs(n) are 0..1 progress for each marked
 * spot's highlighter stroke and its tab; hide lists tabs not drawn (footnote form slides them away).
 */
export const FinePage: React.FC<{lh?: number; strokes?: (n: number, k: number) => number; tabs?: (n: number) => number; tabPos?: (n: number) => {dx: number; dy: number} | null; children?: React.ReactNode; h?: number}> =
  ({lh = 31, strokes, tabs, tabPos, children, h}) => {
    const g = fileGeo(lh);
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: h ?? g.h, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 22px 60px rgba(0,0,0,0.55)'}}>
        <div style={{position: 'absolute', left: 820, top: 18, width: 2, height: g.h - 36, background: rgba(C.line, 0.7)}} />
        {strokes ? Object.entries(SPOTS).map(([n, ss]) => ss.map((s, k) => {
          const p = strokes(+n, k);
          if (p <= 0) return null;
          return <div key={n + '-' + k} style={{position: 'absolute', left: g.x(s.col, s.a) - 3, top: g.y(s.line) + 3, width: ((s.b - s.a) * FCW + 6) * clamp01(p), height: lh - 6, borderRadius: 4, background: rgba(C.gold, 0.38)}} />;
        })) : null}
        <Lines lines={FILE_A} x={g.colX.A} top={g.top} lh={lh} />
        <Lines lines={FILE_B} x={g.colX.B} top={g.top} lh={lh} />
        {tabs ? Object.entries(SPOTS).map(([n, ss]) => {
          const p = tabs(+n);
          if (p <= 0) return null;
          const s = ss[0];
          const off = tabPos ? tabPos(+n) : {dx: 0, dy: 0};
          if (!off) return null;
          return <Tab key={n} n={+n} x={g.tabX(s.col) + off.dx} y={g.y(s.line) + (lh - 30) / 2 + off.dy} o={Math.min(1, p * 1.5)} sc={0.6 + 0.4 * p} />;
        }) : null}
        {children}
      </div>
    );
  };

/** Thumbnail placement of the page in the bottom-left corner. */
export const CORNER = {x: 26, y: 878, sc: 0.1};
/**
 * Recurring element 1 in its corner form: the page as a thumbnail with its nine tabs, and the
 * explained counter. blink: the tab that blinks (on `at`), with a gold badge beside it.
 */
export const Corner: React.FC<{blink?: number; at?: K; count?: number; o?: number}> = ({blink, at = 0, count = 0, o = 1}) => {
  const S = useS();
  const g = fileGeo(31);
  const bOn = blink !== undefined && S.on(at);
  const t = bOn ? S.f - S.at(at) : 0;
  const pulse = bOn ? Math.max(0, Math.sin((t / 30) * Math.PI * 3)) * interpolate(t, [0, 60, 90], [1, 1, 0.35], CL) : 0;
  const bp = bOn ? S.sp(at) : 0;
  const s = blink ? SPOTS[blink][0] : null;
  const tx = s ? CORNER.x + (g.tabX(s.col) + 25) * CORNER.sc : 0, ty = s ? CORNER.y + (g.y(s.line) + 15) * CORNER.sc : 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <div style={{position: 'absolute', left: CORNER.x, top: CORNER.y, width: PAGE_W, height: g.h, transform: `scale(${CORNER.sc})`, transformOrigin: '0 0'}}>
        <FinePage tabs={() => 1} />
      </div>
      <div style={{position: 'absolute', left: CORNER.x, top: CORNER.y + g.h * CORNER.sc + 4, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>explained: {count} / 9</div>
      {bOn ? (
        <>
          <div style={{position: 'absolute', left: tx - 16, top: ty - 16, width: 32, height: 32, borderRadius: 99, border: `3px solid ${C.gold}`, opacity: pulse, boxShadow: `0 0 18px ${C.gold}`}} />
          <div style={{position: 'absolute', left: CORNER.x + 172, top: CORNER.y + 20, transform: `scale(${bp})`, transformOrigin: 'left center', opacity: interpolate(t, [0, 120, 140], [1, 1, 0], CL)}}>
            <Tab n={blink!} x={0} y={0} glow={pulse} />
          </div>
        </>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- the integer line
/** A faint, open-ended lilac int line from x0 to x1 at height y, with arrowheads on both ends. */
export const IntLine: React.FC<{x0: number; x1: number; y: number; o?: number; label?: boolean}> = ({x0, x1, y, o = 1, label = true}) => (
  <g opacity={o}>
    <line x1={x0} y1={y} x2={x1} y2={y} stroke={rgba(C.violet, 0.45)} strokeWidth={4} />
    <polygon points={`${x0 - 14},${y} ${x0 + 4},${y - 9} ${x0 + 4},${y + 9}`} fill={rgba(C.violet, 0.6)} />
    <polygon points={`${x1 + 14},${y} ${x1 - 4},${y - 9} ${x1 - 4},${y + 9}`} fill={rgba(C.violet, 0.6)} />
    {label ? <text x={x1 - 6} y={y - 18} textAnchor="end" fill={rgba(C.violet, 0.9)} fontFamily={MONO} fontSize={24} fontWeight={700}>int</text> : null}
  </g>
);
/** A bright segment on the line (a bounded type), drawn on progress p. */
export const Seg: React.FC<{a: number; b: number; y: number; p?: number; c?: string; h?: number}> = ({a, b, y, p = 1, c = C.blue, h = 14}) =>
  p > 0 ? <rect x={a} y={y - h / 2} width={(b - a) * clamp01(p)} height={h} rx={h / 2} fill={c} /> : null;
/** A labelled tick under the line. */
export const Tick: React.FC<{x: number; y: number; t: string; c?: string; o?: number; up?: boolean}> = ({x, y, t, c = C.dim, o = 1, up}) => (
  <g opacity={o}>
    <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke={c} strokeWidth={3} />
    <text x={x} y={up ? y - 22 : y + 42} textAnchor="middle" fill={c} fontFamily={MONO} fontSize={24} fontWeight={600}>{t}</text>
  </g>
);
/** A bead (a value) on the line. */
export const Bead: React.FC<{x: number; y: number; c?: string; r?: number; t?: string; o?: number}> = ({x, y, c = C.gold, r = 14, t, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={c} stroke="#16181d" strokeWidth={3} />
    {t ? <text x={x} y={y - r - 10} textAnchor="middle" fill={c} fontFamily={MONO} fontSize={24} fontWeight={700}>{t}</text> : null}
  </g>
);

/** A small verdict pill: green or red text in a rounded box. */
export const Verdict: React.FC<{ok: boolean; t: string; s?: number}> = ({ok, t, s = 26}) => (
  <span style={{display: 'inline-block', fontFamily: FONT, fontSize: s, fontWeight: 800, color: ok ? C.green : C.red, background: rgba(ok ? C.green : C.red, 0.13), border: `2px solid ${rgba(ok ? C.green : C.red, 0.7)}`, borderRadius: 10, padding: '2px 14px', whiteSpace: 'nowrap'}}>{t}</span>
);

/** A compiler message cut to its key lines, with any head (error[E0604], note, help) and free rows.
    Rows: {t, k}: k 'src' (source line, with the | gutter), 'car' (red caret line), 'note' (grey), 'help'. */
export type ER = {t: string; k?: 'src' | 'car' | 'note' | 'help' | 'plain'; at?: K};
export const Err: React.FC<{x: number; y: number; w?: number; s?: number; head?: string; msg: string; rows?: ER[]; results?: [number, number]; at?: K; d?: number; out?: K; kind?: 'error' | 'warning'}> =
  ({x, y, w, s = 22, head = 'error', msg, rows = [], results, at = 0, d = 0, out, kind = 'error'}) => {
    const S = useS();
    const col = kind === 'error' ? M.bad : C.amber;
    const ln = (k: string, c: React.ReactNode) => <div key={k} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: '#c9ced8'}}>{c}</div>;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w}>
        <div style={{display: 'inline-block', boxSizing: 'border-box', minWidth: w ? '100%' : undefined, borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(col, 0.6)}`, padding: `${s * 0.6}px ${s * 0.8}px`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)'}}>
          {ln('m', <><span style={{color: col, fontWeight: 700}}>{head}</span><span style={{color: C.text, fontWeight: 700}}>: {msg}</span></>)}
          {rows.map((r, i) => {
            if (r.at !== undefined && !S.on(r.at)) return null;
            const k = r.k || 'src';
            if (k === 'src') return ln('r' + i, <><span style={{color: C.blue}}>{'   | '}</span>{r.t}</>);
            if (k === 'car') return ln('r' + i, <><span style={{color: C.blue}}>{'   | '}</span><span style={{color: col, fontWeight: 700}}>{r.t}</span></>);
            if (k === 'note') return ln('r' + i, <span style={{color: C.dim}}>{'   = '}<span style={{color: C.text, fontWeight: 700}}>note</span>{': ' + r.t}</span>);
            if (k === 'help') return ln('r' + i, <span style={{color: C.dim}}>{'   = '}<span style={{color: C.teal, fontWeight: 700}}>help</span>{': ' + r.t}</span>);
            return ln('r' + i, <span style={{color: '#c9ced8'}}>{r.t}</span>);
          })}
          {results ? <div style={{marginTop: s * 0.4, fontFamily: MONO, fontSize: s, whiteSpace: 'pre'}}><span style={{color: C.dim}}>verification results:: </span><span style={{color: results[1] ? M.bad : M.ok, fontWeight: 700}}>{results[0]} verified, {results[1]} errors</span></div> : null}
        </div>
      </In>
    );
  };
/** A tile: a soft card with a heading, placed absolutely. */
export const Tile: React.FC<{x: number; y: number; w: number; h: number; c: string; title: React.ReactNode; at?: K; dim?: K; children?: React.ReactNode}> = ({x, y, w, h, c, title, at = 0, dim, children}) => (
  <In at={at} x={x} y={y} w={w} h={h} from="pop" dim={dim}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: rgba(c, 0.06), border: `2px solid ${rgba(c, 0.5)}`}} />
    <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: c, whiteSpace: 'nowrap'}}>{title}</div>
    {children}
  </In>
);

/** The Z3 machine's second slot, labelled bit_vector, which lights only when asked (recurring element 4). */
export const BVSlot: React.FC<{x: number; y: number; lit: number}> = ({x, y, lit}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220, height: 58, borderRadius: 12, background: lit > 0 ? rgba(C.gold, 0.12 + 0.2 * lit) : '#262a33', border: `3px solid ${lit > 0 ? C.gold : M.z}`, boxShadow: lit > 0 ? `0 0 ${22 * lit}px ${rgba(C.gold, 0.6 * lit)}` : undefined, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: lit > 0.3 ? C.gold : C.slate, textAlign: 'center', lineHeight: '52px'}}>bit_vector</div>
);
/** A row of code with a verdict mark after it. */
export const CodeRow: React.FC<{x: number; y: number; t: string; s?: number; at?: K; d?: number; out?: K; dim?: K; ok?: boolean; markAt?: K; note?: string}> = ({x, y, t, s = 26, at = 0, d = 0, out, dim, ok, markAt, note}) => {
  const S = useS();
  const showMark = markAt !== undefined && S.on(markAt);
  return (
    <In at={at} d={d} out={out} dim={dim} x={x} y={y} from="left">
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 10, padding: '4px 14px'}}>{paintRust(t, t)}</div>
        {showMark ? <span style={{fontFamily: FONT, fontSize: s + 6, fontWeight: 800, color: ok ? C.green : C.red, opacity: S.lin(markAt!, 8)}}>{ok ? '✓' : '✗'}</span> : null}
        {showMark && note ? <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: ok ? C.green : C.red, opacity: S.lin(markAt!, 8)}}>{note}</span> : null}
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- positioned code lines
const MODEC: Record<string, string> = {e: M.ex, s: M.sp, p: M.pf, t: M.tr};

/** One absolutely placed code line with an optional mode bar; gutter fades to slate by `plain`. */
export const PL: React.FC<{x: number; y: number; t: string; s?: number; m?: string; o?: number; plain?: number; k?: string | number}> = ({x, y, t, s = 24, m, o = 1, plain = 0, k = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.45, opacity: o}}>
    {m ? <div style={{position: 'absolute', left: -s * 0.75, top: s * 0.17, width: s * 0.22, height: s * 1.1, borderRadius: 3, background: plain ? rgba(C.slate, 0.25 + 0.75 * (1 - plain)) : MODEC[m], opacity: 1 - 0.75 * plain}} /> : null}
    <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.45}px`, whiteSpace: 'pre', color: C.text}}>{paint(t || ' ', k)}</div>
  </div>
);

/** paintRust drops a '#' whose attribute bracket closes on a later line; draw that '#' by hand. */
export const paint = (t: string, k: string | number = 0) => {
  const i = t.indexOf('#[');
  if (i < 0 || t.indexOf(']', i) >= 0) return paintRust(t, k as any);
  return <>{i > 0 ? t.slice(0, i) : null}<span style={{color: C.dim}}>#</span>{paintRust(t.slice(i + 1), k as any)}</>;
};

/** A code card drawn from PL rows (so attribute lines keep their '#'). */
export const PCard: React.FC<{x: number; y: number; w: number; s?: number; title?: string; rows: {t: string; m?: string; at?: string}[]; at?: string | number}> = ({x, y, w, s = 22, title, rows, at = 0}) => {
  const S = useS();
  const lh = s * 1.45, th = title ? s * 0.72 * 1.4 + s * 0.68 : 0;
  return (
    <In at={at} x={x} y={y} w={w}>
      <div style={{position: 'relative', boxSizing: 'border-box', width: w, height: th + rows.length * lh + s, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.72, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.8}px`, borderBottom: `1px solid ${C.line}`, background: C.panel, borderRadius: '16px 16px 0 0'}}>{title}</div> : null}
        {rows.map((r, i) => (r.at && !S.on(r.at) ? null : <PL key={i} x={s * 1.1} y={th + s * 0.5 + i * lh} t={r.t} s={s} m={r.m} k={i} o={r.at ? S.lin(r.at, 12) : 1} />))}
      </div>
    </In>
  );
};

