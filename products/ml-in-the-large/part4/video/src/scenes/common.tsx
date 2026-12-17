// Pieces shared by Part 4's scenes: word lookup and the pause-beat card (as in Part 1), the interpreter's wire
// with its tc / eval toggles (S0002, S0203, called back in S0202), an abstract-syntax-tree drawer (S0101),
// the build board (S0202, called back from Part 2) and a few small tags.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {ez, lerp, clamp01, paintSml, Lab, Pos} from '../motifs';
import type {ANode} from '../minml';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
/** Scene-local frame of the nth occurrence (0-based) of an exact spoken word (punctuation ignored, case-insensitive). */
export const wordF = (id: string, word: string, nth = 0) => {
  let k = 0;
  const want = word.toLowerCase();
  for (const w of TIMING[id].words) {
    if (w.w.toLowerCase().replace(/[^a-z0-9'-]/g, '') === want && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  }
  throw new Error(`${id}: no word "${word}" #${nth}`);
};

/** The question shown during a countdown (same card as Part 1). */
export const Question: React.FC<{x: number; y: number; w: number; o?: number; children?: React.ReactNode}> = ({x, y, w, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', padding: '20px 30px', borderRadius: 20, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.55)}`, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
    <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.amber, marginBottom: 6}}>Your turn</div>
    {children}
  </div>
);
export const code = (t: string) => <span style={{fontFamily: MONO, fontSize: '0.9em', whiteSpace: 'pre'}}>{paintSml(t)}</span>;

/** A Mini ML reply string, as interpret returns it (green when it is a value and type, amber when a message). */
export const Reply: React.FC<{x: number; y: number; t: string; s?: number; o?: number; w?: number; center?: boolean}> = ({x, y, t, s = 30, o = 1, w, center}) => {
  const msg = !/ : /.test(t) || /Error|implemented/.test(t);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: MONO, fontSize: s, fontWeight: 700, color: msg ? C.amber : C.green, whiteSpace: 'pre', opacity: o}}>"{t}"</div>;
};

// ================================================================ the toggles
/** A toggle switch: on = knob right, teal; off = knob left, grey. off is 0..1. */
export const Toggle: React.FC<{x: number; y: number; label: string; off: number; s?: number; o?: number}> = ({x, y, label, off, s = 1, o = 1}) => {
  const w = 96 * s, h = 48 * s, r = 19 * s;
  const on = 1 - off;
  const col = on > 0.5 ? C.teal : C.dim;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: h / 2, background: rgba(col, 0.18 + 0.2 * on), border: `${3 * s}px solid ${col}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: lerp(6 * s, w - 2 * r - 6 * s, on), top: h / 2 - r, width: 2 * r, height: 2 * r, borderRadius: r, background: col, boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: -60, width: w + 120, top: h + 6 * s, textAlign: 'center', fontFamily: MONO, fontSize: 26 * s, fontWeight: 700, color: col}}>{label}</div>
    </div>
  );
};

// ================================================================ the interpreter's wire
/** Geometry of the wire (absolute frame coordinates). */
export const W = {
  input: {x: 200, y: 560}, parser: {x: 520, y: 560}, ast: {x: 840, y: 560}, split: {x: 1010, y: 560},
  tcT: {x: 1110, y: 400}, evT: {x: 1110, y: 720}, tc: {x: 1370, y: 400}, ev: {x: 1370, y: 720}, join: {x: 1560, y: 560}, reply: {x: 1720, y: 560},
};
const polyAt = (pts: Pos[], t: number): Pos => {
  const seg: number[] = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); seg.push(d); L += d; }
  let want = clamp01(t) * L;
  for (let i = 1; i < pts.length; i++) {
    if (want <= seg[i - 1] || i === pts.length - 1) { const u = seg[i - 1] ? Math.min(1, want / seg[i - 1]) : 1; return {x: lerp(pts[i - 1].x, pts[i].x, u), y: lerp(pts[i - 1].y, pts[i].y, u)}; }
    want -= seg[i - 1];
  }
  return pts[pts.length - 1];
};
export const PATH_TC: Pos[] = [W.input, W.parser, W.ast, W.split, {x: W.split.x + 60, y: W.tcT.y}, W.tc];
export const PATH_EV: Pos[] = [W.ast, W.split, {x: W.split.x + 60, y: W.evT.y}, W.ev];
/** The interpreter drawn as one wire: string → parser → abstract syntax tree → (type checker | evaluator) → reply.
    draw: the trunk draws in (0..1); branch: the two branches and the join (0..1); tcOff/evOff flick the toggles;
    toggles: their opacity; token: a string travelling along a path at t (0..1); hot: which box glows. */
export const Wire: React.FC<{draw: number; branch: number; toggles?: number; tcOff?: number; evOff?: number; input?: string;
  token?: {s: string; path: Pos[]; t: number; o?: number}; hot?: {tc?: string; ev?: string}; reply?: React.ReactNode; o?: number}> =
  ({draw, branch, toggles = 0, tcOff = 0, evOff = 0, input = '"1+2"', token, hot = {}, reply, o = 1}) => {
    const box = (p: Pos, w: number, label: string, sub: string | null, a: number, glow?: string) => a <= 0 ? null : (
      <div style={{position: 'absolute', left: p.x - w / 2, top: p.y - 52, width: w, height: 104, boxSizing: 'border-box', borderRadius: 18, opacity: clamp01(a * 1.5),
        background: glow ? `linear-gradient(${rgba(glow, 0.3)}, ${rgba(glow, 0.3)}), ${C.panel}` : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${glow || rgba(C.blue, 0.8)}`,
        boxShadow: glow ? `0 0 30px ${rgba(glow, 0.6)}` : '0 12px 30px rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.85 + 0.15 * clamp01(a)})`}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>{label}</div>
        {sub ? <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>{sub}</div> : null}
      </div>
    );
    const seg = (a: Pos, b: Pos, p: number, dim = 0) => p <= 0 ? null : <line x1={a.x} y1={a.y} x2={lerp(a.x, b.x, clamp01(p))} y2={lerp(a.y, b.y, clamp01(p))} stroke={rgba(C.slate, 0.75 * (1 - 0.7 * dim))} strokeWidth={6} strokeLinecap="round" strokeDasharray={dim > 0.5 ? '10 12' : undefined} />;
    const d1 = clamp01(draw * 3), d2 = clamp01(draw * 3 - 1), d3 = clamp01(draw * 3 - 2);
    const tT = {x: W.split.x + 60, y: W.tcT.y}, eT = {x: W.split.x + 60, y: W.evT.y};
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {seg(W.input, W.parser, d1)}{seg(W.parser, W.ast, d2)}{seg(W.ast, W.split, d3)}
          {seg(W.split, tT, branch * 2)}{seg(tT, W.tc, branch * 2 - 1, tcOff)}
          {seg(W.split, eT, branch * 2)}{seg(eT, W.ev, branch * 2 - 1, evOff)}
          {seg(W.tc, {x: W.join.x, y: W.tc.y}, branch * 2 - 1)}{seg(W.ev, {x: W.join.x, y: W.ev.y}, branch * 2 - 1)}
          {seg({x: W.join.x, y: W.tc.y}, {x: W.join.x, y: W.ev.y}, branch * 2 - 1)}{seg(W.join, W.reply, branch * 2 - 1)}
        </svg>
        {d1 > 0 && !token ? <div style={{position: 'absolute', left: W.input.x - 120, top: W.input.y - 40, width: 240, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.green, opacity: d1, background: C.bg, borderRadius: 12, padding: '6px 0'}}>{input}</div> : null}
        {d1 > 0 ? <Lab x={W.input.x - 120} y={W.input.y + 44} w={240} center s={22} o={d1}>string</Lab> : null}
        {box(W.parser, 220, 'parser', 'given', d1)}
        {box(W.ast, 230, 'syntax tree', 'Expression', d2)}
        {box(W.tc, 300, 'type checker', null, branch * 2 - 1, hot.tc)}
        {box(W.ev, 300, 'evaluator', null, branch * 2 - 1, hot.ev)}
        <Toggle x={W.tcT.x} y={W.tcT.y} label="tc" off={tcOff} o={toggles} />
        <Toggle x={W.evT.x} y={W.evT.y} label="eval" off={evOff} o={toggles} />
        {tcOff > 0.5 && toggles > 0 ? <Lab x={W.tc.x - 150} y={W.tc.y - 92} w={300} center s={22} c={C.dim} o={toggles}>(disabled)</Lab> : null}
        {evOff > 0.5 && toggles > 0 ? <Lab x={W.ev.x - 150} y={W.ev.y + 60} w={300} center s={22} c={C.dim} o={toggles}>(disabled)</Lab> : null}
        {branch > 0.5 ? <div style={{position: 'absolute', left: W.reply.x - 10, top: W.reply.y - 22, width: 20, height: 44, borderRadius: 8, background: C.slate, opacity: clamp01(branch * 2 - 1)}} /> : null}
        {branch > 0.5 && !reply ? <Lab x={W.reply.x - 90} y={W.reply.y + 34} w={180} center s={22} o={clamp01(branch * 2 - 1)}>reply</Lab> : null}
        {reply}
        {token ? (() => { const p = polyAt(token.path, token.t); return <div style={{position: 'absolute', left: p.x - 110, top: p.y - 30, width: 220, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.green, opacity: token.o ?? 1}}><span style={{background: rgba(C.bg, 0.92), border: `2px solid ${rgba(C.green, 0.7)}`, borderRadius: 12, padding: '2px 14px'}}>{token.s}</span></div>; })() : null}
      </div>
    );
  };

// ================================================================ abstract syntax trees
type Laid = {n: ANode; x: number; y: number; kids: Laid[]};
const layout = (n: ANode, x0: number, y: number, unit: number, dy: number): Laid & {w: number} => {
  if (!n.kids.length) return {n, x: x0 + unit / 2, y, kids: [], w: unit};
  let x = x0; const kids: (Laid & {w: number})[] = [];
  for (const k of n.kids) { const l = layout(k, x, y + dy, unit, dy); kids.push(l); x += l.w; }
  return {n, x: (kids[0].x + kids[kids.length - 1].x) / 2, y, kids, w: x - x0};
};
const flat = (l: Laid, out: Laid[] = []) => { out.push(l); l.kids.forEach(k => flat(k, out)); return out; };
/** Node positions of a tree laid out with leaves `unit` apart, root at (cx, y). Keys: '' root, '0', '01', … */
export const astPos = (t: ANode, cx: number, y: number, unit: number, dy: number): Record<string, Pos> => {
  const l = layout(t, 0, y, unit, dy);
  const off = cx - l.x;
  const out: Record<string, Pos> = {};
  const walk = (n: Laid, k: string) => { out[k] = {x: n.x + off, y: n.y}; n.kids.forEach((c, i) => walk(c, k + i)); };
  walk(l, '');
  return out;
};
/** Draws an abstract syntax tree: one box per node, labels from the computed tree. nodeO: opacity per key. */
export const AstTree: React.FC<{t: ANode; pos: Record<string, Pos>; s?: number; nodeO?: (k: string) => number; color?: string; o?: number}> = ({t, pos, s = 24, nodeO = () => 1, color = C.blue, o = 1}) => {
  const nodes: {k: string; n: ANode}[] = [];
  const walk = (n: ANode, k: string) => { nodes.push({k, n}); n.kids.forEach((c, i) => walk(c, k + i)); };
  walk(t, '');
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {nodes.filter(({k}) => k.length).map(({k}) => {
          const p = pos[k.slice(0, -1)], q = pos[k];
          const eo = Math.min(nodeO(k), nodeO(k.slice(0, -1)));
          return eo > 0 ? <line key={k} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={rgba(C.slate, 0.7)} strokeWidth={4} opacity={eo} /> : null;
        })}
      </svg>
      {nodes.map(({k, n}) => {
        const no = nodeO(k);
        if (no <= 0) return null;
        return <div key={k} style={{position: 'absolute', left: pos[k].x - 200, top: pos[k].y - s, width: 400, display: 'flex', justifyContent: 'center', opacity: no}}>
          <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, padding: `${s * 0.35}px ${s * 0.7}px`, borderRadius: 12, whiteSpace: 'pre', background: `linear-gradient(180deg, ${rgba(color, 0.28)}, ${rgba(color, 0.12)}), ${C.bg}`, border: `3px solid ${rgba(color, 0.9)}`}}>{n.label}</div>
        </div>;
      })}
    </div>
  );
};

// ================================================================ the build board (copied from Part 2, read-only, so the callback matches)
export type BBlock = {id: string; x: number; y: number; t: string; sub?: string; c?: string; f: number};
export type BWire = {a: string; b: string; f: number};
/** A board of structure blocks (dropped in on frame f) and wires (argument → user). trace: wires to draw thick in a colour. */
export const BuildBoard: React.FC<{blocks: BBlock[]; wires: BWire[]; bw?: number; bh?: number; trace?: {a: string; b: string; c: string; p: number}[]; tint?: Record<string, {c: string; p: number}>; o?: number}> = ({blocks, wires, bw = 250, bh = 92, trace = [], tint = {}, o = 1}) => {
  const S = useS();
  const B = Object.fromEntries(blocks.map(b => [b.id, b]));
  const drop = (b: BBlock) => (S.f < b.f ? 0 : ez(S, b.f, 14));
  const mid = (id: string) => ({x: B[id].x + bw / 2, y: B[id].y + bh / 2});
  const path = (a: string, b: string) => {
    const A = mid(a), Bp = mid(b);
    const y1 = B[a].y + bh, y2 = B[b].y;
    return `M${A.x},${y1} C${A.x},${(y1 + y2) / 2} ${Bp.x},${(y1 + y2) / 2} ${Bp.x},${y2}`;
  };
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {wires.map((w, i) => {
          const p = S.f < w.f ? 0 : ez(S, w.f, 16);
          if (p <= 0) return null;
          return <path key={i} d={path(w.a, w.b)} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={4} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - p)} />;
        })}
        {trace.map((t, i) => t.p > 0 ? <path key={'t' + i} d={path(t.a, t.b)} fill="none" stroke={t.c} strokeWidth={9} strokeLinecap="round" strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - t.p)} /> : null)}
      </svg>
      {blocks.map(b => {
        const d = drop(b);
        if (d <= 0) return null;
        const col = tint[b.id] && tint[b.id].p > 0 ? tint[b.id].c : b.c || C.blue;
        const tp = tint[b.id]?.p ?? 0;
        return (
          <div key={b.id} style={{position: 'absolute', left: b.x, top: b.y - (1 - d) * 60, width: bw, height: bh, opacity: d, boxSizing: 'border-box', borderRadius: 16,
            background: `linear-gradient(${rgba(col, 0.26 + 0.14 * tp)}, ${rgba(col, 0.12 + 0.1 * tp)}), ${C.bg}`, border: `3px solid ${rgba(col, 0.9)}`, boxShadow: tp > 0 ? `0 0 ${34 * tp}px ${rgba(col, 0.6)}` : '0 12px 28px rgba(0,0,0,0.45)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: b.t ? C.text : C.dim}}>{b.t || '(unnamed)'}</div>
            {b.sub ? <div style={{fontFamily: MONO, fontSize: 19, fontWeight: 600, color: C.dim, marginTop: 2}}>{b.sub}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

/** A struck-through span whose line draws in with p. */
export const Strike: React.FC<{p: number; c?: string; children?: React.ReactNode}> = ({p, c = C.red, children}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>{children}<span style={{position: 'absolute', left: 0, top: '52%', height: 4, width: `${clamp01(p) * 100}%`, background: c, borderRadius: 2}} /></span>
);
export {ez, lerp, clamp01};
