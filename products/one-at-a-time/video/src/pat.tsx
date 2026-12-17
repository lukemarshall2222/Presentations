// This video's own pieces: Ada + SPARK annotation highlighting, a fixed-geometry code panel (so marks and effects can
// sit on exact lines), plain text panes, captions, the slide title, the lilac logic card and the modifier tags.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, CL, interpolate} from './kit';
type K = string | number;

// ---------------------------------------------------------------- highlighting (Ada + SPARK 2005 annotations)
const KW = new Set(['package', 'body', 'is', 'begin', 'end', 'procedure', 'function', 'task', 'type', 'protected', 'entry',
  'when', 'loop', 'delay', 'until', 'pragma', 'with', 'use', 'private', 'constant', 'return', 'in', 'out', 'null', 'if',
  'then', 'else', 'elsif', 'for', 'subtype', 'range', 'separate', 'declare', 'aliased', 'new', 'others', 'not', 'and', 'or',
  'abs', 'record', 'array', 'of', 'limited', 'exit', 'while', 'is', 'mod', 'rem', 'xor', 'at']);
/** SPARK 2005 annotation words, shown bold inside a --# line */
const ANN = new Set(['global', 'derives', 'from', 'own', 'protected', 'task', 'declare', 'inherit', 'initializes', 'main_program',
  'hide', 'post', 'pre', 'return', 'in', 'out', 'priority', 'suspendable', 'interrupt', 'protects', 'suspends', 'delay', 'null']);
const TYPES = /^(Integer|Natural|Positive|Boolean|Time|Time_Span|Duration|Suspension_Object|Interrupt_ID|Seconds_Count|Priority|Any_Priority|Interrupt_Priority)$/;
const tokRe = /("[^"]*"|'[A-Za-z_][A-Za-z0-9_]*|\d+#[0-9A-Fa-f_]+#|\d[\d_]*(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*|:=|=>|\.\.|\*\*|[^\sA-Za-z0-9_"']+|\s+|.)/g;
const PRAGMAS = /^(Priority|Interrupt_Priority|Attach_Handler|Atomic|Volatile|Restrictions|Profile|Partition_Elaboration_Policy)$/;
/** Ada code in the usual colours; a `--#` annotation in lilac with its keywords bold; plain `--` comments dim italic. */
export const paint = (ln: string, key: React.Key): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const ai = ln.indexOf('--#');
  const ci = ai >= 0 ? -1 : ln.indexOf('--');
  const code = ai >= 0 ? ln.slice(0, ai) : ci >= 0 ? ln.slice(0, ci) : ln;
  let n = 0, m: RegExpExecArray | null, prev = '';
  const re = new RegExp(tokRe.source, 'g');
  while ((m = re.exec(code))) {
    const t = m[0], lo = t.toLowerCase();
    let c: string | undefined, w: number | undefined;
    if (t.startsWith('"')) c = '#b5d99c';
    else if (t.startsWith("'")) c = C.gold;
    else if (/^\d/.test(t)) c = '#f2c38b';
    else if (KW.has(lo)) c = '#d6a8e8', w = 600;
    else if (prev === 'pragma' && PRAGMAS.test(t)) c = C.gold, w = 700;
    else if (TYPES.test(t)) c = '#e6c07b';
    if (/\S/.test(t)) prev = lo;
    out.push(<span key={`${key}-${n++}`} style={{color: c || C.text, fontWeight: w}}>{t}</span>);
  }
  if (ai >= 0) {
    const ann = ln.slice(ai + 3);
    const cj = ann.indexOf('--');
    const body = cj >= 0 ? ann.slice(0, cj) : ann, tail = cj >= 0 ? ann.slice(cj) : '';
    out.push(<span key={`${key}-a`} style={{color: rgba(C.violet, 0.75), fontWeight: 700}}>--#</span>);
    const r2 = new RegExp(tokRe.source, 'g');
    while ((m = r2.exec(body))) {
      const t = m[0];
      out.push(<span key={`${key}-${n++}`} style={{color: C.violet, fontWeight: ANN.has(t.toLowerCase()) ? 800 : 500}}>{t}</span>);
    }
    if (tail) out.push(<span key={`${key}-t`} style={{color: rgba(C.dim, 0.85), fontStyle: 'italic'}}>{tail}</span>);
  } else if (ci >= 0) out.push(<span key={`${key}-c`} style={{color: rgba(C.dim, 0.85), fontStyle: 'italic'}}>{ln.slice(ci)}</span>);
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
export const Src: React.FC<{x: number; y: number; w: number; s?: number; title?: string; lines: PL[]; at?: K; d?: number; out?: K; hl?: PHL[]; dimAll?: number; children?: React.ReactNode; from?: any; static_?: boolean; wash?: boolean}> =
  ({x, y, w, s = 24, title, lines, at = 0, d = 0, out, hl = [], dimAll = 0, children, from = 'up', static_, wash}) => {
    const S = useS();
    const g = geo(s, !!title);
    let cur: PHL | null = null;
    hl.forEach(h => { if (S.on(h.at) && (h.until === undefined || !S.on(h.until))) cur = h; });
    const H = cur as PHL | null;
    const hp = H ? S.lin(H.at, 8) : 0;
    const body = (
      <div style={{position: 'relative', boxSizing: 'border-box', width: w, height: panelH(s, lines.length, !!title), borderRadius: 14, background: wash ? `${WASH}, #111318` : '#111318', border: `2px solid ${wash ? rgba(C.violet, 0.6) : C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', color: C.text}}>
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
/** A caption line, centred. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; children?: React.ReactNode}> = ({at, d = 0, y = 872, x = 100, w = 1720, c = C.text, s = 32, out, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="up" out={out}><T s={s} w={700} c={c} center>{children}</T></In>
);
/** Small grey source note ("file.rs" or "for example"). */
export const Note: React.FC<{x: number; y: number; at?: K; d?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, children}) => (
  <In at={at} d={d} x={x} y={y} from="fade"><div style={{fontFamily: MONO, fontSize: 19, color: C.dim, whiteSpace: 'nowrap'}}>{children}</div></In>
);
export const code = (t: React.ReactNode, c: string = C.violet) => <span style={{fontFamily: MONO, color: c, fontSize: '0.92em'}}>{t}</span>;


// ---------------------------------------------------------------- the lilac logic card and modifier tags
/** The lilac wash every logic function sits on (2-1 sweeps it in with linearGradientTint; elsewhere it is this CSS
    gradient, the same colours). */
export const WASH = `linear-gradient(100deg, ${rgba(C.violet, 0.30)} 0%, ${rgba(C.violet, 0.12)} 55%, ${rgba(C.violet, 0.05)} 100%)`;

/** A modifier tag clipped to a card's corner: open, opaque, prophetic, law (or blank). */
export const Tag: React.FC<{label: string; x: number; y: number; at?: K; d?: number; c?: string; o?: number; s?: number}> = ({label, x, y, at = 0, d = 0, c = C.violet, o = 1, s = 24}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d, {damping: 12, stiffness: 140});
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.5) * o, transform: `rotate(${(1 - p) * -12 + 4}deg) scale(${0.8 + 0.2 * p})`, transformOrigin: '0 50%'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: `${s * 0.22}px ${s * 0.6}px ${s * 0.22}px ${s * 0.4}px`, borderRadius: 8, background: rgba(c, 0.16), border: `2px solid ${c}`, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,0.35)'}}>
        <div style={{width: s * 0.36, height: s * 0.36, borderRadius: 99, background: C.bg, border: `2px solid ${c}`}} />
        {label || '\u00a0\u00a0\u00a0\u00a0'}
      </div>
    </div>
  );
};

export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, p))));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export {CL, interpolate};
