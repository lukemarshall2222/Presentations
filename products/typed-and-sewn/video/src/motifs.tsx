// Recurring pieces of Turn and Sew:
//   the quilt engine (a port of scratchpad ch8chk/quilt.py: turn, sew, unturn, pile on a list of rows)
//   Piece / QuiltView  the arcs and bands squares with their dot, drawn as the source draws them
//   Tree               an expression tree whose nodes can carry quilts or labels
//   Arches             binding lines: arches above mono text from a binding to its bound occurrences
//   Listing (ML), Fx, Illus, Quote
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- colours
export const ARCS = C.gold, BANDS = C.teal, DOT = C.red, SEAM = '#f4ecd6', TYP = C.violet, VAL = C.blue;
export const FABRIC = '#1a2240';

// ---------------------------------------------------------------- the quilt engine
export type Dir = 'ne' | 'se' | 'sw' | 'nw';
export type Square = [('arcs' | 'bands'), Dir];
export type Quilt = Square[][]; // a list of rows, as in ML
const DIRS: Dir[] = ['ne', 'se', 'sw', 'nw']; // clockwise
export const qa: Quilt = [[['arcs', 'ne']]];
export const qb: Quilt = [[['bands', 'ne']]];
export const turn = (q: Quilt): Quilt => {
  const h = q.length, w = q[0].length;
  return Array.from({length: w}, (_, i) => Array.from({length: h}, (_, j) => {
    const s = q[h - 1 - j][i];
    return [s[0], DIRS[(DIRS.indexOf(s[1]) + 1) % 4]] as Square;
  }));
};
export const sew = (x: Quilt, y: Quilt): Quilt => {
  if (x.length !== y.length) throw new Error('sew needs equal heights');
  return x.map((r, i) => [...r, ...y[i]]);
};
export const unturn = (x: Quilt) => turn(turn(turn(x)));
export const pile = (x: Quilt, y: Quilt) => unturn(sew(turn(y), turn(x)));
/** The quilts of the running examples, all computed. */
export const Q = (() => {
  const aa = pile(qa, turn(turn(qa))), bb = pile(unturn(qb), turn(qb));
  const p = sew(bb, aa), q = sew(aa, bb);
  return {
    a: qa, b: qb, tb: turn(qb), ttb: turn(turn(qb)), ub: unturn(qb),
    fig83: sew(turn(turn(qb)), qa),
    fig84: pile(unturn(qb), turn(qb)),
    aa, bb, p, q, big: pile(p, q),
    sab: sew(qa, qb), fig89: pile(sew(qa, qb), turn(turn(sew(qa, qb)))),
  };
})();
/** quilt1 and quilt2: the ML program's two quilts, computed exactly as its code builds them. */
export const Q2 = (() => {
  const aa = pile(qa, turn(turn(qa))), bb = pile(unturn(qb), turn(qb));
  const slice = pile(sew(bb, aa), sew(aa, bb));
  const quilt1 = sew(sew(slice, slice), slice);
  const bb2 = pile(turn(qb), unturn(qb)), ba = pile(unturn(qb), turn(qa));
  const c_nw = sew(bb2, ba), c_ne = turn(c_nw), c_se = turn(turn(c_nw)), c_sw = unturn(c_nw);
  const p = pile(turn(qa), unturn(qa)), q = pile(turn(turn(qa)), qa);
  const top = sew(sew(c_nw, p), sew(q, c_ne)), bot = sew(sew(c_sw, q), sew(p, c_se));
  return {slice, quilt1, quilt2: pile(top, bot), c_nw, c_ne, c_se, c_sw, p, q};
})();
/** The ML program's text encoding: each square as two 3-character strings. */
export const ENCODE: Record<string, [string, string]> = {
  'arcs,ne': ['~~~', '  *'], 'arcs,se': ['  *', '~~~'], 'arcs,sw': ['*  ', '~~~'], 'arcs,nw': ['~~~', '*  '],
  'bands,ne': ['\\\\\\', '  \\'], 'bands,se': ['  /', '///'], 'bands,sw': ['\\  ', '\\\\\\'], 'bands,nw': ['///', '/  '],
};
/** show: the lines ML prints for a quilt (two per row). */
export const showLines = (q: Quilt) => q.flatMap(r => [0, 1].map(i => r.map(sq => ENCODE[sq[0] + ',' + sq[1]][i]).join('')));
/** ML text of a quilt value, e.g. [[(arcs,ne),(bands,ne)]] */
export const mlText = (q: Quilt) => '[' + q.map(r => '[' + r.map(s => `(${s[0]},${s[1]})`).join(',') + ']').join(',') + ']';
const ROT: Record<Dir, number> = {ne: 0, se: 90, sw: 180, nw: 270};

/** One square piece of side s at (x, y) (top-left), drawn in its canonical north-east form and rotated by its direction.
    rot overrides the rotation (degrees) for animating a turn. o fades it. */
export const Piece: React.FC<{x: number; y: number; s?: number; sq: Square; rot?: number; o?: number; dot?: boolean; weave?: number}> = ({x, y, s = 80, sq, rot, o = 1, dot = true, weave = 0}) => {
  const r = rot ?? ROT[sq[1]];
  const col = sq[0] === 'arcs' ? ARCS : BANDS;
  const id = `clip${Math.round(x)}_${Math.round(y)}_${sq[0]}`;
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible', transform: `rotate(${r}deg)`, transformOrigin: '50% 50%'}}>
      <defs><clipPath id={id}><rect x={0} y={0} width={100} height={100} /></clipPath></defs>
      <rect x={0} y={0} width={100} height={100} fill={FABRIC} stroke={SEAM} strokeWidth={3} />
      {weave > 0 ? (
        <g opacity={weave * 0.35}>
          {Array.from({length: 10}, (_, i) => <line key={'h' + i} x1={0} y1={5 + i * 10} x2={100} y2={5 + i * 10} stroke={SEAM} strokeWidth={1.2} strokeDasharray="4 3" />)}
          {Array.from({length: 10}, (_, i) => <line key={'v' + i} x1={5 + i * 10} y1={0} x2={5 + i * 10} y2={100} stroke={SEAM} strokeWidth={1.2} strokeDasharray="3 4" />)}
        </g>
      ) : null}
      <g clipPath={`url(#${id})`} fill="none" stroke={col} strokeWidth={4}>
        {sq[0] === 'arcs' ? (
          <>
            <path d="M0,0 A100,100 0 0 1 100,100" />
            <path d="M56.8,0 A115,115 0 0 1 100,43.2" strokeWidth={3} />
            <path d="M83,0 A130,130 0 0 1 100,17" strokeWidth={3} />
          </>
        ) : (
          <>
            <line x1={0} y1={0} x2={100} y2={100} />
            <line x1={25} y1={0} x2={100} y2={75} strokeWidth={3} />
            <line x1={50} y1={0} x2={100} y2={50} strokeWidth={3} />
          </>
        )}
      </g>
      {dot ? <circle cx={98} cy={2} r={7} fill={DOT} /> : null}
    </svg>
  );
};

/** A whole quilt at (x, y), square size s. gap > 0 separates the squares (for showing structure). */
export const QuiltView: React.FC<{x: number; y: number; q: Quilt; s?: number; gap?: number; o?: number; weave?: number; label?: React.ReactNode; labelBelow?: boolean}> = ({x, y, q, s = 80, gap = 0, o = 1, weave = 0, label, labelBelow = true}) => {
  const h = q.length, w = q[0].length;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w * s + (w - 1) * gap, height: h * s + (h - 1) * gap, opacity: o}}>
      {q.map((row, i) => row.map((sq, j) => <Piece key={i + '_' + j} x={j * (s + gap)} y={i * (s + gap)} s={s} sq={sq} weave={weave} />))}
      {label ? <div style={{position: 'absolute', left: -60, right: -60, top: labelBelow ? h * s + (h - 1) * gap + 10 : -40, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{label}</div> : null}
    </div>
  );
};
export const qSize = (q: Quilt, s = 80, gap = 0) => ({w: q[0].length * s + (q[0].length - 1) * gap, h: q.length * s + (q.length - 1) * gap});

// ---------------------------------------------------------------- expression trees
export type TNode = {id: string; label: React.ReactNode; x: number; y: number; kids?: string[]; c?: string};
/** Draws an expression tree from positioned nodes. show(id) gives each node's visibility (0..1). */
export const Tree: React.FC<{nodes: TNode[]; show?: (id: string) => number; s?: number; w?: number}> = ({nodes, show = () => 1, s = 26, w = 150}) => {
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  return (
    <>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {nodes.flatMap(n => (n.kids || []).map(k => {
          const m = by[k]; const o = Math.min(show(n.id), show(k));
          return <line key={n.id + k} x1={n.x} y1={n.y + 22} x2={m.x} y2={m.y - 22} stroke={C.line} strokeWidth={4} opacity={o} />;
        }))}
      </svg>
      {nodes.map(n => (
        <div key={n.id} style={{position: 'absolute', left: n.x - w / 2, top: n.y - 24, width: w, height: 48, borderRadius: 12, boxSizing: 'border-box', border: `2.5px solid ${rgba(n.c || C.blue, 0.85)}`, background: '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, opacity: show(n.id), transform: `scale(${0.85 + 0.15 * show(n.id)})`}}>{n.label}</div>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- binding arches
/** Binding lines over a line of mono text at (x, y) with font size s: each arch goes from the
    character index of a binding to each bound occurrence (indexes into text). p (0..1) draws them. */
export const charW = (s: number) => s * 0.6; // JetBrains Mono advance
export const Arches: React.FC<{x: number; y: number; text: string; s?: number; arches: {from: number; to: number[]; c?: string; p?: number}[]; colorAt?: (i: number) => string | undefined}> = ({x, y, text, s = 34, arches, colorAt}) => {
  const cw = charW(s);
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <svg width={text.length * cw + 40} height={200} style={{position: 'absolute', left: 0, top: -150, overflow: 'visible'}}>
        {arches.flatMap((a, k) => a.to.map((t, j) => {
          const x1 = a.from * cw + cw / 2, x2 = t * cw + cw / 2, hgt = 24 + Math.abs(x2 - x1) * 0.18;
          const d = `M${x1},148 C${x1},${148 - hgt * 1.3} ${x2},${148 - hgt * 1.3} ${x2},148`;
          const len = Math.abs(x2 - x1) + hgt * 2.2;
          const p = a.p ?? 1;
          return <path key={k + '_' + j} d={d} fill="none" stroke={a.c || C.teal} strokeWidth={3.5} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />;
        }))}
      </svg>
      <div style={{fontFamily: MONO, fontSize: s, fontWeight: 600, whiteSpace: 'pre', color: C.text}}>
        {colorAt ? text.split('').map((ch, i) => <span key={i} style={{color: colorAt(i)}}>{ch}</span>) : text}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- effects, tags, quotes
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x: number; y: number; t?: string}> = ({x, y, t = 'for example'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);

// ---------------------------------------------------------------- ML listings
const KW = /\b(fun|val|let|in|end|if|then|else|datatype|type|andalso|orelse|and|of|nil|true|false|real|int|bool|string|list|fn|it)\b/g;
const paint = (line: string, k: number) => {
  // interpreter replies (lines starting with two spaces then 'val it' or 'Error') are italic dim
  const ci = line.indexOf('(*');
  const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  const parts: React.ReactNode[] = []; let last = 0; let m: RegExpExecArray | null; KW.lastIndex = 0;
  while ((m = KW.exec(code))) {
    parts.push(code.slice(last, m.index));
    parts.push(<span key={k + '_' + m.index} style={{color: C.violet, fontWeight: 700}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  parts.push(code.slice(last));
  if (com) parts.push(<span key={k + 'c'} style={{color: rgba(C.green, 0.75)}}>{com}</span>);
  return parts;
};
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** An ML code card. Lines starting with '>' are interpreter replies: shown indented, italic, dim, without the '>'. */
export const Listing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; hl?: LHL[]; o?: number; color?: string; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 26, title, code, hl = [], o = 1, color = C.slate, style}) => {
    const S = useS();
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    let cur: LHL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as LHL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: MONO, fontSize: s * 0.78, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
        <div style={{padding: `${s * 0.5}px 0`}}>
          {lines.map((ln, i) => {
            const reply = ln.startsWith('>');
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: reply ? C.dim : C.text, fontStyle: reply ? 'italic' : undefined, opacity: ch ? (inHL ? 1 : 1 - 0.6 * p) : 1, padding: `0 ${s * 0.9}px 0 ${s * (reply ? 2.4 : 0.9)}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {reply ? ln.slice(1).trimStart() : paint(ln || ' ', i)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
export const lineY = (y: number, s: number, i: number, title = false) => y + 2 + (title ? s * 0.78 * 1.2 + s * 0.68 + 1 : 0) + s * 0.5 + (i - 0.5) * s * 1.42;

export {interpolate, CL, T};
