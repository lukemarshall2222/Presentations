// Part 7's world: a chess club. A cache line is a board (64 squares; on this laptop two boards hinged into a folding board),
// each core a table with copies, main memory the back room's cabinet of master boards, a coherence state a token beside a copy.
// Plus the assembly card, one per architecture.
import React from 'react';
import rough from 'roughjs';
import {C, FONT, MONO, HAND, rgba, useS, interpolate, CL, rnd} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';
import {TH} from './series';

export type K = string | number;
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number) => cl01((p - a) / (b - a));

/** Architecture tabs. */
export const ARCH = {x86: {c: '#d16ba5', t: 'x86-64'}, a8: {c: '#56c2e6', t: 'ARM64, first version'}, m4: {c: '#56c2e6', t: 'ARM64, this laptop'}} as const;
export type Arch = keyof typeof ARCH;
/** Ordering colours (as in the memory-ordering video). */
export const O = {rlx: '#9aa3b5', rel: '#ffbf5e', acq: '#5fd99a', sc: '#b39dff'};
/** Coherence tokens. */
export const TOK = {M: '#ff8a7a', E: '#4fd1c5', S: '#d8c49a', I: '#9aa3b5'} as const;
export type Tok = keyof typeof TOK;
/** The club's woods and brass. */
export const W = {walnut: '#6b4a2f', walnutD: '#46301e', walnutL: '#87603f', maple: '#d9b98a', mapleD: '#b8966a', brass: '#c9a24a', brassD: '#8a6a22', felt: '#24402f', room: '#1d1a17', ink: '#2b2118'};
export const CORAL = '#ff8a7a';

// ------------------------------------------------------------------ SVG basics
export const Sv: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; f?: string; i?: boolean; o?: number; ls?: number; rot?: number; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, a = 'middle', f = FONT, i, o = 1, ls, rot, children}) => (
    <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontStyle={i ? 'italic' : undefined} opacity={o} letterSpacing={ls} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
  );
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string}> = ({d, p, c, w = 5, o = 1, dash}) =>
  p <= 0 ? null : <path d={d} pathLength={1000} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash ?? '1000 1000'} strokeDashoffset={dash ? 0 : 1000 * (1 - Math.min(1, p))} />;
/** A plain label block in HTML. */
export const Lbl: React.FC<{x: number; y: number; w?: number; s?: number; c?: string; wt?: number; o?: number; center?: boolean; right?: boolean; mono?: boolean; i?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s = 30, c = C.text, wt = 600, o = 1, center, right, mono, i, style, children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, opacity: o, lineHeight: 1.25,
      textAlign: center ? 'center' : right ? 'right' : undefined, fontStyle: i ? 'italic' : undefined, ...style}}>{children}</div>
  );

// ------------------------------------------------------------------ the club's room
/** Dark club room: panelled wall, warm lamp pool. */
export const Room: React.FC<{lamp?: [number, number]; o?: number}> = ({lamp = [50, 35], o = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, background: W.room, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 3px, rgba(255,230,190,0.03) 3px 6px, transparent 6px 220px)'}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1100px 760px at ${lamp[0]}% ${lamp[1]}%, rgba(255,214,150,0.16), transparent 70%)`}} />
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.5) 100%)'}} />
  </div>
);

// ------------------------------------------------------------------ the board
export type Fill = {a: number; b: number; c: string; o?: number; label?: string};
/** One cache line as a chessboard: n squares (64, or 128 for the folding board: two 8x8 boards side by side with a brass hinge).
    Square k is at rank floor(k/8), file k%8; byte offsets drawn only with `nums`. `fills` colour byte ranges. */
export const Board: React.FC<{x: number; y: number; sq?: number; n?: 64 | 128; nums?: boolean; fills?: Fill[]; o?: number; unfold?: number; id: string; frame?: boolean; hingeGlow?: number; dim?: number}> =
  ({x, y, sq = 40, n = 64, nums, fills = [], o = 1, unfold = 1, id, frame = true, hingeGlow = 0, dim = 0}) => {
    const boards = n === 128 ? 2 : 1, bw = 8 * sq, gap = sq * 0.5;
    const cell = (k: number) => { const b = Math.floor(k / 64), r = Math.floor((k % 64) / 8), f = k % 8; return {cx: x + b * (bw + gap) + f * sq, cy: y + r * sq, b}; };
    return (
      <g opacity={o}>
        {Array.from({length: boards}, (_, b) => {
          const sx = b === 1 ? 1 - 0.0 : 1; const op = b === 1 ? unfold : 1;
          if (op <= 0) return null;
          const bx = x + b * (bw + gap);
          return <g key={b} opacity={op} transform={b === 1 ? `translate(${bx},${y}) scale(${Math.max(0.02, unfold)},1) translate(${-bx},${-y})` : undefined}>
            {frame ? <rect x={bx - sq * 0.28} y={y - sq * 0.28} width={bw + sq * 0.56} height={bw + sq * 0.56} rx={sq * 0.18} fill={W.walnutD} stroke={W.walnutL} strokeWidth={3} /> : null}
            {Array.from({length: 64}, (_, k) => { const r = Math.floor(k / 8), f = k % 8; const dark = (r + f) % 2 === 1;
              return <rect key={k} x={bx + f * sq} y={y + r * sq} width={sq} height={sq} fill={dark ? W.walnut : W.maple} />; })}
            <rect x={bx} y={y} width={bw} height={bw} fill="none" stroke={W.walnutD} strokeWidth={2} />
            {sx ? null : null}
          </g>;
        })}
        {fills.map((fl, i) => {
          const out: React.ReactNode[] = [];
          for (let k = fl.a; k < fl.b; k++) { const c = cell(k); if (c.b === 1 && unfold < 0.99) continue; out.push(<rect key={k} x={c.cx + 2} y={c.cy + 2} width={sq - 4} height={sq - 4} rx={4} fill={fl.c} opacity={fl.o ?? 0.92} />); }
          const c0 = cell(fl.a);
          return <g key={'f' + i}>{out}{fl.label ? <text x={c0.cx + 8} y={c0.cy + sq * 0.68} fontFamily={MONO} fontSize={Math.max(24, sq * 0.5)} fontWeight={700} fill={C.bg}>{fl.label}</text> : null}</g>;
        })}
        {nums ? Array.from({length: n}, (_, k) => { const c = cell(k); if (c.b === 1 && unfold < 0.99) return null; const dark = (Math.floor((k % 64) / 8) + k % 8) % 2 === 1;
          return <text key={'n' + k} x={c.cx + sq / 2} y={c.cy + sq * 0.64} textAnchor="middle" fontFamily={MONO} fontSize={Math.max(14, sq * 0.4)} fontWeight={700} fill={dark ? W.maple : W.walnutD} opacity={0.85}>{k}</text>; }) : null}
        {boards === 2 ? <g>
          {[0.18, 0.5, 0.82].map((t, i) => <rect key={i} x={x + bw + gap / 2 - sq * 0.22} y={y + bw * t - sq * 0.4} width={sq * 0.44} height={sq * 0.8} rx={4} fill={W.brass} stroke={W.brassD} strokeWidth={2} />)}
          {hingeGlow > 0 ? <rect x={x + bw + gap / 2 - sq * 0.5} y={y - sq * 0.3} width={sq} height={bw + sq * 0.6} rx={sq * 0.4} fill="none" stroke={C.gold} strokeWidth={6} opacity={hingeGlow} /> : null}
        </g> : null}
        {dim > 0 ? <rect x={x - sq * 0.3} y={y - sq * 0.3} width={boards * bw + (boards - 1) * gap + sq * 0.6} height={bw + sq * 0.6} fill="#000" opacity={dim} rx={sq * 0.2} /> : null}
      </g>
    );
  };
export const boardCell = (x: number, y: number, sq: number, k: number) => { const b = Math.floor(k / 64), r = Math.floor((k % 64) / 8), f = k % 8; return {x: x + b * (8 * sq + sq * 0.5) + f * sq, y: y + r * sq}; };

// ------------------------------------------------------------------ pieces
const PAWN = 'M-14,30 L14,30 L12,22 L6,18 C10,12 10,4 6,0 C12,-4 12,-16 0,-18 C-12,-16 -12,-4 -6,0 C-10,4 -10,12 -6,18 L-12,22 Z';
const ROOK = 'M-15,30 L15,30 L13,22 L9,18 L9,-6 L13,-10 L13,-20 L7,-20 L7,-15 L2,-15 L2,-20 L-2,-20 L-2,-15 L-7,-15 L-7,-20 L-13,-20 L-13,-10 L-9,-6 L-9,18 L-13,22 Z';
const KING = 'M-15,30 L15,30 L13,22 L8,18 C14,8 14,-6 4,-10 L4,-14 L9,-14 L9,-19 L4,-19 L4,-25 L-4,-25 L-4,-19 L-9,-19 L-9,-14 L-4,-14 L-4,-10 C-14,-6 -14,8 -8,18 L-13,22 Z';
const KNIGHT = 'M-15,30 L15,30 L13,22 L9,18 C12,4 10,-12 -2,-20 L-4,-24 L-8,-16 C-14,-12 -16,-4 -12,0 L-4,-4 L-8,8 L-12,22 Z';
export const PIECE = {pawn: PAWN, rook: ROOK, king: KING, knight: KNIGHT};
/** A chess piece silhouette, about 60 px tall at s = 1, centred on (x, y). */
export const Piece: React.FC<{x: number; y: number; s?: number; c?: string; kind?: keyof typeof PIECE; o?: number; rot?: number; stroke?: string}> = ({x, y, s = 1, c = '#efe6d2', kind = 'pawn', o = 1, rot = 0, stroke}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={31} rx={17} ry={4} fill="rgba(0,0,0,0.35)" />
    <path d={PIECE[kind]} fill={c} stroke={stroke ?? 'rgba(0,0,0,0.55)'} strokeWidth={2} strokeLinejoin="round" />
    <path d={PIECE[kind]} fill="url(#pieceShade)" opacity={0.35} />
  </g>
);
export const PieceDefs: React.FC = () => <defs><linearGradient id="pieceShade" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.5" /></linearGradient></defs>;

// ------------------------------------------------------------------ coherence token
/** A coherence token: a disc with its letter; I is a hollow ring. */
export const Token: React.FC<{x: number; y: number; t: Tok; r?: number; o?: number; pop?: number}> = ({x, y, t, r = 30, o = 1, pop = 1}) => (
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * pop})`} opacity={o}>
    <circle r={r} fill={t === 'I' ? 'none' : TOK[t]} stroke={t === 'I' ? TOK.I : 'rgba(0,0,0,0.4)'} strokeWidth={t === 'I' ? 6 : 2} />
    <text y={r * 0.38} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={r * 1.05} fill={t === 'I' ? TOK.I : C.bg}>{t}</text>
  </g>
);

// ------------------------------------------------------------------ a table, from above
/** A club table seen from above, with a board on it (64 squares, sq px each). Children are drawn on top. */
export const Table: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; lc?: string; o?: number; children?: React.ReactNode}> = ({x, y, w = 420, h = 300, label, lc = C.dim, o = 1, children}) => (
  <g opacity={o}>
    <rect x={x + 8} y={y + 12} width={w} height={h} rx={26} fill="rgba(0,0,0,0.45)" />
    <rect x={x} y={y} width={w} height={h} rx={26} fill={W.walnutL} stroke={W.walnutD} strokeWidth={4} />
    <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} rx={18} fill={W.felt} opacity={0.55} />
    {label ? <text x={x + w / 2} y={y + h + 44} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={700} fill={lc}>{label}</text> : null}
    {children}
  </g>
);

// ------------------------------------------------------------------ assembly card
/** Colour one assembly line: mnemonic blue, immediates gold, labels and comments dim. */
export const paintAsm = (l: string): React.ReactNode => {
  const t = l.trimStart(), ind = l.length - t.length;
  if (!t) return <span>{' '}</span>;
  if (/^[\w.]+:$/.test(t)) return <span style={{color: C.dim}}>{l}</span>;
  if (t.startsWith(';')) return <span style={{color: C.dim, fontStyle: 'italic'}}>{l}</span>;
  const m = /^(lock\s+)?(\S+)(.*)$/.exec(t)!;
  const rest = (m[3] || '').split(/(#-?\w+|\b\d+\b|\[[^\]]*\]|\bL\w+|\.L\w+)/g).map((p, i) => {
    if (!p) return null;
    if (/^#|^\d+$/.test(p)) return <span key={i} style={{color: C.gold}}>{p}</span>;
    if (/^\.?LBB/.test(p)) return <span key={i} style={{color: C.dim}}>{p}</span>;
    return <span key={i}>{p}</span>;
  });
  return <>{' '.repeat(ind)}{m[1] ? <span style={{color: C.violet, fontWeight: 700}}>{m[1]}</span> : null}<span style={{color: '#7fc4ff', fontWeight: 700}}>{m[2]}</span>{rest}</>;
};
type AHl = {line: number; at: K; d?: number; out?: K; c?: string};
/** An assembly card with its architecture tab. `under`: lines underlined (they differ from the card it's compared with). */
export const AsmCard: React.FC<{code: string; arch: Arch; x: number; y: number; w?: number; s?: number; at?: K; d?: number; out?: K; title?: string; hl?: AHl[]; under?: number[]; underAt?: K;
  lineAt?: (K | undefined)[]; dimLines?: number[]; dimAt?: K; skipLabel?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({code, arch, x, y, w, s = 30, at = 0, d = 0, out, title, hl = [], under = [], underAt, lineAt, dimLines = [], dimAt, skipLabel, style, children}) => {
    const S = useS();
    if (S.f < S.at(at, d)) return null;
    let L = code.split('\n'); if (skipLabel && /^_?\w+:$/.test(L[0])) L = L.slice(1);
    const sp = S.sp(at, d), o = out === undefined ? 1 : 1 - S.lin(out, 8);
    const lh = s * 1.42, pad = 24, tab = 50;
    const Wd = w ?? Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 2 * pad + 10);
    const H = tab + 2 * pad - 8 + L.length * lh;
    const A = ARCH[arch];
    return (
      <div style={{position: 'absolute', left: x, top: y, width: Wd, height: H, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 26}px)`, ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.code, border: `2px solid ${rgba(A.c, 0.5)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: tab, borderRadius: '16px 16px 0 0', background: rgba(A.c, 0.2), borderBottom: `3px solid ${A.c}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 20}}>
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: A.c}}>{A.t}</span>
          {arch === 'm4' ? <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.bg, background: C.text, borderRadius: 8, padding: '0 8px'}}>this laptop</span> : null}
          {title ? <span style={{fontFamily: monoStack(MONO), fontSize: 24, color: C.dim, marginLeft: 'auto', marginRight: 18}}>{title}</span> : null}
        </div>
        {hl.map((h, k) => {
          if (!S.on(h.at, h.d ?? 0)) return null;
          const p = S.ease(h.at, 10, h.d ?? 0) * (h.out === undefined ? 1 : 1 - S.lin(h.out, 8));
          return <div key={k} style={{position: 'absolute', left: 8, top: tab + pad - 4 + h.line * lh, width: (Wd - 16) * p, height: lh, background: rgba(h.c ?? C.gold, 0.18), borderLeft: `5px solid ${h.c ?? C.gold}`, borderRadius: 6}} />;
        })}
        {L.map((l, i) => {
          const la = lineAt?.[i];
          if (la !== undefined && !S.on(la)) return null;
          const lp = la === undefined ? 1 : S.sp(la);
          const dm = dimLines.includes(i) ? (dimAt === undefined ? 1 : S.lin(dimAt, 10)) : 0;
          const un = under.includes(i) ? (underAt === undefined ? 1 : S.ease(underAt, 14)) : 0;
          return <div key={i} style={{position: 'absolute', left: pad, top: tab + pad - 4 + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident,
            opacity: Math.min(1, lp * 1.5) * (1 - 0.65 * dm), transform: la === undefined ? undefined : `translateX(${(1 - lp) * -22}px)`}}>
            {paintAsm(l)}
            {un > 0 ? <div style={{position: 'absolute', left: 0, bottom: 4, height: 4, width: `${100 * un}%`, background: C.gold, borderRadius: 2}} /> : null}
          </div>;
        })}
        {children}
      </div>
    );
  };
export const asmGeom = (x: number, y: number, s = 30) => ({lineY: (i: number) => y + 50 + 24 - 4 + (i + 0.5) * s * 1.42, lineTop: (i: number) => y + 50 + 24 - 4 + i * s * 1.42, lh: s * 1.42, colX: (c: number) => x + 24 + c * s * 0.6});

/** A short Rust fragment in mono with syntax colour (for labels and grid cells). */
export const RustBit: React.FC<{t: string; s?: number}> = ({t, s = 28}) => <span style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>{paintRust(t)}</span>;

// ------------------------------------------------------------------ Rough.js
export const gen = rough.generator();
type Drawable = ReturnType<typeof gen.rectangle>;
/** Draws a Rough.js shape. t 0..1 draws the outline on; ft fills the shading in (defaults to t). */
export const RP: React.FC<{d: Drawable; t?: number; ft?: number; o?: number}> = ({d, t = 1, ft = t, o = 1}) => {
  const ps = gen.toPaths(d);
  return <g opacity={o}>{ps.map((p, i) => {
    const outline = i === ps.length - 1 && p.stroke === d.options.stroke, u = outline ? t : ft;
    if (u <= 0) return null;
    return <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray={u >= 1 ? undefined : '1 1'} strokeDashoffset={u >= 1 ? undefined : 1 - u} strokeLinecap="round" strokeLinejoin="round" />;
  })}</g>;
};
/** add_ten as shown on screen (its attribute trimmed). */
export const ADD_TEN_RS = 'pub fn add_ten(num: &mut i32) {\n    *num += 10;\n}';
/** Body lines of an assembly listing (the function label dropped). */
export const body = (a: string) => a.split('\n').slice(1).join('\n');

/** "Measured" badge text used across the video. */
export const MEAS = 'measured on one ARM64 laptop, rustc 1.98.1';
export const X86NOTE = 'x86-64: compiled, not run';

export {C, FONT, MONO, HAND, rgba, useS, interpolate, CL, TH, R, monoStack, rnd};
