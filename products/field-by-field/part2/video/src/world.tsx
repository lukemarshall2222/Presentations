// Old Code, New Compiler's world: a dictionary publisher. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {R, monoStack} from './palette';
import {ADV, LH} from './rustkit';

export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
/** A value that travels through [frame, value] knots with eased moves. */
export const path = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

/** Edition colours, fixed for every drawing. */
export const YEARS = [2015, 2018, 2021, 2024] as const;
export const ED: Record<number, string> = {2015: C.slate, 2018: C.blue, 2021: C.teal, 2024: C.gold};
export const GILT = '#f0cf86', GILT_D = '#9c7a34', PAPER = '#efe7d3', PAPER2 = '#dccfb0', INK = '#2a2621', INK2 = '#6f6553', WOOD = '#6b4a31', WOOD_D = '#3d2a1c', WOOD_L = '#93694a', BRASS = '#d4a64e';

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);

/** Word-wrap one long line of output for display (the text itself is unchanged). */
export const wrap = (s: string, n: number, indent = '') => {
  const out: string[] = []; let cur = '';
  for (const w of s.split(' ')) { if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = indent + w; } else cur = cur ? cur + ' ' + w : w; }
  if (cur) out.push(cur);
  return out.join('\n');
};

// ---------------------------------------------------------------------------------------- books
/** One bound volume standing on a shelf, spine to us. (x, y) is its bottom-left corner. */
export const Volume: React.FC<{x: number; y: number; w?: number; h?: number; year: number; glow?: number; dim?: number; title?: boolean; tilt?: number}> = ({x, y, w = 150, h = 300, year, glow = 0, dim = 0, title = true, tilt = 0}) => {
  const id = useUid();
  const c = mix(ED[year], '#16181d', 0.28 + 0.4 * dim);
  const bands = [0.1, 0.17, 0.8, 0.88];
  return (
    <g transform={`rotate(${tilt} ${x + w / 2} ${y})`}>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={dk(c, 0.55)} /><stop offset="0.16" stopColor={dk(c, 0.2)} /><stop offset="0.42" stopColor={lt(c, 0.12 + 0.25 * glow)} />
          <stop offset="0.62" stopColor={dk(c, 0.08)} /><stop offset="0.9" stopColor={dk(c, 0.45)} /><stop offset="1" stopColor={dk(c, 0.65)} />
        </linearGradient>
      </defs>
      <ellipse cx={x + w / 2} cy={y + 2} rx={w * 0.58} ry={8} fill="#000" opacity={0.45} />
      <rect x={x} y={y - h} width={w} height={h} rx={9} fill={`url(#${id})`} />
      {/* head and tail caps, rounded over the page block */}
      <path d={`M${x + 4},${y - h + 10} Q${x + w / 2},${y - h - 8} ${x + w - 4},${y - h + 10}`} fill="none" stroke={lt(c, 0.25)} strokeWidth={4} opacity={0.6} />
      <path d={`M${x + 4},${y - 8} Q${x + w / 2},${y + 6} ${x + w - 4},${y - 8}`} fill="none" stroke={dk(c, 0.6)} strokeWidth={4} opacity={0.7} />
      {bands.map((b, i) => <g key={i}><rect x={x} y={y - h + h * b} width={w} height={9} fill={dk(c, 0.4)} /><rect x={x + 6} y={y - h + h * b - 2} width={w - 12} height={2.5} fill={lt(c, 0.35)} opacity={0.55} /></g>)}
      {/* lettering pieces: the title and the year, gilt on dark leather */}
      {title ? <><rect x={x + 12} y={y - h + h * 0.24} width={w - 24} height={h * 0.13} rx={4} fill={dk(c, 0.62)} stroke={GILT_D} strokeWidth={2} />
        <Tx x={x + w / 2} y={y - h + h * 0.24 + h * 0.092} s={Math.min(w * 0.17, h * 0.07)} c={GILT} ls={2}>RUST</Tx></> : null}
      <rect x={x + 12} y={y - h + h * 0.5} width={w - 24} height={h * 0.17} rx={4} fill={dk(c, 0.62)} stroke={GILT_D} strokeWidth={2} />
      <Tx x={x + w / 2} y={y - h + h * 0.5 + h * 0.12} s={Math.min(w * 0.27, h * 0.11)} c={GILT} w={800}>{year}</Tx>
      {glow > 0 ? <rect x={x - 3} y={y - h - 3} width={w + 6} height={h + 6} rx={11} fill="none" stroke={lt(ED[year], 0.3)} strokeWidth={5} opacity={glow} /> : null}
    </g>
  );
};

export type Vol = {x: number; y: number; w: number; h: number; cx: number; top: number; year: number};
/** Where the four volumes stand on a shelf whose top surface is at y, starting at x. */
export const shelfGeom = (x: number, y: number, s = 1): Vol[] => YEARS.map((year, i) => {
  const w = 150 * s, h = 300 * s, vx = x + 40 * s + i * (w + 28 * s);
  return {x: vx, y, w, h, cx: vx + w / 2, top: y - h, year};
});
export const shelfWidth = (s = 1) => 80 * s + 4 * 150 * s + 3 * 28 * s;

/** The plank and its brackets. */
export const Plank: React.FC<{x: number; y: number; w: number; s?: number; light?: number}> = ({x, y, w, s = 1, light = 1}) => {
  const id = useUid();
  const L = (c: string) => mix('#0d0d10', c, 0.35 + 0.65 * light);
  return (
    <g>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={L(WOOD_L)} /><stop offset="1" stopColor={L(WOOD)} /></linearGradient></defs>
      {[0.12, 0.88].map(f => <path key={f} d={`M${x + w * f - 14 * s},${y + 34 * s} h${28 * s} l-6,${70 * s} h${-16 * s} z`} fill={L(WOOD_D)} />)}
      <path d={`M${x - 10 * s},${y} L${x + w + 10 * s},${y} L${x + w},${y - 14 * s} L${x},${y - 14 * s} Z`} fill={L(WOOD_L)} opacity={0.9} />
      <rect x={x - 10 * s} y={y} width={w + 20 * s} height={36 * s} rx={4} fill={`url(#${id})`} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${x + 10 * s + rnd('pg' + i) * w * 0.8},${y + 8 * s + i * 4 * s} q${60 * s},${-3 * s} ${140 * s},0`} stroke={L(WOOD_D)} strokeWidth={2} fill="none" opacity={0.5} />)}
      <rect x={x - 10 * s} y={y + 36 * s} width={w + 20 * s} height={6 * s} fill="#000" opacity={0.35} />
    </g>
  );
};

/** The paper bookmark: a slip carrying a line, written up its length. ins 0..1: how far it sits inside the volume below. */
export const BOOKMARK_L = 250, BOOKMARK_W = 40;
export const Bookmark: React.FC<{cx: number; top: number; s?: number; text?: string; o?: number; tilt?: number; color?: string}> = ({cx, top, s = 1, text = '', o = 1, tilt = 0, color}) => {
  const w = BOOKMARK_W * s, L = BOOKMARK_L * s;
  return (
    <g opacity={o} transform={`rotate(${tilt} ${cx} ${top + L})`}>
      <path d={`M${cx - w / 2 + 3},${top + L} L${cx - w / 2},${top + 8} q${w / 4},${-10} ${w / 2},-4 q${w / 4},${6} ${w / 2},-2 L${cx + w / 2 - 3},${top + L} Z`} fill={PAPER} stroke={PAPER2} strokeWidth={2} />
      <path d={`M${cx - w / 2 + 2},${top + 30} L${cx - w / 2 + 2},${top + L}`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />
      {color ? <rect x={cx - w / 2 + 6} y={top + 10} width={w - 12} height={10} rx={3} fill={color} opacity={0.85} /> : null}
      {text ? <text transform={`translate(${cx + 7 * s},${top + 26 * s}) rotate(90)`} fontFamily={mono} fontSize={19 * s} fontWeight={700} fill={INK} style={{whiteSpace: 'pre'}}>{text}</text> : null}
    </g>
  );
};
/** Where the bookmark's top sits when it is in volume v (depth 1) or lifted clear above the shelf (depth 0). */
export const bookmarkTop = (v: Vol, depth: number, s = 1) => lerp(v.top - BOOKMARK_L * s - 26 * s, v.top - 92 * s, depth);

/** A hanging reading lamp: a cord from above, a brass-trimmed green shade, and a cone of light. */
export const Lamp: React.FC<{x: number; y: number; on?: number; swing?: number; cone?: number; color?: string; cord?: number; reach?: number; spread?: number}> = ({x, y, on = 1, swing = 0, color = '#ffe2a6', cord = 300, reach = 520, spread = 260}) => {
  const id = useUid();
  return (
    <g transform={`rotate(${swing} ${x} ${y - cord})`}>
      <defs>
        <linearGradient id={id + 'c'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity={0.55 * on} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient>
        <linearGradient id={id + 's'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#123a2c" /><stop offset="0.45" stopColor="#2f7a5b" /><stop offset="1" stopColor="#0d2a20" /></linearGradient>
      </defs>
      {on > 0 ? <path d={`M${x - 46},${y + 34} L${x + 46},${y + 34} L${x + spread},${y + 34 + reach} L${x - spread},${y + 34 + reach} Z`} fill={`url(#${id}c)`} /> : null}
      <path d={`M${x},${y - cord} V${y - 30}`} stroke="#2b2f38" strokeWidth={4} />
      <rect x={x - 9} y={y - 34} width={18} height={14} rx={3} fill={BRASS} />
      <path d={`M${x - 24},${y - 20} C${x - 40},${y + 10} ${x - 52},${y + 20} ${x - 58},${y + 34} L${x + 58},${y + 34} C${x + 52},${y + 20} ${x + 40},${y + 10} ${x + 24},${y - 20} Z`} fill={`url(#${id}s)`} stroke={BRASS} strokeWidth={3} />
      <path d={`M${x - 60},${y + 34} L${x + 60},${y + 34}`} stroke={BRASS} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={x} cy={y + 38} rx={42} ry={7} fill={mix('#3a3324', '#fff6dc', on)} />
    </g>
  );
};

/** An open dictionary seen from above: two pages, a gutter, a running head; entries are HTML laid over it. */
export const OpenBook: React.FC<{x: number; y: number; w: number; h: number; year: number; head?: string; left?: React.ReactNode; right?: React.ReactNode; light?: number}> = ({x, y, w, h, year, head = 'A', left, right, light = 1}) => {
  const id = useUid();
  const c = ED[year];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <svg width={w + 40} height={h + 40} style={{position: 'absolute', left: -20, top: -14, overflow: 'visible'}}>
        <defs>
          <linearGradient id={id + 'l'} x1="0" x2="1"><stop offset="0" stopColor={mix(PAPER2, '#000', 0.08)} /><stop offset="0.05" stopColor={PAPER} /><stop offset="0.93" stopColor={PAPER} /><stop offset="1" stopColor={mix(PAPER2, '#000', 0.3)} /></linearGradient>
          <linearGradient id={id + 'r'} x1="0" x2="1"><stop offset="0" stopColor={mix(PAPER2, '#000', 0.3)} /><stop offset="0.07" stopColor={PAPER} /><stop offset="0.95" stopColor={PAPER} /><stop offset="1" stopColor={mix(PAPER2, '#000', 0.08)} /></linearGradient>
        </defs>
        {/* the cover, edition coloured, showing round the pages */}
        <rect x={6} y={10} width={w + 28} height={h + 16} rx={10} fill={dk(c, 0.35)} />
        <rect x={6} y={h + 18} width={w + 28} height={8} rx={4} fill={dk(c, 0.6)} />
        {/* page block edges */}
        {[0, 1, 2].map(k => <path key={k} d={`M${20 - k * 3},${16 + k * 3} L${20 - k * 3},${h + 14 + k * 2} M${w + 20 + k * 3},${16 + k * 3} L${w + 20 + k * 3},${h + 14 + k * 2}`} stroke={PAPER2} strokeWidth={2} />)}
        <path d={`M20,16 Q${20 + w / 4},6 ${20 + w / 2},20 L${20 + w / 2},${h + 16} Q${20 + w / 4},${h + 4} 20,${h + 14} Z`} fill={`url(#${id}l)`} />
        <path d={`M${20 + w / 2},20 Q${20 + w * 3 / 4},6 ${20 + w},16 L${20 + w},${h + 14} Q${20 + w * 3 / 4},${h + 4} ${20 + w / 2},${h + 16} Z`} fill={`url(#${id}r)`} />
        <path d={`M${20 + w / 2},20 L${20 + w / 2},${h + 16}`} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />
        <rect x={16} y={6} width={w + 8} height={h + 20} fill="#000" opacity={0.5 * (1 - light)} />
      </svg>
      <div style={{position: 'absolute', left: 26, top: 8, width: w / 2 - 50, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: INK2, letterSpacing: 2, opacity: 0.4 + 0.6 * light}}>{head}</div>
      <div style={{position: 'absolute', left: w / 2 + 24, top: 8, width: w / 2 - 64, textAlign: 'right', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: dk(c, 0.2), letterSpacing: 1, opacity: 0.4 + 0.6 * light}}>Rust · {year}</div>
      <div style={{position: 'absolute', left: 26, top: 40, width: w / 2 - 52, opacity: 0.35 + 0.65 * light}}>{left}</div>
      <div style={{position: 'absolute', left: w / 2 + 24, top: 40, width: w / 2 - 52, opacity: 0.35 + 0.65 * light}}>{right}</div>
    </div>
  );
};
/** A dictionary entry: bold headword, then plain body type. */
export const Entry: React.FC<{hw?: React.ReactNode; s?: number; children?: React.ReactNode; o?: number; style?: React.CSSProperties}> = ({hw, s = 22, children, o = 1, style}) => (
  <div style={{fontFamily: FONT, fontSize: s, lineHeight: 1.32, color: INK, marginBottom: 8, opacity: o, ...style}}>
    {hw ? <span style={{fontFamily: mono, fontWeight: 700, fontSize: s * 1.08}}>{hw} </span> : null}<span style={{fontWeight: 500}}>{children}</span>
  </div>
);
/** Grey lines standing for text nobody needs to read. */
export const Greek: React.FC<{n: number; seed: string; w?: number; gap?: number}> = ({n, seed, w = 100, gap = 14}) => (
  <div>{Array.from({length: n}, (_, i) => <div key={i} style={{height: 7, borderRadius: 4, background: rgba(INK2, 0.35), width: `${w * (0.55 + 0.45 * rnd(seed + i))}%`, marginBottom: gap}} />)}</div>
);

// ---------------------------------------------------------------------------------------- code with moving parts
/** Rust token colours, edition-aware: async/await/dyn are plain names in 2015; try and gen are reserved from 2018 / 2024. */
const KW = new Set(['as', 'break', 'const', 'continue', 'crate', 'else', 'enum', 'extern', 'fn', 'for', 'if', 'impl', 'in',
  'let', 'loop', 'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return', 'self', 'static', 'struct', 'super', 'trait', 'type',
  'unsafe', 'use', 'where', 'while']);
const PRIM = new Set(['i8', 'i16', 'i32', 'i64', 'u8', 'u16', 'u32', 'u64', 'usize', 'f32', 'f64', 'bool', 'char', 'str', 'Self', 'String']);
export const isKw = (id: string, ed: number) => KW.has(id) || (ed >= 2018 && ['async', 'await', 'dyn', 'try'].includes(id)) || (ed >= 2024 && id === 'gen');
const TOKR = /(\/\/.*$)|("(?:\\.|[^"\\])*"?)|(r#)|(\b\d[\d_]*(?:\.\d[\d_]*)?(?:u8|u32|f64)?\b)|([A-Za-z_]\w*)|(\s+)|(.)/g;
export type Tok = {t: string; col: number; c: string; kind: 'kw' | 'raw' | 'id' | 'fn' | 'type' | 'val' | 'str' | 'p' | 'ws' | 'com'};
/** Split a line into coloured tokens, columns included. A raw prefix r# is its own token, in its name's colour. */
export function tokens(line: string, ed = 2024): Tok[] {
  const out: Tok[] = []; let m: RegExpExecArray | null;
  TOKR.lastIndex = 0;
  while ((m = TOKR.exec(line))) {
    const [t, com, str, raw, num, id, ws] = m, col = m.index;
    if (com) out.push({t, col, c: R.comment, kind: 'com'});
    else if (str) out.push({t, col, c: R.str, kind: 'str'});
    else if (raw) out.push({t, col, c: R.fn, kind: 'raw'});
    else if (num) out.push({t, col, c: R.val, kind: 'val'});
    else if (id) {
      const rest = line.slice(TOKR.lastIndex), before = line.slice(0, col);
      const rawd = before.endsWith('r#');
      let c: string = R.ident, kind: Tok['kind'] = 'id';
      if (id === 'true' || id === 'false') { c = R.val; kind = 'val'; }
      else if (!rawd && isKw(id, ed)) { c = R.kw; kind = 'kw'; }
      else if (PRIM.has(id) || /^[A-Z]/.test(id)) { c = R.type; kind = 'type'; }
      else if (/^\s*\(/.test(rest) || /^!(?!=)/.test(rest) || /\bfn\s+(r#)?$/.test(before)) { c = R.fn; kind = 'fn'; }
      out.push({t, col, c, kind});
      if (rawd && out.length > 1 && out[out.length - 2].kind === 'raw') out[out.length - 2].c = c;
    } else if (ws) out.push({t, col, c: R.ident, kind: 'ws'});
    else out.push({t, col, c: R.punct, kind: 'p'});
  }
  return out;
}

/** A piece of a line that comes in (p 0 to 1) or goes out (p 1 to 0): its width follows p, so the rest of the line moves. */
export type Ins = {line: number; col: number; len: number; p: number; show?: number; color?: string; glow?: number};
export type TokStyle = (line: number, tok: Tok) => React.CSSProperties | undefined;
const PAD_X = 32, PAD_Y = 22, TAB_H = 46;
/** Column x on a Code card, after the partly open insertions to its left on that line. */
export const codeX = (x: number, s: number, ins: Ins[], line: number, col: number) =>
  x + PAD_X + s * ADV * (col - ins.filter(n => n.line === line && n.col < col).reduce((a, n) => a + n.len * (1 - n.p), 0));
export const codeY = (y: number, s: number, line: number, title?: string) => y + (title ? TAB_H : 0) + PAD_Y + line * s * LH;

/** A code card like RustCard, drawn token by token so single words can change colour and pieces can open and close. */
export const Code: React.FC<{code: string; x: number; y: number; w?: number; h?: number; s?: number; ed?: number; title?: string; ins?: Ins[]; tok?: TokStyle; border?: string; o?: number; lineO?: (i: number) => number; style?: React.CSSProperties; children?: React.ReactNode; bg?: string}> = ({code, x, y, w, h, s = 30, ed = 2024, title, ins = [], tok, border = C.violet, o = 1, lineO, style, children, bg}) => {
  const L = code.split('\n');
  const W = w ?? Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8);
  const head = title ? TAB_H : 0;
  const H = h ?? head + 2 * PAD_Y + L.length * s * LH;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: o, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: bg ?? R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {title ? <div style={{position: 'absolute', left: PAD_X, top: 10, fontFamily: MONO, fontSize: 22, color: C.dim}}>{title}</div> : null}
      {L.map((l, i) => {
        const T = tokens(l, ed);
        const here = ins.filter(n => n.line === i);
        // split tokens at insertion edges
        const pieces: {t: string; col: number; tk: Tok; n?: Ins}[] = [];
        for (const tk of T) {
          let c0 = tk.col;
          const cuts = here.flatMap(n => [n.col, n.col + n.len]).filter(c => c > tk.col && c < tk.col + tk.t.length).sort((a, b) => a - b);
          for (const c of [...cuts, tk.col + tk.t.length]) { const n = here.find(q => c0 >= q.col && c0 < q.col + q.len); pieces.push({t: tk.t.slice(c0 - tk.col, c - tk.col), col: c0, tk, n}); c0 = c; }
        }
        return (
          <div key={i} style={{position: 'absolute', left: PAD_X, top: head + PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: lineO ? lineO(i) : 1}}>
            {pieces.map((pc, k) => {
              const st = tok?.(i, pc.tk) ?? {};
              if (pc.n) {
                const n = pc.n;
                return <span key={k} style={{display: 'inline-block', width: pc.t.length * s * ADV * n.p, overflow: 'visible', verticalAlign: 'top', height: s * LH}}>
                  <span style={{color: n.color ?? pc.tk.c, opacity: n.show ?? n.p, textShadow: n.glow ? `0 0 ${18 * n.glow}px ${n.color ?? pc.tk.c}` : undefined, ...st}}>{pc.t}</span></span>;
              }
              return <span key={k} style={{color: pc.tk.c, ...st}}>{pc.t}</span>;
            })}
          </div>
        );
      })}
      {children}
    </div>
  );
};

/** A plain TOML card (Cargo.toml): keys blue, strings soft gold, tables dim. */
export const Toml: React.FC<{lines: string[]; x: number; y: number; w?: number; s?: number; o?: number; lineStyle?: (i: number) => React.CSSProperties | undefined; children?: React.ReactNode; title?: string}> = ({lines, x, y, w, s = 28, o = 1, lineStyle, children, title = 'Cargo.toml'}) => {
  const W = w ?? Math.round(Math.max(...lines.map(l => l.length)) * s * ADV + 2 * PAD_X + 8);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: TAB_H + 2 * PAD_Y + lines.length * s * LH, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.orange, 0.45)}`, borderTop: `5px solid ${C.orange}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      <div style={{position: 'absolute', left: PAD_X, top: 10, fontFamily: MONO, fontSize: 22, color: C.dim}}>{title}</div>
      {lines.map((l, i) => {
        const m = /^(\w+)( = )(.*)$/.exec(l);
        return <div key={i} style={{position: 'absolute', left: PAD_X, top: TAB_H + PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.dim, ...(lineStyle?.(i) ?? {})}}>
          {m ? <><span style={{color: C.blue}}>{m[1]}</span><span style={{color: R.punct}}>{m[2]}</span><span style={{color: R.str}}>{m[3]}</span></> : l}
        </div>;
      })}
      {children}
    </div>
  );
};
export const tomlY = (y: number, s: number, i: number) => y + TAB_H + PAD_Y + i * s * LH;

// ---------------------------------------------------------------------------------------- small things
/** A save point on the version-control strip. */
export const SavePoint: React.FC<{x: number; y: number; hollow?: boolean; c?: string; r?: number; pulse?: number}> = ({x, y, hollow, c = C.green, r = 20, pulse = 0}) => (
  <g>
    {pulse > 0 ? <circle cx={x} cy={y} r={r + 10 + 14 * pulse} fill="none" stroke={c} strokeWidth={3} opacity={1 - pulse} /> : null}
    <circle cx={x} cy={y + 3} r={r} fill="#000" opacity={0.35} />
    <circle cx={x} cy={y} r={r} fill={hollow ? C.bg : c} stroke={c} strokeWidth={hollow ? 5 : 3} strokeDasharray={hollow ? '7 6' : undefined} />
    {hollow ? null : <circle cx={x - r * 0.3} cy={y - r * 0.32} r={r * 0.3} fill="#fff" opacity={0.35} />}
  </g>
);

/** A brass name plate with a short engraved column. */
export const Plate: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; o?: number}> = ({x, y, w, h, children, o = 1}) => {
  const id = useUid();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
        <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#e7c374" /><stop offset="0.5" stopColor="#b98d3c" /><stop offset="1" stopColor="#8a6424" /></linearGradient></defs>
        <rect x={0} y={0} width={w} height={h} rx={14} fill={`url(#${id})`} />
        <rect x={8} y={8} width={w - 16} height={h - 16} rx={9} fill="none" stroke="#5e4216" strokeWidth={3} opacity={0.6} />
        {[[22, 22], [w - 22, 22], [22, h - 22], [w - 22, h - 22]].map(([cx, cy], i) => <g key={i}><circle cx={cx} cy={cy} r={8} fill="#6b4c1b" /><path d={`M${cx - 5},${cy - 2} l10,4`} stroke="#e7c374" strokeWidth={2.5} /></g>)}
      </svg>
      <div style={{position: 'absolute', inset: 0}}>{children}</div>
    </div>
  );
};
