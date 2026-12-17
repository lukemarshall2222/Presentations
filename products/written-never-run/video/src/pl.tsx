// This video's own pieces: Rust + Pearlite highlighting, a fixed-geometry code panel (so marks and effects can
// sit on exact lines), plain text panes, captions, the slide title, and the recurring pearl strand.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, CL, interpolate} from './kit';
type K = string | number;

// ---------------------------------------------------------------- highlighting
const KW = new Set(['fn', 'let', 'mut', 'if', 'else', 'while', 'for', 'in', 'loop', 'return', 'struct', 'enum', 'impl', 'pub', 'use', 'match', 'as', 'true', 'false', 'self', 'Self', 'where']);
const TYPES = /^(i8|i16|i32|i64|u8|u16|u32|u64|usize|bool|char|Vec|Option|Some|None|T|Seq|Int)$/;
const LOGIC = new Set(['forall', 'exists', 'Int', 'Seq', 'pearlite', 'snapshot', 'proof_assert']);
/** Pearlite's own words (forall, exists, ==>, @, ^, Int, Seq) lilac; attributes teal; Rust as usual. */
export const paint = (ln: string, key: React.Key): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const ci = ln.indexOf('//');
  const code = ci >= 0 ? ln.slice(0, ci) : ln, com = ci >= 0 ? ln.slice(ci) : '';
  const re = /("[^"]*"|#!?\[[a-z_]+|==>|[A-Za-z_][A-Za-z0-9_]*!?|\d[\d_]*(?:u8|u32|u64|usize|i32)?|@|\^|[^\sA-Za-z0-9_"#@^]+|\s+|.)/g;
  let m: RegExpExecArray | null, n = 0;
  while ((m = re.exec(code))) {
    const t = m[0];
    let c: string | undefined, w: number | undefined;
    if (t.startsWith('"')) c = '#b5d99c';
    else if (t.startsWith('#')) c = C.teal, w = 700;
    else if (t === '==>' || t === '@' || t === '^') c = C.violet, w = 800;
    else if (LOGIC.has(t.replace(/!$/, ''))) c = C.violet, w = 700;
    else if (/^\d/.test(t)) c = '#f2c38b';
    else if (t.endsWith('!')) c = C.text, w = 800;
    else if (KW.has(t)) c = '#d6a8e8';
    else if (TYPES.test(t)) c = '#e6c07b';
    out.push(<span key={`${key}-${n++}`} style={{color: c || C.text, fontWeight: w}}>{t}</span>);
  }
  if (com) out.push(<span key={`${key}-c`} style={{color: rgba(C.dim, 0.85), fontStyle: 'italic'}}>{com}</span>);
  return out;
};

// ---------------------------------------------------------------- code panel
export type PL = {t: string; c?: string; at?: K; spec?: boolean};
export type PHL = {at: K; a: number; b: number; c?: string; until?: K};
/** Geometry: title bar th, padding top, line height. Line i (0-based) starts at ly(s, i) inside the panel. */
export const geo = (s: number, title?: boolean) => ({th: title ? Math.round(s * 1.5) : 0, pt: Math.round(s * 0.5), lh: s * 1.5, padL: s * 1.15, cw: s * 0.6});
export const ly = (s: number, i: number, title = true) => { const g = geo(s, title); return g.th + g.pt + i * g.lh; };
export const panelH = (s: number, n: number, title = true) => { const g = geo(s, title); return g.th + g.pt * 2 + n * g.lh; };

/** A code panel with fixed line geometry. spec lines get a lilac gutter bar. children draw over the lines. */
export const Src: React.FC<{x: number; y: number; w: number; s?: number; title?: string; lines: PL[]; at?: K; d?: number; out?: K; hl?: PHL[]; dimAll?: number; children?: React.ReactNode; from?: any; static_?: boolean}> =
  ({x, y, w, s = 24, title, lines, at = 0, d = 0, out, hl = [], dimAll = 0, children, from = 'up', static_}) => {
    const S = useS();
    const g = geo(s, !!title);
    let cur: PHL | null = null;
    hl.forEach(h => { if (S.on(h.at) && (h.until === undefined || !S.on(h.until))) cur = h; });
    const H = cur as PHL | null;
    const hp = H ? S.lin(H.at, 8) : 0;
    const body = (
      <div style={{position: 'relative', boxSizing: 'border-box', width: w, height: panelH(s, lines.length, !!title), borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', color: C.text}}>
        {title ? <div style={{height: g.th, boxSizing: 'border-box', fontFamily: MONO, fontSize: s * 0.68, fontWeight: 700, color: C.dim, padding: `0 ${s * 0.8}px`, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.line}`, background: C.panel, whiteSpace: 'nowrap', overflow: 'hidden'}}>{title}</div> : null}
        {lines.map((ln, i) => {
          const inH = H && i + 1 >= H.a && i + 1 <= H.b;
          const hc = (H && H.c) || C.gold;
          const show = ln.at === undefined ? 1 : S.lin(ln.at, 10);
          const op = (H ? (inH ? 1 : 1 - 0.55 * hp) : 1) * (1 - dimAll) * show;
          return (
            <div key={i} style={{position: 'absolute', left: 0, top: g.th + g.pt + i * g.lh, width: '100%', height: g.lh, opacity: op, background: inH ? rgba(hc, 0.13 * hp) : undefined}}>
              {ln.spec ? <div style={{position: 'absolute', left: s * 0.35, top: g.lh * 0.14, width: s * 0.22, height: g.lh * 0.72, borderRadius: 3, background: C.violet}} /> : null}
              {inH ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: rgba(hc, hp)}} /> : null}
              <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: ln.c || C.text, paddingLeft: g.padL}}>{ln.c ? ln.t || ' ' : paint(ln.t || ' ', i)}</div>
            </div>
          );
        })}
        {children}
      </div>
    );
    if (static_) return <div style={{position: 'absolute', left: x, top: y, width: w}}>{body}</div>;
    return <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>{body}</In>;
  };

/** Plain monospaced lines (output, errors), each with its own colour. */
export const Txt: React.FC<{lines: (string | {t: string; c?: string; at?: K; w?: number})[]; s?: number; lh?: number; color?: string}> = ({lines, s = 22, lh = 1.45, color = '#c9ced8'}) => {
  const S = useS();
  return (
    <div>
      {lines.map((l, i) => {
        const L = typeof l === 'string' ? {t: l} : l;
        if (L.at !== undefined && !S.on(L.at)) return <div key={i} style={{height: s * lh}} />;
        return <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: `${s * lh}px`, minHeight: s * lh, whiteSpace: 'pre-wrap', color: L.c || color, fontWeight: L.w, opacity: L.at === undefined ? 1 : S.lin(L.at, 8)}}>{L.t || ' '}</div>;
      })}
    </div>
  );
};

/** A dark text panel with a title bar, for compiler output. */
export const Pane: React.FC<{x: number; y: number; w: number; h?: number; title?: string; at?: K; d?: number; out?: K; s?: number; border?: string; children?: React.ReactNode; from?: any; term?: boolean}> =
  ({x, y, w, h, title, at = 0, d = 0, out, s = 22, border = C.line, children, from = 'up', term}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{boxSizing: 'border-box', width: w, height: h, borderRadius: 14, background: term ? '#0b0c10' : '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', position: 'relative', color: C.text}}>
        {title ? <div style={{display: 'flex', alignItems: 'center', gap: 8, height: Math.round(s * 1.5), boxSizing: 'border-box', padding: `0 ${s * 0.7}px`, background: C.panel, borderBottom: `1px solid ${C.line}`}}>
          {term ? [C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: s * 0.45, height: s * 0.45, borderRadius: 99, background: rgba(c, 0.7)}} />) : null}
          <div style={{fontFamily: MONO, fontSize: s * 0.68, fontWeight: 700, color: C.dim, marginLeft: term ? 6 : 0, whiteSpace: 'nowrap'}}>{title}</div>
        </div> : null}
        <div style={{padding: `${s * 0.45}px ${s * 0.7}px`, position: 'relative'}}>{children}</div>
      </div>
    </In>
  );

/** Slide title, top left under the chapter pill. */
export const Title: React.FC<{at?: K; children?: React.ReactNode}> = ({at = 0, children}) => (
  <In at={at} x={100} y={112} from="left"><T s={44} w={800}>{children}</T></In>
);
/** A caption line, centred above the pearl strand. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; children?: React.ReactNode}> = ({at, d = 0, y = 872, x = 100, w = 1720, c = C.text, s = 32, out, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="up" out={out}><T s={s} w={700} c={c} center>{children}</T></In>
);
/** Small grey source note ("file.rs" or "for example"). */
export const Note: React.FC<{x: number; y: number; at?: K; d?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, children}) => (
  <In at={at} d={d} x={x} y={y} from="fade"><div style={{fontFamily: MONO, fontSize: 19, color: C.dim, whiteSpace: 'nowrap'}}>{children}</div></In>
);
export const code = (t: React.ReactNode, c: string = C.violet) => <span style={{fontFamily: MONO, color: c, fontSize: '0.92em'}}>{t}</span>;

// ---------------------------------------------------------------- the pearl strand
/** What Pearlite adds to Rust, in the order the video introduces it. */
export const PEARLS = ['Int', '==', '==>', 'forall', 'exists', '^', '@'];
export const STRAND = {x0: 1262, dx: 92, y: 1000, r: 15};
export const pearlX = (i: number) => STRAND.x0 + i * STRAND.dx;

export const Pearl: React.FC<{x: number; y: number; r?: number; o?: number; label?: string; ls?: number; ly?: number}> = ({x, y, r = STRAND.r, o = 1, label, ls = 18, ly = -32}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: o}}>
    <div style={{width: 2 * r, height: 2 * r, borderRadius: '50%', background: `radial-gradient(circle at 34% 30%, #ffffff 0%, #f4eee6 22%, #d9d2e8 55%, #a99fc0 100%)`, boxShadow: `0 0 ${r * 0.8}px ${rgba('#e9e2ff', 0.35)}, inset -2px -3px 6px rgba(80,70,110,0.45)`}} />
    {label ? <div style={{position: 'absolute', left: -60 + r, width: 120, top: ly, textAlign: 'center', fontFamily: MONO, fontSize: ls, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>
);

/** The strand along the bottom right: n pearls already threaded; adds[k] is the cue that threads pearl n+k.
    o fades the whole strand (the outro lifts it away). */
export const Strand: React.FC<{n: number; adds?: K[]; o?: number}> = ({n, adds = [], o = 1}) => {
  const S = useS();
  const {x0, dx, y} = STRAND;
  const x1 = x0 + dx * (PEARLS.length - 1);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, pointerEvents: 'none'}}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <path d={`M${x0 - 46},${y} L${x1 + 46},${y}`} stroke={rgba(C.text, 0.35)} strokeWidth={2} fill="none" />
        {PEARLS.map((_, i) => <circle key={i} cx={pearlX(i)} cy={y} r={5} fill="none" stroke={rgba(C.text, 0.25)} strokeWidth={1.5} />)}
      </svg>
      {PEARLS.map((p, i) => {
        if (i < n) return <Pearl key={i} x={pearlX(i)} y={y} label={p} />;
        const k = i - n;
        if (k >= adds.length || !S.on(adds[k])) return null;
        const s = S.sp(adds[k], 0, {damping: 13, stiffness: 110});
        const px = pearlX(i) - 70 * (1 - s), py = y - 90 * (1 - s);
        return <Pearl key={i} x={px} y={py} o={Math.min(1, s * 1.5)} label={p} />;
      })}
    </div>
  );
};

export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, p))));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export {CL, interpolate};
