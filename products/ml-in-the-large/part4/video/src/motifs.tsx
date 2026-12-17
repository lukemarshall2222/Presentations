// Series kit for ML in the Large (Parts 1–4 copy this file; reuse these, don't redraw them).
//   paintSml(line)      colours one line of Standard ML: reserved words bold violet, identifiers in the code colour,
//                       numbers amber, strings green, type variables gold, comments dim italic, ':' '->' '*' '|' slate
//   SmlListing          an SML code card. '- ' lines are typed input (dim prompt); '> ' lines are system replies (teal);
//                       hl lights line ranges from cues; show(i) fades lines in (typing); diff marks changed lines amber;
//                       line(i) can replace a line's content (for token morphs). lineY/charW give geometry for overlays.
//   Exchange            one prompt/reply pair: '- input' types in on a frame, '> reply' sets beneath it.
//   HeapTree            node-and-edge tree drawn from a computed Tree (heap.ts), item at each node, a sign on each edge;
//                       treePos gives slot positions so scenes can move item discs between slots.
//   ModShape            the module shapes: 'structure' (solid box), 'signature' (dashed outline of the same box),
//                       'functor' (solid box with a notch in its left wall, where the argument plugs in), plus the
//                       'arg' piece (a structure whose right edge has the tab that fits the notch).
//   Mark                a ✓ / ✗ badge.   Fx  effect wrapper (HtmlInCanvas).   Illus  "illustration" / "for example" tag.
//   Lab, Mono, ez, wordF small helpers shared by the scenes.
import React from 'react';
import {HtmlInCanvas, interpolate} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, CL} from './kit';
import timingJson from './timing.json';
import {LEAD} from './timeline.mjs';
import type {Tree} from './heap';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
type SS = ReturnType<typeof useS>;
/** Ease-out from frame f0 over dur frames. */
export const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** The scene-local frame of the nth (0-based) spoken word of a scene. Match by index, not by regex. */
export const wordAt = (id: string, n: number) => {
  const w = TIMING[id].words[n];
  if (!w) throw new Error(`${id}: no word ${n}`);
  return Math.round((w.s + LEAD) * 30) - 2;
};

// ================================================================ colours
export const KWC = C.violet, IDC = C.text, NUMC = C.amber, STRC = C.green, TVC = C.gold, COMC = C.dim, PUNC = C.slate, REPLY = C.teal, PROMPT = C.dim;

// ================================================================ SML listings
const RESERVED = new Set(['abstype', 'and', 'andalso', 'as', 'case', 'do', 'datatype', 'else', 'end', 'eqtype', 'exception', 'fn', 'fun', 'functor', 'handle', 'if', 'in', 'include', 'infix', 'infixr', 'let', 'local', 'nonfix', 'of', 'op', 'open', 'orelse', 'raise', 'rec', 'sharing', 'sig', 'signature', 'struct', 'structure', 'then', 'type', 'val', 'where', 'while', 'with', 'withtype']);
/** Colours one line of Standard ML. Comments may open on a line and run to its end. */
export const paintSml = (ln: string, opts: {plain?: string; kwBold?: boolean} = {}): React.ReactNode[] => {
  if (opts.plain) return [<span key={0} style={{color: opts.plain}}>{ln}</span>];
  const out: React.ReactNode[] = []; let i = 0; let k = 0;
  const push = (t: string, c: string, w = 500, st?: React.CSSProperties) => out.push(<span key={k++} style={{color: c, fontWeight: w, ...st}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i); let m: RegExpMatchArray | null;
    if ((m = rest.match(/^\(\*.*?(\*\)|$)/))) { push(m[0], COMC, 500, {fontStyle: 'italic'}); i += m[0].length; continue; }
    if ((m = rest.match(/^"(\\.|[^"])*"/))) { push(m[0], STRC, 600); i += m[0].length; continue; }
    if ((m = rest.match(/^'[a-z][A-Za-z0-9_']*/))) { push(m[0], TVC, 600); i += m[0].length; continue; }
    if ((m = rest.match(/^[A-Za-z][A-Za-z0-9_']*/))) {
      if (RESERVED.has(m[0])) push(m[0], KWC, opts.kwBold === false ? 600 : 800); else push(m[0], IDC, 500);
      i += m[0].length; continue;
    }
    if ((m = rest.match(/^\d+(\.\d+)?/))) { push(m[0], NUMC, 600); i += m[0].length; continue; }
    if ((m = rest.match(/^(->|=>|:>|[:*|=])/))) { push(m[0], PUNC, 600); i += m[0].length; continue; }
    push(rest[0], C.slate, 500); i += 1;
  }
  return out;
};

export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** Renders one listing line: '- ' input lines get a dim prompt; '> ' reply lines are teal. */
export const smlLine = (ln: string): React.ReactNode => {
  if (ln.startsWith('> ')) return <span style={{color: REPLY, fontWeight: 600}}>{ln}</span>;
  if (ln.startsWith('- ')) return <><span style={{color: PROMPT, fontWeight: 700}}>- </span>{paintSml(ln.slice(2))}</>;
  return paintSml(ln);
};
/** An SML code card.
    hl: highlight lines a..b (1-based) from a cue (until another cue). show(i): opacity of line i (0-based) for typing in.
    diff: 1-based line numbers marked as changed (amber bar), with p = diffP (0..1). line(i, ln): replace a line's content. */
export const SmlListing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; hl?: LHL[]; o?: number; color?: string;
  show?: (i: number) => number; diff?: number[]; diffP?: number; line?: (i: number, ln: string) => React.ReactNode | undefined; lineStyle?: (i: number) => React.CSSProperties | undefined; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, s = 26, title, code, hl = [], o = 1, color = C.slate, show, diff = [], diffP = 0, line, lineStyle, style, children}) => {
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
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.gold;
            const isDiff = diff.includes(i + 1) && diffP > 0;
            const vis = show ? show(i) : 1;
            const bar = inHL ? rgba(hc, p) : isDiff ? rgba(C.amber, diffP) : 'transparent';
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, opacity: vis * (ch ? (inHL ? 1 : 1 - 0.6 * p) : 1), padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${bar}`, background: inHL ? rgba(hc, 0.1 * p) : isDiff ? rgba(C.amber, 0.1 * diffP) : undefined, ...(lineStyle ? lineStyle(i) : {})}}>
                {(line && line(i, ln)) ?? (ln ? smlLine(ln) : ' ')}
              </div>
            );
          })}
        </div>
        {children}
      </div>
    );
  };
/** The y (in the listing's parent) of the middle of line i (1-based) of an SmlListing at y with size s. */
export const lineY = (y: number, s: number, i: number, title = false) => y + 2 + (title ? s * 0.78 * 1.2 + s * 0.68 + 1 : 0) + s * 0.5 + (i - 0.5) * s * 1.42;
/** The x of column c (0-based) of a listing at x with size s (JetBrains Mono advance 0.6 em). */
export const colX = (x: number, s: number, c: number) => x + 2 + 6 + s * 0.9 + c * s * 0.6;
export const charW = (s: number) => s * 0.6;

/** One line of SML, coloured, no card. */
export const Sml1: React.FC<{x: number; y: number; t: string; s?: number; o?: number; plain?: string; style?: React.CSSProperties}> = ({x, y, t, s = 34, o = 1, plain, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 600, color: plain || C.text, whiteSpace: 'pre', opacity: o, ...style}}>{plain ? t : smlLine(t)}</div>
);

/** A prompt/reply pair: '- input' types in from frame f0 (cps characters a frame), the reply sets fr frames after the typing ends. */
export const Exchange: React.FC<{x: number; y: number; input: string; reply?: string; f0: number; s?: number; cpf?: number; fr?: number; o?: number; replyColor?: string}> =
  ({x, y, input, reply, f0, s = 32, cpf = 1.4, fr = 6, o = 1, replyColor = REPLY}) => {
    const S = useS();
    if (S.f < f0) return null;
    const n = Math.min(input.length, Math.floor((S.f - f0) * cpf));
    const done = f0 + Math.ceil(input.length / cpf);
    const rp = ez(S, done + fr, 12);
    const caret = n < input.length || S.f < done + fr ? (Math.floor(S.f / 8) % 2 === 0 ? 1 : 0) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', opacity: o}}>
        <div><span style={{color: PROMPT, fontWeight: 700}}>- </span>{paintSml(input.slice(0, n))}<span style={{opacity: caret, color: C.dim}}>▏</span></div>
        {reply && S.f >= done + fr ? <div style={{color: replyColor, fontWeight: 600, opacity: rp, transform: `translateY(${(1 - rp) * 10}px)`}}>{reply}</div> : null}
      </div>
    );
  };

// ================================================================ the heap tree
export type Pos = {x: number; y: number};
/** Slot positions of a tree: leaves spaced evenly left to right, each node centred over its children. Paths: '' root, 'l', 'rl', … */
export const treePos = (t: Tree<any>, w: number, dy: number, x0 = 0, y0 = 0): Record<string, Pos> => {
  const leaves: string[] = [];
  const walk = (n: Tree<any>, p: string) => { if (n.k === 'L') leaves.push(p); else { walk(n.l, p + 'l'); walk(n.r, p + 'r'); } };
  walk(t, '');
  const gap = leaves.length > 1 ? w / (leaves.length - 1) : 0;
  const pos: Record<string, Pos> = {};
  const place = (n: Tree<any>, p: string): number => {
    if (n.k === 'L') { const x = x0 + leaves.indexOf(p) * gap; pos[p] = {x, y: y0 + p.length * dy}; return x; }
    const a = place(n.l, p + 'l'), b = place(n.r, p + 'r');
    pos[p] = {x: (a + b) / 2, y: y0 + p.length * dy};
    return pos[p].x;
  };
  place(t, '');
  return pos;
};
/** Every [parent, child] path pair. */
export const treeEdges = (t: Tree<any>): [string, string][] => {
  const out: [string, string][] = [];
  const walk = (n: Tree<any>, p: string) => { if (n.k === 'N') { out.push([p, p + 'l'], [p, p + 'r']); walk(n.l, p + 'l'); walk(n.r, p + 'r'); } };
  walk(t, '');
  return out;
};
/** Draws a tree. Items come from the computed tree; fmt formats them. Coordinates are absolute (pos from treePos).
    nodeO / edgeO: opacity per path; hi: highlight colour per path; label: override a node's content; sign: edge sign and its opacity. */
export const HeapTree: React.FC<{t: Tree<any>; pos: Record<string, Pos>; r?: number; s?: number; fmt?: (x: any) => string; color?: string;
  nodeO?: (p: string) => number; edgeO?: (a: string, b: string) => number; hi?: (p: string) => string | null; label?: (p: string) => React.ReactNode | undefined;
  sign?: string; signO?: number; signC?: string; edgeC?: (a: string, b: string) => string | undefined; empty?: boolean; o?: number}> =
  ({t, pos, r = 46, s = 36, fmt = x => String(x), color = C.blue, nodeO = () => 1, edgeO, hi = () => null, label, sign, signO = 0, signC = C.dim, edgeC, empty, o = 1}) => {
    const edges = treeEdges(t);
    const items: Record<string, any> = {};
    const walk = (n: Tree<any>, p: string) => { items[p] = n.i; if (n.k === 'N') { walk(n.l, p + 'l'); walk(n.r, p + 'r'); } };
    walk(t, '');
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {edges.map(([a, b]) => {
            const A = pos[a], B = pos[b];
            const eo = edgeO ? edgeO(a, b) : Math.min(nodeO(a), nodeO(b));
            if (eo <= 0) return null;
            const ec = edgeC ? edgeC(a, b) : undefined;
            return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={ec || rgba(C.slate, 0.7)} strokeWidth={ec ? 6 : 4} opacity={eo} />;
          })}
        </svg>
        {sign && signO > 0 ? edges.map(([a, b]) => {
          const A = pos[a], B = pos[b];
          const eo = edgeO ? edgeO(a, b) : Math.min(nodeO(a), nodeO(b));
          const mx = (A.x + B.x) / 2 + (B.x < A.x ? -26 : 26), my = (A.y + B.y) / 2 - 18;
          return <div key={'s' + a + b} style={{position: 'absolute', left: mx - 30, top: my - 22, width: 60, textAlign: 'center', fontFamily: MONO, fontSize: s * 0.8, fontWeight: 700, color: signC, opacity: signO * eo}}>{sign}</div>;
        }) : null}
        {Object.keys(pos).map(p => {
          const no = nodeO(p);
          if (no <= 0 || !(p in items)) return null;
          const h = hi(p);
          const leaf = !(p + 'l' in pos);
          const lab = label ? label(p) : undefined;
          return (
            <div key={p} style={{position: 'absolute', left: pos[p].x - r, top: pos[p].y - r, width: 2 * r, height: 2 * r, borderRadius: leaf ? 16 : r, boxSizing: 'border-box',
              background: empty ? C.bg : h ? `linear-gradient(${rgba(h, 0.3)}, ${rgba(h, 0.3)}), ${C.bg}` : `linear-gradient(180deg, ${rgba(color, 0.3)}, ${rgba(color, 0.14)}), ${C.bg}`,
              border: `3px ${empty ? 'dashed' : 'solid'} ${h || rgba(color, empty ? 0.5 : 0.9)}`, boxShadow: h ? `0 0 26px ${rgba(h, 0.55)}` : '0 10px 26px rgba(0,0,0,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, opacity: no}}>
              {lab !== undefined ? lab : empty ? null : fmt(items[p])}
            </div>
          );
        })}
      </div>
    );
  };
/** An item disc that can sit anywhere (for items moving between slots). */
export const Disc: React.FC<{x: number; y: number; r?: number; s?: number; c?: string; o?: number; children?: React.ReactNode; leaf?: boolean}> = ({x, y, r = 46, s = 36, c = C.blue, o = 1, children, leaf}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: leaf ? 16 : r, boxSizing: 'border-box', background: `linear-gradient(180deg, ${rgba(c, 0.34)}, ${rgba(c, 0.16)}), ${C.bg}`, border: `3px solid ${rgba(c, 0.95)}`, boxShadow: '0 10px 26px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, opacity: o}}>{children}</div>
);

// ================================================================ module shapes
/** The outline path of a module box: a rounded rectangle; 'functor' cuts a notch into the left wall,
    'arg' grows a tab out of the right wall that fits that notch. nd = notch depth (0..1 grows it). */
export const modPath = (w: number, h: number, kind: 'structure' | 'signature' | 'functor' | 'arg', nd = 1, R = 22) => {
  const ny0 = h * 0.36, ny1 = h * 0.64, d = 34 * nd;
  if (kind === 'functor') return `M${R},0 H${w - R} Q${w},0 ${w},${R} V${h - R} Q${w},${h} ${w - R},${h} H${R} Q0,${h} 0,${h - R} V${ny1} H${d} V${ny0} H0 V${R} Q0,0 ${R},0 Z`;
  if (kind === 'arg') return `M${R},0 H${w - R} Q${w},0 ${w},${R} V${ny0} H${w + d} V${ny1} H${w} V${h - R} Q${w},${h} ${w - R},${h} H${R} Q0,${h} 0,${h - R} V${R} Q0,0 ${R},0 Z`;
  return `M${R},0 H${w - R} Q${w},0 ${w},${R} V${h - R} Q${w},${h} ${w - R},${h} H${R} Q0,${h} 0,${h - R} V${R} Q0,0 ${R},0 Z`;
};
/** A module drawn as a shape: structure = solid, signature = dashed outline, functor = solid with a notch, arg = solid with a tab.
    label sits on a tab above the top-left corner. p draws the outline in (0..1). children are placed inside (absolute). */
export const ModShape: React.FC<{x: number; y: number; w: number; h: number; kind: 'structure' | 'signature' | 'functor' | 'arg'; label?: React.ReactNode; color?: string; p?: number; nd?: number; o?: number; fill?: number; children?: React.ReactNode; labelS?: number}> =
  ({x, y, w, h, kind, label, color = C.blue, p = 1, nd = 1, o = 1, fill, children, labelS = 26}) => {
    const d = modPath(w, h, kind, nd);
    const dashed = kind === 'signature';
    const len = 2 * (w + h) + 140;
    const fa = fill ?? (dashed ? 0.04 : 0.12);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
        <svg width={w + 60} height={h + 10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d={d} fill={rgba(color, fa * Math.min(1, p * 1.5))} stroke="none" />
          <path d={d} fill="none" stroke={color} strokeWidth={dashed ? 3.5 : 4} strokeDasharray={dashed ? '14 10' : `${len} ${len}`} strokeDashoffset={dashed ? 0 : len * (1 - p)} opacity={dashed ? p : 1} strokeLinejoin="round" />
        </svg>
        {label !== undefined ? <div style={{position: 'absolute', left: 18, top: -labelS * 0.75, background: C.bg, padding: '0 10px', fontFamily: MONO, fontSize: labelS, fontWeight: 700, color, whiteSpace: 'nowrap', opacity: clamp01(p * 2), borderRadius: 6}}>{label}</div> : null}
        {children}
      </div>
    );
  };

// ================================================================ small pieces
export const Mark: React.FC<{x: number; y: number; ok: boolean; s?: number; o?: number}> = ({x, y, ok, s = 44, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s / 2, background: ok ? rgba(C.green, 0.2) : rgba(C.red, 0.2), border: `3px solid ${ok ? C.green : C.red}`, color: ok ? C.green : C.red, fontFamily: FONT, fontSize: s * 0.62, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, transform: `scale(${0.6 + 0.4 * o})`}}>{ok ? '✓' : '✗'}</div>
);
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', opacity: o}}>{t}</div>
);
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; italic?: boolean; weight?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, o = 1, italic, weight = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: weight, fontStyle: italic ? 'italic' : undefined, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
export const Mono: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.text, s = 34, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', opacity: o, ...style}}>{children}</div>
);

export {interpolate, CL, T};
