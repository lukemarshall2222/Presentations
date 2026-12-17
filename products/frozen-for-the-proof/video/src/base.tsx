// Generic pieces for this video: Rust/Creusot highlighting, a fixed-geometry code panel (so marks and
// effects can sit on exact lines), a text pane, captions, verdict marks and small maths helpers.
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, T, CL, interpolate} from './kit';
type K = string | number;

// ---------------------------------------------------------------- highlighting
const KW = new Set(['trait', 'static', 'fn', 'let', 'mut', 'if', 'else', 'while', 'for', 'in', 'loop', 'return', 'struct', 'enum', 'impl', 'pub', 'use', 'match', 'const', 'type', 'where', 'self', 'Self', 'as', 'true', 'false', 'crate', 'super']);
const TYPES = /^(i8|i16|i32|i64|u8|u16|u32|u64|usize|isize|f32|f64|bool|char|str|String|Vec|Option|Some|None|Box|Cell|Snapshot|Seq|Int|T|U|View|ViewTy|Stack|MyPair|Mapping|HashMap|HashSet|FMap|FSet|String|Result|Foo|FooDeepModel|Point|Score|Rhs|DeepModel|OrdLogic|PartialOrdLogic|Copy|Clone|Eq|PartialEq|Ord|PartialOrd)$/;
const SPEC_MACRO = /^(proof_assert!|snapshot!|pearlite!)$/;

/** Colours one line of Rust: contract attributes and spec macros lilac (Pearlite), keywords, types, numbers. */
export const paint = (ln: string, key: React.Key, plain?: boolean): React.ReactNode[] => {
  if (plain) return [ln];
  const out: React.ReactNode[] = [];
  const ci = ln.indexOf('//');
  const code = ci >= 0 ? ln.slice(0, ci) : ln, com = ci >= 0 ? ln.slice(ci) : '';
  const re = /("[^"]*"|#\[(?:requires|ensures|invariant|variant)\(.*\)\]|#!?\[[^\]]*\]?|[A-Za-z_][A-Za-z0-9_]*!?|\d[\d_]*(?:u8|u16|u32|u64|usize|i32)?|[^\sA-Za-z0-9_"#]+|\s+)/g;
  let m: RegExpExecArray | null, n = 0;
  while ((m = re.exec(code))) {
    const t = m[0];
    let c: string | undefined, w: number | undefined;
    if (t.startsWith('"')) c = '#b5d99c';
    else if (/^#\[(requires|ensures|invariant|variant)/.test(t)) c = C.violet, w = 600;
    else if (t.startsWith('#')) c = C.dim;
    else if (SPEC_MACRO.test(t)) c = C.violet, w = 800;
    else if (/^\d/.test(t)) c = '#f2c38b';
    else if (t.endsWith('!')) c = C.text, w = 800;
    else if (KW.has(t)) c = '#d6a8e8';
    else if (TYPES.test(t)) c = '#e6c07b';
    out.push(c ? <span key={`${key}-${n++}`} style={{color: c, fontWeight: w}}>{t}</span> : t);
  }
  if (com) out.push(<span key={`${key}-c`} style={{color: rgba(C.dim, 0.85), fontStyle: 'italic'}}>{com}</span>);
  return out;
};

// ---------------------------------------------------------------- the code panel, fixed geometry
export type PL = {t: string; c?: string; at?: K; dim?: number};
export type PHL = {at: K; a: number; b: number; c?: string; until?: K};
/** Geometry: title bar th, padding top, line height. Line i (0-based) starts at ly(s, i, title) inside the panel. */
export const geo = (s: number, title?: boolean) => ({th: title ? Math.round(s * 1.5) : 0, pt: Math.round(s * 0.5), lh: s * 1.5, padL: s * 0.9, cw: s * 0.6});
export const ly = (s: number, i: number, title = true) => { const g = geo(s, title); return g.th + g.pt + i * g.lh; };
export const panelH = (s: number, n: number, title = true) => { const g = geo(s, title); return g.th + g.pt * 2 + n * g.lh; };
export const L = (a: string[]): PL[] => a.map(t => ({t}));

export const Src: React.FC<{x: number; y: number; w: number; s?: number; title?: string; lines: PL[]; at?: K; d?: number; out?: K; hl?: PHL[]; dimAll?: number; children?: React.ReactNode; from?: any; plain?: boolean; border?: string}> =
  ({x, y, w, s = 24, title, lines, at = 0, d = 0, out, hl = [], dimAll = 0, children, from = 'up', plain, border = C.line}) => {
    const S = useS();
    const g = geo(s, !!title);
    let cur: PHL | null = null;
    hl.forEach(h => { if (S.on(h.at) && (h.until === undefined || !S.on(h.until))) cur = h; });
    const H = cur as PHL | null;
    const hp = H ? S.lin(H.at, 8) : 0;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
        <div style={{position: 'relative', boxSizing: 'border-box', width: w, height: panelH(s, lines.length, !!title), borderRadius: 14, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
          {title ? <div style={{height: g.th, boxSizing: 'border-box', fontFamily: MONO, fontSize: s * 0.68, fontWeight: 700, color: C.dim, padding: `0 ${s * 0.8}px`, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.line}`, background: C.panel, whiteSpace: 'nowrap', overflow: 'hidden'}}>{title}</div> : null}
          {lines.map((ln, i) => {
            const inH = H && i + 1 >= H.a && i + 1 <= H.b;
            const hc = (H && H.c) || C.gold;
            const show = ln.at === undefined ? 1 : S.lin(ln.at, 10);
            const op = (H ? (inH ? 1 : 1 - 0.55 * hp) : 1) * (1 - dimAll) * show * (1 - (ln.dim || 0));
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: g.th + g.pt + i * g.lh, width: '100%', height: g.lh, opacity: op, background: inH ? rgba(hc, 0.13 * hp) : undefined}}>
                {inH ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: rgba(hc, hp)}} /> : null}
                <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: ln.c || C.text, paddingLeft: g.padL}}>{ln.c || plain ? ln.t || ' ' : paint(ln.t || ' ', i)}</div>
              </div>
            );
          })}
          {children}
        </div>
      </In>
    );
  };

/** A plain block of monospaced text at a fixed line height, with per-line colours. */
export const Txt: React.FC<{lines: (string | {t: string; c?: string; at?: K; w?: number})[]; s?: number; lh?: number; color?: string}> = ({lines, s = 22, lh = 1.45, color = '#c9ced8'}) => {
  const S = useS();
  return (
    <div>
      {lines.map((l, i) => {
        const Lx = typeof l === 'string' ? {t: l} : l;
        if (Lx.at !== undefined && !S.on(Lx.at)) return <div key={i} style={{height: s * lh}} />;
        return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: `${s * lh}px`, height: s * lh, whiteSpace: 'pre', color: Lx.c || color, fontWeight: Lx.w, opacity: Lx.at === undefined ? 1 : S.lin(Lx.at, 8)}}>{Lx.t || ' '}</div>;
      })}
    </div>
  );
};

/** Small file label in mono, for test-suite code. */
export const Src0: React.FC<{x: number; y: number; t: string; at?: K; d?: number; c?: string}> = ({x, y, t, at = 0, d = 0, c = C.dim}) => (
  <In at={at} d={d} x={x} y={y} from="fade"><div style={{fontFamily: MONO, fontSize: 20, color: c, whiteSpace: 'nowrap'}}>{t}</div></In>
);

/** A centred caption line. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="up" out={out}><T s={s} w={700} c={c} center>{children}</T></In>
);

/** A small verdict mark: a check (ok), a cross (bad), drawn on a key. */
export const Mark: React.FC<{x: number; y: number; kind?: 'ok' | 'bad'; s?: number; at?: K; d?: number; out?: K; label?: React.ReactNode}> = ({x, y, kind = 'ok', s = 54, at = 0, d = 0, out, label}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  if (out !== undefined && S.on(out)) return null;
  const p = S.ease(at, 12, d), sp = S.sp(at, d);
  const col = kind === 'ok' ? M.ok : M.bad;
  const path = kind === 'ok' ? `M${s * 0.22},${s * 0.52} L${s * 0.43},${s * 0.72} L${s * 0.8},${s * 0.3}` : `M${s * 0.28},${s * 0.28} L${s * 0.72},${s * 0.72} M${s * 0.72},${s * 0.28} L${s * 0.28},${s * 0.72}`;
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${0.7 + 0.3 * sp})`, transformOrigin: 'left center'}}>
      <svg width={s} height={s}>
        <circle cx={s / 2} cy={s / 2} r={s / 2 - 3} fill={rgba(col, 0.15)} stroke={col} strokeWidth={3} />
        <path d={path} fill="none" stroke={col} strokeWidth={s * 0.1} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" strokeDashoffset={100 * (1 - p)} />
      </svg>
      {label ? <span style={{fontFamily: FONT, fontSize: s * 0.5, fontWeight: 700, color: col, opacity: p, whiteSpace: 'nowrap'}}>{label}</span> : null}
    </div>
  );
};

/** Scene title, top left, small. */
export const Head: React.FC<{at?: K; children?: React.ReactNode; c?: string}> = ({at = 0, children, c = C.text}) => (
  <In at={at} x={100} y={118} from="left"><T s={44} w={800} c={c}>{children}</T></In>
);

export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, p))));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export {CL, interpolate};
