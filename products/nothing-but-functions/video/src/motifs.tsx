// Motifs for Nothing But Functions: λ-terms with binding wires, syntax trees, the β gear, Ω's twin gears,
// the Ledger, captions and small marks. Everything is plain DOM/SVG, positioned in 1920×1080 frame pixels.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
export {Fx, Illus} from './fx';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl = (t: number) => Math.max(0, Math.min(1, t));
export const txt = (s: number, w = 500, c: string = C.text, mono = false): React.CSSProperties =>
  ({fontFamily: mono ? `${MONO}, ${SYMFONT}` : `${FONT}, ${SYMFONT}`, fontSize: s, fontWeight: w, color: c, lineHeight: 1.2});
export const HUES = [C.cyan, C.pink, C.violet, C.orange];
/** Glyphs that JetBrains Mono's latin/greek subsets do not carry: drawn in a system fallback, centred in their cell. */
const SYM = /[→↠≡≢∪∉∈↦⇒←∖⊢□∗√∅]/;
export const SYMFONT = `"STIX Two Math", "Helvetica Neue", sans-serif`;
const SUBS: Record<string, string> = {'₁': '1', '₂': '2', '₃': '3'};

// ---------------------------------------------------------------- terms
/** Advance of one mono glyph, in ems. */
export const CW = 0.6;
export const tw = (src: string, s: number) => [...src].length * s * CW;
/** x of the centre of glyph i of src drawn at x with size s and anchor a. */
export const gx = (x: number, src: string, i: number, s: number, a: 'start' | 'middle' | 'end' = 'start') => {
  const n = [...src].length, cw = s * CW;
  const x0 = a === 'middle' ? x - n * cw / 2 : a === 'end' ? x - n * cw : x;
  return x0 + (i + 0.5) * cw;
};
const WORDS = /^(sin|cos|add|one|two|zero|mult|true|false|fac|if|then|else|iszero|pred|not|lambda)$/;
type Info = {c: string; role: 'p' | 'lam' | 'bind' | 'bound' | 'free' | 'word' | 'dot'; h?: number; to?: number; wd?: string};
/** The role of every glyph: λ, binder, bound occurrence (with its binder), free variable, or punctuation. */
export function scan(src: string, hue0 = 0): Info[] {
  const ch = [...src], info: Info[] = ch.map(c => ({c, role: 'p'}));
  const scopes: {n: string; i: number; d: number; h: number}[] = [];
  let depth = 0, hue = hue0;
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i];
    if (c === '(' || c === '[') { depth++; continue; }
    if (c === ')' || c === ']') { depth--; while (scopes.length && scopes[scopes.length - 1].d > depth) scopes.pop(); continue; }
    if (c === 'λ') {
      info[i].role = 'lam';
      let j = i + 1;
      while (j < ch.length && /[a-z]/.test(ch[j])) {
        const h = hue++ % HUES.length;
        info[j] = {c: ch[j], role: 'bind', h};
        scopes.push({n: ch[j], i: j, d: depth, h});
        j++;
      }
      if (ch[j] === '.') info[j] = {c: '.', role: 'dot'};
      i = j;
      continue;
    }
    if (/[a-z]/.test(c)) {
      let j = i;
      while (j < ch.length && /[a-z]/.test(ch[j])) j++;
      if (j - i > 1 && WORDS.test(ch.slice(i, j).join(''))) { for (let k = i; k < j; k++) info[k] = {c: ch[k], role: 'word', wd: ch.slice(i, j).join('')}; i = j - 1; continue; }
      for (let k = i; k < j; k++) {
        const sc = [...scopes].reverse().find(s => s.n === ch[k]);
        info[k] = sc ? {c: ch[k], role: 'bound', h: sc.h, to: sc.i} : {c: ch[k], role: 'free'};
      }
      i = j - 1;
    }
  }
  return info;
}

export type TermP = {
  x: number; y: number; src: string; s?: number; a?: 'start' | 'middle' | 'end'; o?: number; w?: number;
  /** binding wires drawn so far (0..1); 0 = none. hues colours bound variables by binder without wires. */
  wires?: number; hues?: boolean; stubs?: number; hue0?: number;
  /** bound occurrences drawn as blue-outlined holes (before wires exist); holeLetter keeps the letter in them */
  holes?: boolean; holeLetter?: boolean; holeIdx?: number[];
  /** everything in one ink (no role colours), except λ */
  plain?: boolean; ink?: string;
  col?: Record<number, string>; op?: Record<number, number>; off?: Record<number, [number, number]>; hide?: number[];
  wc?: Record<number, string>; wop?: Record<number, number>; spark?: number[]; lift?: number; sway?: number;
  hl?: [number, number, string?, number?][]; glow?: Record<number, number>;
};
const isMath = (c: string) => /[0-9²√+−·×=<>]/.test(c);
/** A λ-term in mono, one glyph per cell, with binding wires arcing above it. Render inside an SVG. */
export const Term: React.FC<TermP> = p => {
  const {x, y, src, s = 48, a = 'start', o = 1, w = 500, wires = 0, stubs, hues, holes, holeLetter, plain, ink = C.text} = p;
  const info = scan(src, p.hue0 || 0), n = info.length, cw = s * CW;
  const x0 = a === 'middle' ? x - n * cw / 2 : a === 'end' ? x - n * cw : x;
  const cx = (i: number) => x0 + (i + 0.5) * cw + (p.off?.[i]?.[0] || 0);
  const cy = (i: number) => y + (p.off?.[i]?.[1] || 0);
  const top = (i: number) => cy(i) - s * 0.78;
  const hueOn = wires > 0 || hues;
  const hide = new Set(p.hide || []);
  const holeSet = p.holeIdx ? new Set(p.holeIdx) : null;
  const stubP = stubs ?? wires;
  const out: React.ReactNode[] = [];
  (p.hl || []).forEach(([s0, s1, c = C.amber, fo = 0.2], k) => {
    out.push(<rect key={'h' + k} x={x0 + s0 * cw - 6} y={y - s * 0.95} width={(s1 - s0) * cw + 12} height={s * 1.32} rx={10} fill={rgba(c, fo)} stroke={c} strokeWidth={2.5} opacity={Math.min(1, fo * 4)} />);
  });
  info.forEach((k, i) => {
    if (hide.has(i)) return;
    const gop = p.op?.[i] ?? 1;
    // colour
    let c = ink;
    if (!plain) {
      if (k.role === 'lam') c = C.blue;
      else if (k.role === 'bind') c = hueOn ? HUES[k.h!] : C.blue;
      else if (k.role === 'dot') c = hueOn ? C.text : C.blue;
      else if (k.role === 'bound') c = hueOn ? HUES[k.h!] : C.text;
      else if (k.role === 'free') c = hueOn ? C.dim : C.text;
      else if (k.role === 'word') c = /^(sin|cos)$/.test(k.wd || '') ? C.paper : C.text;
      else if (isMath(k.c)) c = C.paper;
      else if (/[→↠]/.test(k.c)) c = C.amber;
    } else if (k.c === 'λ') c = C.blue;
    if (p.col?.[i]) c = p.col[i];
    const isHole = holes && k.role === 'bound' && (!holeSet || holeSet.has(i));
    if (isHole) {
      out.push(<rect key={'o' + i} x={cx(i) - cw * 0.46} y={cy(i) - s * 0.78} width={cw * 0.92} height={s * 0.98} rx={7} fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={3} opacity={gop * o} />);
      if (!holeLetter) return;
    }
    if (k.c === ' ') return;
    const sub = (/[βα]/.test(k.c) && i > 0 && /[→↠=←]/.test(info[i - 1].c)) || !!SUBS[k.c];
    const sup = k.c === '²';
    const g = p.glow?.[i] || 0;
    out.push(
      <text key={'g' + i} x={sup ? cx(i) - cw * 0.38 : sub ? cx(i) - cw * 0.3 : cx(i)} y={sub ? cy(i) + s * 0.16 : cy(i)} fontSize={sub ? s * 0.62 : s} fill={c} textAnchor="middle"
        fontFamily={SYM.test(k.c) ? SYMFONT : MONO} fontWeight={w} opacity={gop * o}
        style={g ? {filter: `drop-shadow(0 0 ${8 * g}px ${c})`} : undefined}>{SUBS[k.c] || k.c}</text>,
    );
  });
  // wires and dangling stubs
  if (wires > 0 || (stubP > 0 && stubs !== undefined)) {
    info.forEach((k, i) => {
      if (hide.has(i)) return;
      const wo = (p.wop?.[i] ?? 1) * o;
      if (k.role === 'bound' && wires > 0 && wo > 0) {
        const x1 = cx(i), x2 = cx(k.to!), t1 = top(i) - 4, t2 = top(k.to!) - 4;
        const hh = 14 + Math.min(s * 0.9, Math.abs(x1 - x2) * 0.22) + (p.lift || 0);
        const L = Math.abs(x1 - x2) + 2 * hh;
        const wc = p.wc?.[i] || HUES[k.h!];
        out.push(<path key={'w' + i} d={`M${x1} ${t1} C${x1} ${Math.min(t1, t2) - hh} ${x2} ${Math.min(t1, t2) - hh} ${x2} ${t2}`} fill="none" stroke={wc} strokeWidth={Math.max(2.5, s * 0.06)} strokeLinecap="round"
          strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - cl(wires))} opacity={0.95 * wo} />);
      } else if (k.role === 'free' && stubP > 0 && wo > 0) {
        const x1 = cx(i), t1 = top(i) - 4, len = s * 0.62 * cl(stubP), sw = (p.sway || 0);
        const wc = p.wc?.[i] || C.dim;
        out.push(<g key={'s' + i} opacity={wo}>
          <path d={`M${x1} ${t1} Q${x1 + 2 + sw * 0.5} ${t1 - len * 0.6} ${x1 + 8 + sw} ${t1 - len}`} fill="none" stroke={wc} strokeWidth={Math.max(2.5, s * 0.055)} strokeDasharray="6 5" strokeLinecap="round" />
          <circle cx={x1 + 8 + sw} cy={t1 - len - 6} r={5} fill="none" stroke={wc} strokeWidth={2.5} opacity={cl(stubP * 2 - 1)} />
        </g>);
      }
    });
  }
  (p.spark || []).forEach(i => out.push(<Spark key={'sp' + i} x={cx(i)} y={top(i) - 30} r={14} />));
  return <g>{out}</g>;
};

/** A red capture spark. */
export const Spark: React.FC<{x: number; y: number; r?: number; c?: string; o?: number}> = ({x, y, r = 12, c = C.red, o = 1}) => {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r * 0.42 : r; pts.push(`${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`); }
  return <polygon points={pts.join(' ')} fill={c} opacity={o} />;
};
/** Small ✓ and ✗, drawn as strokes so they never depend on a font. */
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 30, c = C.green, o = 1}) =>
  <path d={`M${x - s * 0.45} ${y} L${x - s * 0.1} ${y + s * 0.35} L${x + s * 0.5} ${y - s * 0.4}`} fill="none" stroke={c} strokeWidth={s * 0.16} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
export const Cross: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 30, c = C.red, o = 1}) =>
  <g stroke={c} strokeWidth={s * 0.16} strokeLinecap="round" opacity={o}><line x1={x - s * 0.4} y1={y - s * 0.4} x2={x + s * 0.4} y2={y + s * 0.4} /><line x1={x + s * 0.4} y1={y - s * 0.4} x2={x - s * 0.4} y2={y + s * 0.4} /></g>;

/** An SVG layer of any size (for use inside Fx blocks or placed boxes). */
export const Layer: React.FC<{w?: number; h?: number; x?: number; y?: number; o?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w = 1920, h = 1080, x = 0, y = 0, o = 1, children, style}) => (
  <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o, ...style}}>{children}</svg>
);

/** SVG text, with a fallback font for symbols. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; mono?: boolean; o?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, s = 28, c = C.text, w = 600, a = 'start', mono, o = 1, children, style}) => (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} fontFamily={mono ? `${MONO}, ${SYMFONT}` : `${FONT}, ${SYMFONT}`} opacity={o} style={style}>{children}</text>
  );

/** An HTML caption that fades and rises in on a key, and can fade out on another. */
export const Cap: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; s?: number; c?: string; w?: number; mono?: boolean; center?: boolean; right?: boolean; width?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, s = 30, c = C.text, w = 600, mono, center, right, width, o = 1, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.ease(at, 14, d);
    const q = out === undefined ? 1 : 1 - S.lin(out, 10);
    if (q <= 0) return null;
    const left = center ? x - (width || 1200) / 2 : right ? x - (width || 1200) : x;
    return (
      <div style={{position: 'absolute', left, top: y + (1 - p) * 14, width: center || right ? (width || 1200) : width, opacity: p * q * o, textAlign: center ? 'center' : right ? 'right' : undefined,
        fontFamily: mono ? `${MONO}, ${SYMFONT}` : `${FONT}, ${SYMFONT}`, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, ...style}}>{children}</div>
    );
  };

// ---------------------------------------------------------------- trees
export type TNode = {k: 'var' | 'lam' | 'app'; v?: string; c?: TNode[]; id: number; d: number; x: number; h: number | null; parent: TNode | null; binder: TNode | null};
function parse(src: string): any {
  const ch = [...src.replace(/\s+/g, '')];
  let p = 0;
  const atom = (): any => {
    if (ch[p] === '(') { p++; const t = term_(); p++; return t; }
    return {k: 'var', v: ch[p++]};
  };
  const term_ = (): any => {
    if (ch[p] === 'λ') {
      p++;
      const vs: string[] = [];
      while (ch[p] !== '.') vs.push(ch[p++]);
      p++;
      let body = term_();
      for (let i = vs.length - 1; i >= 0; i--) body = {k: 'lam', v: vs[i], c: [body]};
      return body;
    }
    let left = atom();
    while (p < ch.length && ch[p] !== ')') {
      if (ch[p] === 'λ') { left = {k: 'app', c: [left, term_()]}; break; }
      left = {k: 'app', c: [left, atom()]};
    }
    return left;
  };
  return term_();
}
/** Parses a term and lays out its tree: nodes in pre-order (id), leaf slot x, depth d, binder hue h. */
export function treeLayout(src: string, hue0 = 0) {
  const root = parse(src);
  let leaf = 0, id = 0, hue = hue0, depth = 0;
  const nodes: TNode[] = [];
  (function lay(n: any, d: number, env: any[], parent: any) {
    n.id = id++; n.d = d; n.parent = parent; depth = Math.max(depth, d);
    nodes.push(n);
    if (n.k === 'var') {
      n.x = leaf++;
      const b = /[a-z]/.test(n.v) ? [...env].reverse().find(q => q.v === n.v) : null;
      n.h = b ? b.h : null; n.binder = b ? b.node : null;
    } else if (n.k === 'lam') {
      n.h = hue++ % HUES.length;
      lay(n.c[0], d + 1, env.concat([{v: n.v, h: n.h, node: n}]), n);
      n.x = n.c[0].x;
    } else {
      lay(n.c[0], d + 1, env, n); lay(n.c[1], d + 1, env, n);
      n.x = (n.c[0].x + n.c[1].x) / 2;
    }
  })(root, 0, [], null);
  return {root: root as TNode, nodes, leaves: leaf, depth};
}
export type TreeP = {
  x: number; y: number; src: string; dx?: number; dy?: number; r?: number; o?: number; hue0?: number;
  /** depth levels shown so far (fractional fades the next level in); undefined = all */
  reveal?: number;
  hues?: boolean; hl?: Record<number, string>; nop?: Record<number, number>; off?: Record<number, [number, number]>;
  mark?: Record<number, string>; pulse?: Record<number, number>; hideLabel?: number[]; lead?: boolean;
};
/** Node centres of a laid-out tree (with subtree offsets), for overlays. */
export function treePos(p: TreeP) {
  const L = treeLayout(p.src, p.hue0 || 0), dx = p.dx || 110, dy = p.dy || 100;
  const x0 = p.x - (L.leaves - 1) * dx / 2;
  const off = (n: TNode | null): [number, number] => {
    let ox = 0, oy = 0;
    for (let m = n; m; m = m.parent) { const o = p.off?.[m.id]; if (o) { ox += o[0]; oy += o[1]; } }
    return [ox, oy];
  };
  const pos = L.nodes.map(n => { const [ox, oy] = off(n); return {n, X: x0 + n.x * dx + ox, Y: p.y + n.d * dy + oy}; });
  return {L, pos};
}
/** A syntax tree: amber application nodes, blue λ nodes, variable leaves; root at (x, y). Render inside an SVG. */
export const Tree: React.FC<TreeP> = p => {
  const {r = 30, o = 1, reveal, hues} = p;
  const {pos} = treePos(p);
  const vis = (d: number) => reveal === undefined ? 1 : cl(reveal - d);
  const els: React.ReactNode[] = [];
  pos.forEach(({n, X, Y}) => (n.c || []).forEach(ch => {
    const q = pos[ch.id];
    const sep = !!p.off?.[ch.id];
    const v = vis(ch.d) * Math.min(p.nop?.[n.id] ?? 1, p.nop?.[ch.id] ?? 1);
    if (v <= 0) return;
    els.push(<line key={'e' + ch.id} x1={X} y1={Y} x2={lerp(X, q.X, cl(vis(ch.d) * 1.5))} y2={lerp(Y, q.Y, cl(vis(ch.d) * 1.5))} stroke={sep ? C.dim : rgba(C.dim, 0.9)} strokeWidth={3} strokeDasharray={sep ? '8 8' : undefined} opacity={v * o} />);
  }));
  Object.entries(p.hl || {}).forEach(([id, c]) => {
    const sub: {X: number; Y: number}[] = [];
    const walk = (n: TNode) => { sub.push(pos[n.id]); (n.c || []).forEach(walk); };
    walk(pos[+id].n);
    const xs = sub.map(s => s.X), ys = sub.map(s => s.Y), pad = r + 12;
    els.push(<rect key={'hl' + id} x={Math.min(...xs) - pad * 1.5} y={Math.min(...ys) - pad} width={Math.max(...xs) - Math.min(...xs) + 3 * pad} height={Math.max(...ys) - Math.min(...ys) + 2 * pad} rx={pad}
      fill={rgba(c, 0.1)} stroke={c} strokeWidth={3} strokeDasharray="10 7" opacity={o} />);
  });
  pos.forEach(({n, X, Y}) => {
    const v = vis(n.d) * (p.nop?.[n.id] ?? 1);
    if (v <= 0) return;
    const pl = p.pulse?.[n.id] || 0;
    const sc = 1 + 0.18 * pl;
    const mk = p.mark?.[n.id];
    let body: React.ReactNode;
    const fs = r * 0.95;
    if (n.k === 'var' && !/[a-z]/.test(n.v!)) {
      const c = mk || C.paper;
      body = <g><path d={`M0 ${-r} l${r * 1.25} ${r * 2.1} h${-r * 2.5} z`} fill={rgba(c, 0.14)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
        <text x={0} y={r * 0.8} fontSize={fs} fill={c} fontWeight={700} textAnchor="middle" fontFamily={MONO}>{n.v}</text></g>;
    } else if (n.k === 'var') {
      const c = mk || (hues ? (n.h != null ? HUES[n.h] : C.dim) : C.text);
      body = <g><circle r={r} fill="#111318" stroke={c} strokeWidth={3} strokeDasharray={hues && n.h == null ? '6 5' : undefined} />
        <text x={0} y={fs * 0.36} fontSize={fs} fill={c} fontWeight={700} textAnchor="middle" fontFamily={MONO}>{n.v}</text></g>;
    } else if (n.k === 'lam') {
      const c = mk || C.blue;
      const lc = hues ? HUES[n.h!] : c;
      body = <g><rect x={-r * 1.5} y={-r} width={r * 3} height={2 * r} rx={r} fill={rgba(c, 0.18)} stroke={c} strokeWidth={3} />
        <text x={-r * 0.38} y={fs * 0.36} fontSize={fs} fill={c} fontWeight={700} textAnchor="middle" fontFamily={MONO}>λ</text>
        {p.hideLabel?.includes(n.id) ? null : <text x={r * 0.5} y={fs * 0.36} fontSize={fs} fill={lc} fontWeight={700} textAnchor="middle" fontFamily={MONO}>{n.v}</text>}</g>;
    } else {
      const c = mk || C.amber;
      body = <g><circle r={r * 0.9} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} />
        <text x={0} y={fs * 0.32} fontSize={fs * 0.9} fill={c} fontWeight={700} textAnchor="middle" fontFamily={MONO}>a</text></g>;
    }
    els.push(<g key={'n' + n.id} transform={`translate(${X} ${Y}) scale(${sc * (0.6 + 0.4 * v)})`} opacity={v * o}>{body}</g>);
  });
  return <g>{els}</g>;
};

// ---------------------------------------------------------------- gears
export function gearPath(r: number, teeth: number, depth = 0.17) {
  const ri = r * (1 - depth), pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * 2 * Math.PI, st = (2 * Math.PI) / teeth;
    const A = [a0, a0 + st * 0.12, a0 + st * 0.38, a0 + st * 0.62, a0 + st * 0.88];
    pts.push(`${ri * Math.cos(A[0])},${ri * Math.sin(A[0])}`, `${r * Math.cos(A[1])},${r * Math.sin(A[1])}`, `${r * Math.cos(A[2])},${r * Math.sin(A[2])}`,
      `${ri * Math.cos(A[3])},${ri * Math.sin(A[3])}`, `${ri * Math.cos(A[4])},${ri * Math.sin(A[4])}`);
  }
  return `M${pts.join(' L')} Z`;
}
/** A flat gear. rot in degrees. Children are drawn on the gear and turn with it. */
export const Gear: React.FC<{x: number; y: number; r: number; teeth?: number; rot?: number; c?: string; o?: number; hub?: boolean; children?: React.ReactNode; fill?: string; beta?: boolean}> =
  ({x, y, r, teeth = 12, rot = 0, c = C.amber, o = 1, hub = true, children, fill, beta}) => (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <g transform={`rotate(${rot})`}>
        <path d={gearPath(r, teeth)} fill={fill || rgba(c, 0.2)} stroke={c} strokeWidth={Math.max(2.5, r * 0.06)} strokeLinejoin="round" />
        {hub ? <circle r={r * 0.22} fill="none" stroke={c} strokeWidth={Math.max(2, r * 0.05)} /> : null}
        {children}
      </g>
      {beta ? <text x={0} y={r * 0.3} fontSize={r * 0.8} fill={c} fontWeight={700} textAnchor="middle" fontFamily={MONO}>β</text> : null}
    </g>
  );
/** The β gear: one tooth per β step shown on screen, still otherwise. Lives bottom-right. */
export const BG = {x: 1846, y: 962, r: 38, teeth: 10};
export const useTicks = (ticks: K[] = [], dur = 10) => {
  const S = useS();
  return ticks.reduce((a: number, k) => a + S.ease(k, dur), 0);
};
export const BetaGear: React.FC<{ticks?: K[]; x?: number; y?: number; r?: number; o?: number; extra?: number; label?: boolean}> = ({ticks = [], x = BG.x, y = BG.y, r = BG.r, o = 1, extra = 0, label = true}) => {
  const n = useTicks(ticks) + extra;
  return (
    <Layer o={o}>
      <Gear x={x} y={y} r={r} teeth={BG.teeth} rot={n * 360 / BG.teeth} hub={false} beta={label} />
    </Layer>
  );
};
/** Ω's twin gears: two identical gears engraved λx. xx, each turning the other. */
export const Twin: React.FC<{x: number; y: number; r?: number; rot?: number; o?: number; label?: boolean; c?: string}> = ({x, y, r = 70, rot = 0, o = 1, label = true, c = C.red}) => {
  const teeth = 12, d = r * 0.92;
  const eng = (k: string) => label ? <text x={0} y={r * 0.11} fontSize={r * 0.3} fill={C.text} fontWeight={700} textAnchor="middle" fontFamily={MONO}>{k}</text> : null;
  return (
    <g opacity={o}>
      <Gear x={x - d} y={y} r={r} teeth={teeth} rot={rot} c={c} hub={false}>{eng('λx. xx')}</Gear>
      <Gear x={x + d} y={y} r={r} teeth={teeth} rot={-rot + 180 / teeth} c={c} hub={false}>{eng('λx. xx')}</Gear>
    </g>
  );
};

// ---------------------------------------------------------------- the Ledger
export type LItem = {t: React.ReactNode; at?: K; d?: number; mono?: boolean; c?: string};
/** The two-column Ledger card: what we gained (green), what went wrong (red). */
export const Ledger: React.FC<{x: number; y: number; w: number; h: number; s?: number; gained?: LItem[]; wrong?: LItem[]; q?: [number, number]; o?: number; title?: string; hs?: number}> =
  ({x, y, w, h, s = 26, gained = [], wrong = [], q, o = 1, title, hs}) => {
    const S = useS();
    const col = (items: LItem[], c: string, head: string, qq?: number) => (
      <div style={{flex: 1, padding: '0 18px', boxSizing: 'border-box', position: 'relative'}}>
        <div style={{...txt(hs || s, 800, c), borderBottom: `3px solid ${rgba(c, 0.6)}`, paddingBottom: 8, marginBottom: 12}}>{head}</div>
        {qq !== undefined ? <div style={{...txt(s * 2.2, 800, c), textAlign: 'center', marginTop: 10, transform: `scale(${1 + 0.25 * qq})`, opacity: 0.55 + 0.45 * qq, textShadow: qq ? `0 0 ${20 * qq}px ${c}` : undefined}}>?</div> : null}
        {items.map((it, i) => {
          if (it.at !== undefined && !S.on(it.at, it.d || 0)) return null;
          const p = it.at === undefined ? 1 : S.ease(it.at, 14, it.d || 0);
          return <div key={i} style={{...txt(s, 600, it.c || C.text, it.mono), opacity: p, transform: `translateX(${(1 - p) * -20}px)`, marginBottom: s * 0.42, display: 'flex', gap: 10}}>
            <span style={{color: c, fontWeight: 800}}>•</span><span>{it.t}</span></div>;
        })}
      </div>
    );
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`, padding: '18px 8px', boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}}>
        {title ? <div style={{...txt(s * 0.9, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', padding: '0 18px 10px'}}>{title}</div> : null}
        <div style={{display: 'flex', height: '100%'}}>
          {col(gained, C.green, 'what we gained', q?.[0])}
          <div style={{width: 2, background: C.line, margin: '0 4px 40px'}} />
          {col(wrong, C.red, 'what went wrong', q?.[1])}
        </div>
      </div>
    );
  };

/** A small hand-drawn-looking label card (tags, plates, cards in a stack). */
export const Card2: React.FC<{x: number; y: number; w: number; h?: number; c?: string; o?: number; rot?: number; pad?: string; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, h, c = C.line, o = 1, rot = 0, pad = '12px 18px', children, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: rot ? `rotate(${rot}deg)` : undefined, boxSizing: 'border-box', borderRadius: 14,
      background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${c}`, padding: pad, boxShadow: '0 14px 34px rgba(0,0,0,0.4)', ...style}}>{children}</div>
  );

/** A crossfade between two states of something, with a small slide. */
export const xf = (t: number) => ({a: 1 - cl(t * 1.6), b: cl(t * 1.6 - 0.6)});

/** Mix two hex colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b), k = cl(t);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
/** A point a fraction t along a polyline. */
export const along = (pts: [number, number][], t: number): [number, number] => {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const tot = seg.reduce((a, b) => a + b, 0);
  let d = cl(t) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) { const u = seg[i] ? Math.min(1, d / seg[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
/** A single binding wire between two glyph centres, drawn over a term at glyph-top height y. */
export const Arc: React.FC<{x1: number; x2: number; y: number; h?: number; c?: string; p?: number; w?: number; o?: number}> = ({x1, x2, y, h, c = C.cyan, p = 1, w = 4, o = 1}) => {
  const hh = h ?? 14 + Math.min(80, Math.abs(x1 - x2) * 0.22);
  const L = Math.abs(x1 - x2) + 2 * hh;
  return <path d={`M${x1} ${y} C${x1} ${y - hh} ${x2} ${y - hh} ${x2} ${y}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - cl(p))} opacity={o} />;
};
/** A dangling grey wire on a free variable. */
export const Stub: React.FC<{x: number; y: number; len?: number; c?: string; o?: number; sway?: number}> = ({x, y, len = 40, c = C.dim, o = 1, sway = 0}) => (
  <g opacity={o}>
    <path d={`M${x} ${y} Q${x + 2 + sway * 0.5} ${y - len * 0.6} ${x + 8 + sway} ${y - len}`} fill="none" stroke={c} strokeWidth={3} strokeDasharray="6 5" strokeLinecap="round" />
    <circle cx={x + 8 + sway} cy={y - len - 6} r={5} fill="none" stroke={c} strokeWidth={2.5} />
  </g>
);
/** Glyph-top height of a term drawn at baseline y with size s (where wires start). */
export const gtop = (y: number, s: number) => y - s * 0.78 - 4;
/** A horizontal arrow that draws itself (p 0..1), with a label above (or below). */
export const Arrow2: React.FC<{x1: number; x2: number; y: number; c?: string; label?: string; p?: number; below?: boolean; s?: number}> = ({x1, x2, y, c = C.dim, label, p = 1, below, s = 26}) => {
  const xe = lerp(x1, x2, cl(p)), dir = Math.sign(x2 - x1);
  return <g>
    <line x1={x1} y1={y} x2={xe} y2={y} stroke={c} strokeWidth={4} />
    {p > 0.9 ? <polygon points={`${x2},${y} ${x2 - dir * 18},${y - 10} ${x2 - dir * 18},${y + 10}`} fill={c} /> : null}
    {label ? <text x={(x1 + x2) / 2} y={below ? y + s + 12 : y - 14} fontSize={s} fill={c} fontFamily={`${FONT}, ${SYMFONT}`} fontWeight={600} textAnchor="middle" opacity={cl(p * 2 - 1)}>{label}</text> : null}
  </g>;
};
