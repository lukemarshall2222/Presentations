// Recurring pieces of Standard Issue: the series kit. Parts 2–5 copy this file and src/sml.ts unchanged.
//   ML engine        src/sml.ts: new Session().run('val x = 4*5;') gives the reply lines. Every reply on screen is computed.
//   ex(session, s)   runs a phrase and keeps its reply: {phrase, lines}
//   Exchange         THE PROMPT EXCHANGE (recurring, every part): `- phrase;` types itself in; the reply line opens with
//                    empty slots, the blue type chip docks first, then the gold value prints (the type is known first)
//   TypeChip         the blue type chip on its own (types blue, values gold, constructors/patterns violet, errors red)
//   Tower, Plate     THE BINDING TOWER (recurring from 1·S4): right-margin stack of plates `name = value : type`.
//                    A plate with `over` slides over an earlier plate, which stays, covered, never changed.
//                    towerLayout() gives every plate's rectangle, for threads and lookups. `frame` boxes the tower
//                    as a framed structure with its name on the lintel (Parts 4–5).
//   VTree, PTree     THE CONSTRUCTOR TREE (recurring from 1·S3.3): a value as the tree of constructors that built it
//                    (violet nodes, gold leaves, violet nil), and a pattern laid over it node by node (by path).
//                    treeOf(value) / patTree(pattern) build them from the engine; layoutTree() places them.
//   paintML          SML code colouring (keywords slate, strings and numbers plain, comments dim)
//   Question         the pause-beat question card (the kit's Ring draws the countdown)
//   Fx, Illus        effect wrapper (HtmlInCanvas) and the small "illustration" / "for example" tag
//   wordAt, wordI    frame of a narration word, found by exact text or by index (never by regex)
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';
import timingJson from './timing.json';
import {LEAD} from './timeline.mjs';
import {Session, Line, V, Pat, parse} from './sml';

export * from './sml';
export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const TYC = C.blue, VALC = C.gold, CONC = C.violet, ERRC = C.red, KWC = C.slate;
/** Where a beat needs one colour per type (region rims, segment edges): int blue, bool green, string teal, real pink, unit slate. */
export const TYCOL: Record<string, string> = {int: C.blue, bool: C.green, string: C.teal, real: '#ff8fd0', unit: C.slate};
export const tyColor = (t: string) => TYCOL[t] ?? TYC;

// ================================================================ narration words
const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9'-]/g, '');
/** Scene-local frame of word i (0-based) of a scene's narration. Follows the real audio once it exists. */
export const wordI = (id: string, i: number) => Math.round((TIMING[id].words[i].s + LEAD) * 30) - 2;
/** Scene-local frame of the nth word whose letters equal `w` exactly (case and punctuation ignored). */
export const wordAt = (id: string, w: string, nth = 0) => {
  let k = 0; const want = norm(w);
  const ws = TIMING[id].words;
  for (let i = 0; i < ws.length; i++) if (norm(ws[i].w) === want && k++ === nth) return wordI(id, i);
  throw new Error(`${id}: no word "${w}" (#${nth})`);
};

// ================================================================ code colouring
const KWS = /\b(val|fun|fn|and|in|let|local|end|if|then|else|andalso|orelse|as|case|of|op|datatype|type|exception|raise|handle|while|do|rec|abstype|with|structure|signature|functor|struct|sig|open|include|sharing|where|eqtype)\b/g;
/** Colours one line of SML: keywords slate-bold, the rest plain. */
export const paintML = (ln: string, base: string = C.text): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let last = 0; let m: RegExpExecArray | null; let k = 0;
  const ci = ln.indexOf('(*');
  const code = ci >= 0 ? ln.slice(0, ci) : ln, com = ci >= 0 ? ln.slice(ci) : '';
  KWS.lastIndex = 0;
  while ((m = KWS.exec(code))) {
    out.push(<span key={k++} style={{color: base}}>{code.slice(last, m.index)}</span>);
    out.push(<span key={k++} style={{color: KWC, fontWeight: 700}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(<span key={k++} style={{color: base}}>{code.slice(last)}</span>);
  if (com) out.push(<span key={k++} style={{color: C.dim}}>{com}</span>);
  return out;
};

// ================================================================ the type chip
export const TypeChip: React.FC<{t: string; s?: number; c?: string; style?: React.CSSProperties}> = ({t, s = 30, c = TYC, style}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: s * 0.92, fontWeight: 700, color: c, background: rgba(c, 0.16), border: `2px solid ${rgba(c, 0.8)}`, borderRadius: s * 0.4, padding: `${s * 0.04}px ${s * 0.32}px`, lineHeight: 1.2, whiteSpace: 'pre', ...style}}>{t}</span>
);

// ================================================================ the prompt exchange
export type Ex = {phrase: string; lines: Line[]};
/** Runs a phrase in a session and keeps the computed reply. */
export const ex = (s: Session, phrase: string): Ex => ({phrase, lines: s.run(phrase)});
/** The value and type text of an expression's or a binding's reply line (for drawing them elsewhere). */
export const val0 = (e: Ex, i = 0) => { const l = e.lines[i]; if (l.k !== 'val') throw new Error(`no value in reply to ${e.phrase}: ${JSON.stringify(l)}`); return l; };

type ExProps = {
  x: number; y: number; e: Ex; at: K; d?: number;
  reply?: K;       // when the reply opens (default: just after the phrase is typed)
  rd?: number;     // frames added to reply
  s?: number;      // font size
  rate?: number;   // characters typed per frame
  slow?: number;   // 1 = normal; 2 = half speed (the chip-then-value order made visible)
  o?: number;      // opacity
  noReply?: boolean;
  typed?: boolean; // show the phrase already typed (no typing animation)
  replyOnly?: boolean;
  cursor?: boolean; // a fresh blinking prompt below when done
  w?: number;
};
/** Frame (scene-local) at which an exchange's reply opens, so scenes can sync other things to it. */
export const exReplyAt = (S: ReturnType<typeof useS>, p: {e: Ex; at: K; d?: number; reply?: K; rd?: number; rate?: number; typed?: boolean}) => {
  const t0 = S.at(p.at, p.d || 0);
  const typeDur = p.typed ? 0 : Math.ceil(p.e.phrase.length / (p.rate ?? 1.6));
  return p.reply !== undefined ? S.at(p.reply, p.rd || 0) : t0 + typeDur + 5 + (p.rd || 0);
};
export const Exchange: React.FC<ExProps> = (p) => {
  const S = useS();
  const {x, y, e, s = 34, slow = 1, o = 1} = p;
  const t0 = S.at(p.at, p.d || 0);
  if (S.f < t0) return null;
  const rate = p.rate ?? 1.6;
  const n = p.typed ? 1e9 : Math.floor((S.f - t0) * rate);
  const R = exReplyAt(S, p);
  const phraseLines = e.phrase.split('\n');
  let left = n;
  const lh = s * 1.42;
  const appear = interpolate(S.f, [t0, t0 + 6], [0, 1], CL);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: p.w, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, opacity: o * appear, whiteSpace: 'pre'}}>
      {p.replyOnly ? null : phraseLines.map((ln, i) => {
        const shown = ln.slice(0, Math.max(0, left)); left -= ln.length + 1;
        const typing = left < 0 && shown.length < ln.length + 1 && (i === 0 || shown.length > 0 || left + ln.length + 1 >= 0);
        return (
          <div key={i}>
            <span style={{color: C.dim}}>{i === 0 ? '- ' : '  '}</span>
            {paintML(shown)}
            {typing && !p.typed ? <span style={{display: 'inline-block', width: s * 0.55, height: s * 1.05, background: rgba(C.text, 0.75), verticalAlign: 'text-bottom', marginLeft: 2}} /> : null}
          </div>
        );
      })}
      {p.noReply ? null : <Reply lines={e.lines} R={R} slow={slow} s={s} />}
      {p.cursor && S.f > R + 24 * slow + 10 * e.lines.length ? (
        <div><span style={{color: C.dim}}>- </span><span style={{display: 'inline-block', width: s * 0.55, height: s * 1.05, background: rgba(C.text, Math.floor(S.f / 15) % 2 ? 0.75 : 0.1), verticalAlign: 'text-bottom'}} /></div>
      ) : null}
    </div>
  );
};
/** The reply lines alone. Each value line opens as `> ▢ : ▢`; the type chip docks, then the value prints. */
export const Reply: React.FC<{lines: Line[]; R: number; slow?: number; s?: number}> = ({lines, R, slow = 1, s = 34}) => {
  const S = useS();
  return (
    <>
      {lines.map((l, i) => {
        const r0 = R + i * 10 * slow;
        if (S.f < r0) return null;
        const open = interpolate(S.f, [r0, r0 + 5], [0, 1], CL);
        const pre = <span style={{color: C.dim}}>{i === 0 ? '> ' : '  '}</span>;
        if (l.k === 'raise' || l.k === 'parse' || (l.k === 'tyerr' && !l.want)) return <div key={i} style={{opacity: open, color: ERRC, fontWeight: 700}}>{l.text}</div>;
        if (l.k === 'tyerr') return (
          <div key={i} style={{opacity: open, color: ERRC}}>
            <div style={{fontWeight: 700}}>{l.text}</div>
            <div>{'  Looking for a: '}<span style={{fontWeight: 700}}>{l.want}</span></div>
            <div>{'  I have found a: '}<span style={{fontWeight: 700}}>{l.got}</span></div>
          </div>
        );
        if (l.k === 'type') return <div key={i} style={{opacity: open}}>{pre}{paintML(l.text, C.text)}</div>;
        const chip = S.sp(r0 + 6 * slow, 0, {damping: 14, stiffness: 160});
        const valP = interpolate(S.f, [r0 + 14 * slow, r0 + 14 * slow + 6], [0, 1], CL);
        return (
          <div key={i} style={{opacity: open}}>
            {pre}
            {l.name !== null ? <span><span style={{color: KWC, fontWeight: 700}}>val</span> {l.name} = </span> : null}
            <Slot p={valP}><span style={{color: VALC, fontWeight: 700}}>{l.value}</span></Slot>
            <span style={{color: C.dim}}> : </span>
            <Slot p={S.f >= r0 + 6 * slow ? 1 : 0} chip={chip}><TypeChip t={l.type} s={s * 0.86} /></Slot>
          </div>
        );
      })}
    </>
  );
};
/** A slot that is an empty dashed box until filled; a chip springs down into it. */
const Slot: React.FC<{p: number; chip?: number; children: React.ReactNode}> = ({p, chip, children}) => {
  const filled = p > 0;
  const c = chip ?? p;
  return (
    <span style={{position: 'relative', display: 'inline-block', verticalAlign: 'baseline'}}>
      <span style={{opacity: filled ? Math.min(1, c * 1.5) : 0, display: 'inline-block', transform: chip !== undefined ? `translateY(${(1 - c) * -34}px) scale(${1 + (1 - c) * 0.18})` : `scale(${0.85 + 0.15 * p})`}}>{children}</span>
      {c < 1 ? <span style={{position: 'absolute', inset: '6px -3px', border: `2px dashed ${rgba(C.dim, 0.7 * (1 - c))}`, borderRadius: 8}} /> : null}
    </span>
  );
};

// ================================================================ the binding tower
export type PlateD = {id: string; name: string; value: string; type: string; at: K; d?: number; over?: string; out?: K; c?: string};
export type Rect = {x: number; y: number; w: number; h: number};
type TowerGeo = {x?: number; base?: number; w?: number; ph?: number; gap?: number};
/** Where each plate sits: stacked upward from base; a covering plate sits on its target, offset up and left. */
/** The width a plate needs to print its text at no less than 22 px (never narrower than w). */
export const plateWidth = (p: {name: string; value: string; type: string}, w = 420) => Math.max(w, Math.ceil((p.name.length + p.value.length + p.type.length + 6) * 0.6 * 22 + 40));
export const towerLayout = (plates: PlateD[], g: TowerGeo = {}): Record<string, Rect & {row: number}> => {
  const {x = 1430, base = 960, w = 420, ph = 60, gap = 12} = g;
  const out: Record<string, Rect & {row: number}> = {};
  // a covered plate keeps its place; its cover sits 30 px higher and 16 px left, so the old plate's lower edge stays in view,
  // and every row above a covered row is raised to make room (the layout is the final one, so the room is there from the start)
  const coveredRows = new Set<number>();
  let row = 0, y = base;
  const rowOf: Record<string, number> = {};
  for (const p of plates) { if (p.over && p.over in rowOf) coveredRows.add(rowOf[p.over]); else rowOf[p.id] = row++; }
  const rowY: number[] = [];
  for (let r = 0; r < row; r++) { y -= ph; rowY[r] = y; y -= gap + (coveredRows.has(r) ? 30 : 0); }
  for (const p of plates) {
    const pw = plateWidth(p, w); // wide plates grow to the left; the tower stays right-aligned
    if (p.over && out[p.over]) { const t = out[p.over]; out[p.id] = {x: x + w - pw - 16, y: t.y - 30, w: pw, h: ph, row: t.row}; continue; }
    const r = rowOf[p.id];
    out[p.id] = {x: x + w - pw, y: rowY[r], w: pw, h: ph, row: r};
  }
  return out;
};
/** One plate: `name = value : type`, shrunk to fit its width. */
export const Plate: React.FC<{name: string; value: string; type: string; w?: number; h?: number; c?: string; dim?: number; style?: React.CSSProperties}> = ({name, value, type, w = 420, h = 60, c = VALC, dim = 0, style}) => {
  const len = name.length + value.length + type.length + 6;
  const fs = Math.min(27, (w - 40) / (len * 0.6));
  return (
    <div style={{boxSizing: 'border-box', width: w, height: h, borderRadius: 12, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.line, 1)}`, borderLeft: `7px solid ${rgba(c, 0.9)}`, boxShadow: '0 10px 26px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', opacity: 1 - dim, ...style}}>
      <span style={{color: C.text, fontWeight: 700}}>{name}</span>
      <span style={{color: C.dim}}> = </span>
      <span style={{color: VALC, fontWeight: 700}}>{value}</span>
      <span style={{color: C.dim}}> : </span>
      <span style={{color: TYC, fontWeight: 700}}>{type}</span>
    </div>
  );
};
/** The binding tower. Plates drop onto the stack on their cues; a covering plate slides in from the right over its target. */
export const Tower: React.FC<TowerGeo & {plates: PlateD[]; at?: K; label?: string; frame?: string; hideCovered?: boolean; style?: (id: string) => React.CSSProperties | undefined}> = (props) => {
  const S = useS();
  const {plates, at = 0, label} = props;
  const geo = towerLayout(plates, props);
  const {x = 1430, base = 960, w = 420} = props;
  if (!S.on(at)) return null;
  const covered = (id: string) => plates.some(q => q.over === id && S.on(q.at, q.d || 0));
  const rows = Math.max(1, ...Object.values(geo).map(r => r.row + 1));
  const ap = S.lin(at, 10);
  return (
    <>
      {props.frame ? (
        <div style={{position: 'absolute', left: x - 30, top: base - rows * 72 - 70, width: w + 60, height: rows * 72 + 92, border: `3px solid ${rgba(C.slate, 0.7)}`, borderRadius: 18, opacity: ap}}>
          <div style={{position: 'absolute', left: -3, right: -3, top: -3, height: 44, background: rgba(C.slate, 0.25), borderBottom: `3px solid ${rgba(C.slate, 0.7)}`, borderRadius: '16px 16px 0 0', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text, textAlign: 'center', lineHeight: '42px'}}>{props.frame}</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: x - 16, top: base + 6, width: w + 32, height: 8, borderRadius: 4, background: rgba(C.slate, 0.55), opacity: ap}} />
      {label ? <div style={{position: 'absolute', left: x - 16, top: base + 20, width: w + 32, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2.5, textTransform: 'uppercase', color: C.dim, opacity: ap}}>{label}</div> : null}
      {plates.map(p => {
        if (!S.on(p.at, p.d || 0)) return null;
        const r = geo[p.id];
        const sp = S.sp(p.at, p.d || 0, {damping: 16, stiffness: 140});
        const o = p.out === undefined ? 1 : 1 - S.lin(p.out, 8);
        const tr = p.over ? `translateX(${(1 - sp) * 160}px)` : `translateY(${(1 - sp) * -70}px)`;
        const cov = covered(p.id);
        if (cov && props.hideCovered) return null;
        return (
          <div key={p.id} style={{position: 'absolute', left: r.x, top: r.y, opacity: Math.min(1, sp * 1.6) * o, transform: tr, zIndex: p.over ? 2 : 1, ...(props.style?.(p.id) || {})}}>
            <Plate name={p.name} value={p.value} type={p.type} w={r.w} h={r.h} c={p.c} dim={cov ? 0.35 : 0} />
          </div>
        );
      })}
    </>
  );
};

// ================================================================ the constructor tree
/** A node of a value's constructor tree. kind: 'con' (violet node), 'leaf' (gold constant), 'nil' (violet leaf). */
export type TN = {label: string; kind: 'con' | 'leaf' | 'nil'; kids?: TN[]; labs?: string[]};
const leafText = (v: V): string => v.k === 'int' ? (v.n < 0 ? '~' + -v.n : String(v.n)) : v.k === 'real' ? String(v.x) : v.k === 'str' ? `"${v.s}"` : v.k === 'con' ? v.c : '?';
/** The constructor tree of an engine value: lists as :: spines ending in nil, tuples as ( , ) nodes, records as { } nodes. */
export const treeOf = (v: V): TN => {
  if (v.k === 'con' && v.c === '::' && v.a && v.a.k === 'rec') return {label: '::', kind: 'con', kids: [treeOf(v.a.f[0][1]), treeOf(v.a.f[1][1])]};
  if (v.k === 'con' && v.c === 'nil') return {label: 'nil', kind: 'nil'};
  if (v.k === 'rec') {
    if (!v.f.length) return {label: '()', kind: 'leaf'};
    const tuple = v.f.every(([l], i) => l === String(i + 1));
    return {label: tuple ? '( , )' : '{ }', kind: 'con', kids: v.f.map(([, x]) => treeOf(x)), labs: tuple ? undefined : v.f.map(([l]) => l)};
  }
  if (v.k === 'con' && v.a) {
    const kids = v.a.k === 'rec' && v.a.f.length > 1 ? v.a.f.map(([, x]) => treeOf(x)) : [treeOf(v.a)];
    return {label: v.c, kind: 'con', kids};
  }
  return {label: leafText(v), kind: 'leaf'};
};
/** A node of a pattern laid over a constructor tree. */
export type PN = {kind: 'con'; label: string; kids: PN[]; labs?: string[]} | {kind: 'var'; name: string} | {kind: 'wild'} | {kind: 'const'; label: string} | {kind: 'as'; name: string; p: PN} | {kind: 'flex'; kids: PN[]; labs: string[]};
/** The pattern tree of a pattern's source text (as in `val <pattern> = …`); list brackets are expanded to :: spines. */
export const patTree = (src: string): PN => {
  const d = parse(`val ${src} = 0;`).decs[0] as any;
  const go = (p: Pat): PN => {
    switch (p.k) {
      case 'wild': return {kind: 'wild'};
      case 'var': return ['true', 'false'].includes(p.name) ? {kind: 'const', label: p.name} : p.name === 'nil' ? {kind: 'const', label: 'nil'} : {kind: 'var', name: p.name};
      case 'int': return {kind: 'const', label: p.n < 0 ? '~' + -p.n : String(p.n)};
      case 'str': return {kind: 'const', label: `"${p.s}"`};
      case 'con':
        if (p.name === '::' && p.arg && p.arg.k === 'rec') return {kind: 'con', label: '::', kids: p.arg.fields.map(([, q]) => go(q))};
        return {kind: 'con', label: p.name, kids: p.arg ? (p.arg.k === 'rec' && p.arg.fields.length > 1 ? p.arg.fields.map(([, q]) => go(q)) : [go(p.arg)]) : []};
      case 'rec': {
        const tuple = !p.flex && p.fields.length > 1 && p.fields.every(([l], i) => l === String(i + 1));
        if (p.flex) return {kind: 'flex', kids: p.fields.map(([, q]) => go(q)), labs: p.fields.map(([l]) => l)};
        return {kind: 'con', label: tuple ? '( , )' : '{ }', kids: p.fields.map(([, q]) => go(q)), labs: tuple ? undefined : p.fields.map(([l]) => l)};
      }
      case 'list': return p.items.reduceRight<PN>((t, q) => ({kind: 'con', label: '::', kids: [go(q), t]}), {kind: 'const', label: 'nil'});
      case 'as': return {kind: 'as', name: p.name, p: go(p.p)};
      case 'ann': return go(p.p);
    }
  };
  return go(d.binds[0][0]);
};
export type TPos = {x: number; y: number; n: TN; depth: number; leaf: boolean};
/** Places a tree: leaves left to right dx apart, parents centred over their first and last child, levels dy apart.
    Paths: 'r' is the root, 'r.0' its first child, and so on. */
export const layoutTree = (t: TN, x: number, y: number, dx = 150, dy = 120): Record<string, TPos> => {
  const out: Record<string, TPos> = {};
  let col = 0;
  const go = (n: TN, path: string, depth: number): number => {
    if (!n.kids || !n.kids.length) { const px = x + col++ * dx; out[path] = {x: px, y: y + depth * dy, n, depth, leaf: true}; return px; }
    const xs = n.kids.map((k, i) => go(k, `${path}.${i}`, depth + 1));
    const px = (xs[0] + xs[xs.length - 1]) / 2;
    out[path] = {x: px, y: y + depth * dy, n, depth, leaf: false};
    return px;
  };
  go(t, 'r', 0);
  return out;
};
export type NodeStyle = {o?: number; c?: string; glow?: number; dx?: number; dy?: number; hide?: boolean; label?: string; scale?: number};
/** Draws a constructor tree. appear(path) gives each node's cue (default: all at `at`); style(path) adjusts a node. */
export const VTree: React.FC<{t: TN; x: number; y: number; dx?: number; dy?: number; at?: K; appear?: (path: string) => K | undefined; style?: (path: string) => NodeStyle | undefined; s?: number; lay?: Record<string, TPos>}> =
  ({t, x, y, dx = 150, dy = 120, at = 0, appear, style, s = 30, lay}) => {
    const S = useS();
    const L = lay || layoutTree(t, x, y, dx, dy);
    const paths = Object.keys(L);
    const ap = (path: string) => { const a = appear?.(path); return a === undefined ? S.sp(at) : S.sp(a); };
    const st = (path: string) => style?.(path) || {};
    const pos = (path: string) => { const q = L[path], z = st(path); return {x: q.x + (z.dx || 0), y: q.y + (z.dy || 0)}; };
    return (
      <>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {paths.filter(pth => pth !== 'r').map(pth => {
            const parent = pth.slice(0, pth.lastIndexOf('.'));
            const a = ap(pth), b = ap(parent), z = st(pth);
            if (z.hide || st(parent).hide || a <= 0 || b <= 0) return null;
            const P = pos(parent), Q = pos(pth);
            const lab = L[parent].n.labs?.[+pth.slice(pth.lastIndexOf('.') + 1)];
            return (
              <g key={pth} opacity={Math.min(a, b) * (z.o ?? 1)}>
                <line x1={P.x} y1={P.y} x2={lerp(P.x, Q.x, Math.min(1, a))} y2={lerp(P.y, Q.y, Math.min(1, a))} stroke={rgba(CONC, 0.7)} strokeWidth={4} strokeLinecap="round" />
                {lab ? <text x={(P.x + Q.x) / 2 + (Q.x < P.x ? -14 : 14)} y={(P.y + Q.y) / 2} textAnchor={Q.x < P.x ? 'end' : 'start'} fill={CONC} fontFamily={MONO} fontSize={s * 0.72} fontWeight={700}>{lab}</text> : null}
              </g>
            );
          })}
        </svg>
        {paths.map(pth => {
          const a = ap(pth), z = st(pth);
          if (a <= 0 || z.hide) return null;
          const P = pos(pth), n = L[pth].n;
          const label = z.label ?? n.label;
          const glow = z.glow ? `0 0 ${24 * z.glow}px ${rgba(z.c || (n.kind === 'leaf' ? VALC : CONC), 0.9 * z.glow)}` : undefined;
          const sc = (0.6 + 0.4 * Math.min(1, a)) * (z.scale ?? 1);
          const base: React.CSSProperties = {position: 'absolute', left: P.x, top: P.y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: Math.min(1, a * 1.5) * (z.o ?? 1), fontFamily: MONO, fontWeight: 700, whiteSpace: 'pre', boxShadow: glow, backgroundColor: C.bg};
          if (n.kind === 'con') return <div key={pth} style={{...base, minWidth: s * 2, height: s * 2, borderRadius: s, backgroundImage: `radial-gradient(circle at 40% 35%, ${rgba(z.c || CONC, 0.55)}, ${rgba(z.c || CONC, 0.22)})`, border: `3px solid ${z.c || CONC}`, color: C.text, fontSize: s * 0.9, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 8px', boxSizing: 'border-box'}}>{label}</div>;
          if (n.kind === 'nil') return <div key={pth} style={{...base, padding: `${s * 0.12}px ${s * 0.4}px`, borderRadius: 10, backgroundImage: `linear-gradient(${rgba(z.c || CONC, 0.2)}, ${rgba(z.c || CONC, 0.2)})`, border: `3px solid ${z.c || CONC}`, color: z.c || CONC, fontSize: s * 0.9}}>{label}</div>;
          return <div key={pth} style={{...base, padding: `${s * 0.12}px ${s * 0.4}px`, borderRadius: 10, backgroundImage: `linear-gradient(${rgba(z.c || VALC, 0.16)}, ${rgba(z.c || VALC, 0.16)})`, border: `2.5px solid ${rgba(z.c || VALC, 0.9)}`, color: z.c || VALC, fontSize: s}}>{label}</div>;
        })}
      </>
    );
  };
/** Pairs each pattern node with the value-tree path it lands on. `as` patterns map to the same path as their inner pattern. */
export const patPaths = (p: PN, path = 'r', out: {path: string; n: PN}[] = []): {path: string; n: PN}[] => {
  if (p.kind === 'as') { out.push({path, n: p}); patPaths(p.p, path, out); return out; }
  out.push({path, n: p});
  if (p.kind === 'con' || p.kind === 'flex') p.kids.forEach((k, i) => patPaths(k, `${path}.${i}`, out));
  return out;
};
/** A pattern laid over a value tree. drop: 0 (lifted 150 px, invisible) to 1 (seated). bad: paths that flash red.
    Holes (variables) are dashed boxes labelled with their names; `_` is a grey hole; constructors are dashed rings. */
export const PTree: React.FC<{p: PN; lay: Record<string, TPos>; drop: number; lift?: number; bad?: string[]; badP?: number; s?: number; fill?: number; hide?: (path: string) => boolean; pathMap?: Record<string, string>}> =
  ({p, lay, drop, lift = 0, bad = [], badP = 0, s = 30, fill = 0, hide, pathMap = {}}) => {
    if (drop <= 0) return null;
    const off = (1 - drop) * -150 + lift * -150;
    const items = patPaths(p);
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, drop * 4) * (1 - lift), transform: `translateY(${off}px)`}}>
        {items.map(({path, n}, i) => {
          const at = lay[pathMap[path] || path];
          if (!at || hide?.(path)) return null;
          const isBad = bad.includes(path);
          const red = isBad ? badP : 0;
          const col = red > 0 ? ERRC : CONC;
          const base: React.CSSProperties = {position: 'absolute', left: at.x, top: at.y, transform: 'translate(-50%, -50%)', fontFamily: MONO, fontWeight: 700, whiteSpace: 'pre', boxSizing: 'border-box'};
          if (n.kind === 'con' || n.kind === 'flex') return <div key={i} style={{...base, width: s * 2.5, height: s * 2.5, borderRadius: s * 1.25, border: `3px dashed ${col}`, boxShadow: red ? `0 0 ${30 * red}px ${rgba(ERRC, 0.9 * red)}` : undefined}} />;
          if (n.kind === 'const') return <div key={i} style={{...base, top: at.y, padding: `${s * 0.12}px ${s * 0.4}px`, borderRadius: 10, border: `3px dashed ${col}`, background: rgba(col, 0.18 + 0.3 * red), color: col, fontSize: s * 0.9, minWidth: s * 2.2, textAlign: 'center', boxShadow: red ? `0 0 ${30 * red}px ${rgba(ERRC, 0.9 * red)}` : undefined}}>{n.label}</div>;
          if (n.kind === 'as') return <div key={i} style={{...base, top: at.y - s * 2.1, padding: `0 ${s * 0.3}px`, color: CONC, fontSize: s * 0.85, background: rgba(C.bg, 0.85), borderRadius: 8}}>{n.name} as</div>;
          const name = n.kind === 'wild' ? '_' : n.name;
          const hc = n.kind === 'wild' ? C.slate : CONC;
          return (
            <div key={i} style={{...base, width: s * 2.6, height: s * 1.7, borderRadius: 12, border: `3px dashed ${hc}`, background: rgba(hc, 0.1 + 0.25 * fill)}}>
              <div style={{position: 'absolute', left: '50%', top: -s * 1.05, transform: 'translateX(-50%)', color: hc, fontSize: s * 0.85, background: rgba(C.bg, 0.85), padding: '0 8px', borderRadius: 8}}>{name}</div>
            </div>
          );
        })}
      </div>
    );
  };

// ================================================================ pause beats, effects, tags
/** The question card of a pause beat. The kit's <Ring> draws the countdown during the scene's <gap>. */
export const Question: React.FC<{x: number; y: number; w: number; k?: string; children: React.ReactNode; o?: number}> = ({x, y, w, k = 'Pause and try', children, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '22px 30px 26px', borderRadius: 22, background: rgba(C.amber, 0.08), border: `3px solid ${rgba(C.amber, 0.75)}`, opacity: o}}>
    <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.amber, marginBottom: 12}}>{k}</div>
    {children}
  </div>
);
/** A block rendered through HtmlInCanvas so a heavy effect can act on it. Keep it inside the frame and outside CSS masks. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x: number; y: number; t?: string}> = ({x, y, t = 'illustration'}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
/** Small mono text placed absolutely. */
export const Mono: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; o?: number; center?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, s = 30, c = C.text, w, o = 1, center, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: MONO, fontSize: s, color: c, opacity: o, whiteSpace: 'pre', textAlign: center ? 'center' : undefined, fontWeight: 600, ...style}}>{children}</div>
);
/** A caption in the sans face, placed absolutely. */
export const Cap: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; o?: number; center?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, s = 28, c = C.dim, w, o = 1, center, wt = 600, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: FONT, fontSize: s, fontWeight: wt, color: c, opacity: o, textAlign: center ? 'center' : undefined, lineHeight: 1.25, ...style}}>{children}</div>
);

export {interpolate, CL, T};
