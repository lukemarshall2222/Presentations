// Recurring pieces of Logic Plus Control:
//   the Prolog engine   a port of check/miniprolog.py (leftmost goal, first rule, depth-first, cut, no occurs check,
//                       undefined predicates fail). Every answer on screen is computed:
//                         ask(PROGRAM, 'append(X, [c,d], [a,b,c,d])')  -> {sols: [[['X','[a,b]']]], status: 'no'}
//                       status: 'no' = no more answers, 'more' = stopped after max, 'infinite' = the next request runs forever
//   trace()             the search tree of a query, node by node, with substitutions on the edges; layoutTree() places it
//   SearchTree          draws a traced tree (recurring from S5)
//   PlListing, Pl1      Prolog code cards: '?-' queries, '>' replies (indented, teal), '%' comments
//   Cells               box-and-arrow list cells, with an end marker (open lists, queues, difference lists)
//   MusicBox            the music box: pinned drum = logic, crank = control (S0.2, S7.2)
//   Fx, Illus, PROGS    effect wrapper, "for example" tag, the programs used in the video
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, interpolate, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- colours
export const VARC = C.gold, ATOMC = C.text, NUMC = C.amber, OPC = C.violet, CUTC = C.red, REPLY = C.teal, COMC = C.dim, FUNC = C.blue;

export * from './prolog';
import {ask, solText, TNode} from './prolog';

// ================================================================ code cards
/** Colours one line of Prolog: variables gold, numbers amber, ':-' and '?-' violet, '!' red, functors blue, '%' comments dim. */
export const paintPl = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let i = 0; let k = 0;
  const push = (t: string, c: string, w = 600) => out.push(<span key={k++} style={{color: c, fontWeight: w}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i); let m: RegExpMatchArray | null;
    if ((m = rest.match(/^%.*/))) { push(m[0], COMC, 500); break; }
    if ((m = rest.match(/^(:-|\?-)/))) { push(m[0], OPC, 700); i += m[0].length; continue; }
    if ((m = rest.match(/^!/))) { push('!', CUTC, 800); i += 1; continue; }
    if ((m = rest.match(/^[A-Z_][A-Za-z0-9_′']*/))) { push(m[0], VARC); i += m[0].length; continue; }
    if ((m = rest.match(/^[a-z][A-Za-z0-9_]*(?=\()/))) { push(m[0], FUNC, 700); i += m[0].length; continue; }
    if ((m = rest.match(/^\d+/))) { push(m[0], NUMC); i += m[0].length; continue; }
    if ((m = rest.match(/^[a-z][A-Za-z0-9_]*/))) { push(m[0], ATOMC); i += m[0].length; continue; }
    push(rest[0], C.slate, 500); i += 1;
  }
  return out;
};
export type LHL = {at: K; a: number; b: number; c?: string; until?: K};
/** A Prolog code card. Lines starting with '>' are system replies: indented, teal, italic, without the '>'.
    hl highlights lines a..b (1-based) from a cue. show(i) (0-based line) can hide lines until they are typed. */
export const PlListing: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; hl?: LHL[]; o?: number; color?: string; show?: (i: number) => number; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 26, title, code, hl = [], o = 1, color = C.slate, show, style}) => {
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
            const vis = show ? show(i) : 1;
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: reply ? REPLY : C.text, fontStyle: reply ? 'italic' : undefined, fontWeight: reply ? 600 : undefined, opacity: vis * (ch ? (inHL ? 1 : 1 - 0.6 * p) : 1), padding: `0 ${s * 0.9}px 0 ${s * (reply ? 2.4 : 0.9)}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {reply ? ln.slice(1).trimStart() : paintPl(ln || ' ')}
              </div>
            );
          })}
        </div>
      </div>
    );
  };
/** The y of the middle of line i (1-based) of a PlListing at y with size s. */
export const lineY = (y: number, s: number, i: number, title = false) => y + 2 + (title ? s * 0.78 * 1.2 + s * 0.68 + 1 : 0) + s * 0.5 + (i - 0.5) * s * 1.42;
export const charW = (s: number) => s * 0.6; // JetBrains Mono advance
/** One line of Prolog, coloured, no card. */
export const Pl1: React.FC<{x: number; y: number; t: string; s?: number; o?: number; plain?: string; style?: React.CSSProperties}> = ({x, y, t, s = 34, o = 1, plain, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 600, color: plain || C.text, whiteSpace: 'pre', opacity: o, ...style}}>{plain ? t : paintPl(t)}</div>
);
/** A query and its replies as listing text: '?- q.' then '> …' lines. Shows up to n answers. Between answers the user
    types ';'. If more answers exist after the n-th, the listing stops there (the user pressed return). Otherwise it ends
    with 'no', or with '[ infinite computation ]' when the next request runs forever. A query that binds nothing prints 'yes'. */
export const session = (program: string, query: string, n = 6, opts: {stop?: boolean} = {}) => {
  if (opts.stop) { // the user presses return after the n-th answer: no ';', no final 'no'
    const a = ask(program, query, n);
    const lines = [`?- ${query}.`];
    if (!a.sols.length) lines.push(a.status === 'infinite' ? '> [ infinite computation ]' : '> no');
    a.sols.forEach((s, i) => lines.push('> ' + solText(s) + (i < a.sols.length - 1 ? ' ;' : '')));
    return lines.join('\n');
  }
  const a = ask(program, query, n + 1);
  const shown = a.sols.slice(0, n); const more = a.sols.length > n;
  const lines = [`?- ${query}.`];
  if (!shown.length) { lines.push(a.status === 'infinite' ? '> [ infinite computation ]' : '> no'); return lines.join('\n'); }
  shown.forEach((s, i) => {
    const last = i === shown.length - 1;
    if (!s.length) { lines.push('> yes'); return; }
    lines.push('> ' + solText(s) + (!last || !more ? ' ;' : ''));
  });
  const lastSol = shown[shown.length - 1];
  if (!more && lastSol.length) lines.push(a.status === 'infinite' ? '> [ infinite computation ]' : '> no');
  return lines.join('\n');
};

// ================================================================ search trees
export type TPos = {x: number; y: number};
/** Tidy layout: leaves get consecutive slots left to right, a parent sits over the middle of its children. */
export const layoutTree = (nodes: TNode[], dx = 300, dy = 110, include: (n: TNode) => boolean = () => true): Record<number, TPos> => {
  const pos: Record<number, TPos> = {}; let slot = 0;
  const go = (id: number): number => {
    const n = nodes[id]; const kids = n.kids.filter(k => include(nodes[k]));
    if (!kids.length) { const x = slot++ * dx; pos[id] = {x, y: n.depth * dy}; return x; }
    const xs = kids.map(go); const x = (xs[0] + xs[xs.length - 1]) / 2; pos[id] = {x, y: n.depth * dy}; return x;
  };
  if (nodes.length) go(0);
  return pos;
};
/** Draws a traced search tree at (x, y). shown(id) in 0..1 reveals nodes; hot(id) lights one. Pruned nodes are dotted and grey,
    'yes' leaves green with their answer, dead ends get 'backtrack' in red, 'more' nodes an ellipsis. */
export const SearchTree: React.FC<{nodes: TNode[]; x: number; y: number; dx?: number; dy?: number; s?: number; pos?: Record<number, TPos>; shown?: (id: number) => number; hot?: (id: number) => number; edges?: boolean; showAns?: boolean; include?: (n: TNode) => boolean; boxW?: number}> =
  ({nodes, x, y, dx = 300, dy = 110, s = 22, pos: pos0, shown = () => 1, hot = () => 0, edges = true, showAns = true, include = () => true, boxW}) => {
    const pos = pos0 || layoutTree(nodes, dx, dy, include);
    const vis = nodes.filter(n => pos[n.id] && include(n));
    return (
      <div style={{position: 'absolute', left: x, top: y}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          {vis.filter(n => n.parent !== null && pos[n.parent!]).map(n => {
            const a = pos[n.parent!], b = pos[n.id]; const o = shown(n.id);
            return <line key={n.id} x1={a.x} y1={a.y + s * 0.9} x2={b.x} y2={b.y - s * 0.9} stroke={n.kind === 'pruned' ? rgba(C.dim, 0.6) : C.line} strokeWidth={3} strokeDasharray={n.kind === 'pruned' ? '6 8' : undefined} opacity={o} />;
          })}
        </svg>
        {vis.map(n => {
          const p = pos[n.id]; const o = shown(n.id); if (o <= 0) return null;
          const h = hot(n.id); const pr = n.kind === 'pruned';
          const col = n.kind === 'yes' ? C.green : n.kind === 'fail' ? C.red : pr ? C.dim : C.blue;
          const par = n.parent !== null ? pos[n.parent] : null;
          return (
            <React.Fragment key={n.id}>
              {edges && n.edge && par ? <div style={{position: 'absolute', left: (par.x + p.x) / 2 + 10, top: (par.y + p.y) / 2 - s * 0.55, fontFamily: MONO, fontSize: s * 0.78, color: C.violet, whiteSpace: 'nowrap', opacity: o}}>{n.edge}</div> : null}
              <div style={{position: 'absolute', left: p.x, top: p.y, transform: 'translate(-50%,-50%)', opacity: o * (pr ? 0.55 : 1), width: boxW, textAlign: 'center'}}>
                <div style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.5}px`, borderRadius: 10, border: `2px ${pr ? 'dashed' : 'solid'} ${rgba(col, 0.6 + 0.4 * h)}`, background: rgba(col, 0.1 + 0.18 * h), fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', boxShadow: h > 0 ? `0 0 ${18 * h}px ${rgba(col, 0.6)}` : undefined}}>
                  {n.kind === 'yes' ? <span style={{color: C.green, fontWeight: 800}}>yes</span> : n.kind === 'more' ? '⋮' : paintPl(n.goal)}
                </div>
                {n.kind === 'yes' && showAns && n.ans ? <div style={{fontFamily: MONO, fontSize: s * 0.82, color: C.green, marginTop: 4, whiteSpace: 'nowrap'}}>{n.ans}</div> : null}
                {n.kind === 'fail' ? <div style={{fontFamily: FONT, fontSize: s * 0.85, fontWeight: 700, color: C.red, marginTop: 4}}>backtrack</div> : null}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    );
  };

// ================================================================ list cells
/** Box-and-arrow list cells from (x, y): one box per item, arrows between, then the tail: '[]', a variable name
    (dashed circle: an end marker), or null (nothing drawn; e.g. under a pixel cloud). shown(i) reveals cell i. */
export const Cells: React.FC<{x: number; y: number; items: string[]; tail?: string | null; cw?: number; ch?: number; gap?: number; s?: number; shown?: (i: number) => number; color?: string; tailColor?: string; o?: number}> =
  ({x, y, items, tail = '[]', cw = 96, ch = 72, gap = 70, s = 34, shown = () => 1, color = C.blue, tailColor = C.gold, o = 1}) => {
    const step = cw + gap;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          {items.map((_, i) => {
            const sh = shown(i + 1 <= items.length - 1 ? i + 1 : i); void sh;
            const x1 = i * step + cw, x2 = (i + 1) * step - 8, yy = ch / 2; const op = Math.min(shown(i), i + 1 < items.length ? shown(i + 1) : tail ? 1 : 0);
            if (i + 1 >= items.length && !tail) return null;
            return <g key={i} opacity={op}><line x1={x1} y1={yy} x2={x2 - 10} y2={yy} stroke={C.slate} strokeWidth={4} /><polygon points={`${x2},${yy} ${x2 - 16},${yy - 9} ${x2 - 16},${yy + 9}`} fill={C.slate} /></g>;
          })}
        </svg>
        {items.map((it, i) => (
          <div key={i} style={{position: 'absolute', left: i * step, top: 0, width: cw, height: ch, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${rgba(color, 0.9)}`, background: rgba(color, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, opacity: shown(i)}}>{it}</div>
        ))}
        {tail ? (
          <div style={{position: 'absolute', left: items.length * step, top: ch / 2 - 30, height: 60, minWidth: 60, padding: '0 10px', boxSizing: 'border-box', borderRadius: tail === '[]' ? 10 : 30, border: tail === '[]' ? `2px solid ${C.dim}` : `3px dashed ${tailColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s * 0.85, fontWeight: 700, color: tail === '[]' ? C.dim : tailColor}}>{tail}</div>
        ) : null}
      </div>
    );
  };
export const cellX = (i: number, cw = 96, gap = 70) => i * (cw + gap);

// ================================================================ the music box (S0.2, S7.2)
/** A music box seen from the front: a wooden case, a brass drum with one column of pins per rule (labels beneath),
    a comb whose teeth light under the playhead, and a crank on the right.
    pins: how many rules are pressed in (fractional = the next one sliding in). play: playhead position 0..1 across the drum
    (or null). crank: crank angle in degrees. loopCol: a column the playhead is stuck on (drawn red). */
export const MusicBox: React.FC<{x: number; y: number; w?: number; rules: string[]; pins?: number; play?: number | null; crank?: number; loopCol?: number | null; o?: number; labels?: boolean; drumLabel?: string; crankLabel?: string; s?: number}> =
  ({x, y, w = 1100, rules, pins = rules.length, play = null, crank = 0, loopCol = null, o = 1, labels = true, drumLabel = 'logic', crankLabel = 'control', s = 22}) => {
    const h = w * 0.36, dx = w * 0.08, dw = w * 0.74, dy = h * 0.2, dh = h * 0.42;
    const n = Math.max(1, rules.length); const colW = dw / n;
    const playX = play === null ? null : dx + play * dw;
    const pinRows = [0.2, 0.42, 0.64, 0.86];
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w + w * 0.2, height: h + 160, opacity: o}}>
        <svg width={w + w * 0.2} height={h + 20} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <defs>
            <linearGradient id="mbwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a33" /><stop offset="1" stopColor="#5a3820" /></linearGradient>
            <linearGradient id="mbdrum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f7a3c" /><stop offset="0.35" stopColor="#f1d98a" /><stop offset="0.6" stopColor="#c9a84f" /><stop offset="1" stopColor="#6b5a28" /></linearGradient>
          </defs>
          <rect x={0} y={0} width={w} height={h} rx={22} fill="url(#mbwood)" stroke="#3b2414" strokeWidth={4} />
          <rect x={dx - 10} y={dy - 10} width={dw + 20} height={dh + 20} rx={14} fill="#2a1a0e" />
          <rect x={dx} y={dy} width={dw} height={dh} rx={dh / 2.4} fill="url(#mbdrum)" />
          {rules.map((_, i) => {
            const vis = clamp01(pins - i); if (vis <= 0) return null;
            const cx = dx + (i + 0.5) * colW; const lit = playX !== null && Math.abs(playX - cx) < colW / 2; const bad = loopCol === i;
            return pinRows.map((r, j) => (j + i) % 2 === 0 || j === 1 ? <circle key={i + '-' + j} cx={cx + (j - 1.5) * colW * 0.12} cy={dy + r * dh} r={6.5} fill={bad ? C.red : lit ? '#fff7d6' : '#3a2c10'} opacity={vis} transform={`translate(0,${(1 - vis) * -30})`} /> : null);
          })}
          {/* comb */}
          {Array.from({length: Math.round(dw / 26)}).map((_, k) => {
            const cx = dx + 13 + k * 26; const lit = playX !== null && Math.abs(playX - cx) < colW / 2;
            return <rect key={k} x={cx - 8} y={dy + dh + 16} width={16} height={h * 0.2} rx={4} fill={lit ? '#fff1b8' : '#b9b3a3'} opacity={lit ? 1 : 0.75} />;
          })}
          {playX !== null ? <line x1={playX} y1={dy - 14} x2={playX} y2={dy + dh + 14} stroke={loopCol !== null ? C.red : C.teal} strokeWidth={5} strokeLinecap="round" /> : null}
          {/* crank */}
          <g transform={`translate(${w + w * 0.04},${dy + dh / 2})`}>
            <rect x={-w * 0.04} y={-8} width={w * 0.04} height={16} fill="#6c6c6c" />
            <g transform={`rotate(${crank})`}>
              <rect x={-8} y={-8} width={16} height={h * 0.34} rx={8} fill="#a7a7a7" />
              <circle cx={0} cy={h * 0.34} r={16} fill="#d8d0c0" stroke="#6c6c6c" strokeWidth={3} />
            </g>
            <circle r={14} fill="#888" />
          </g>
        </svg>
        {labels ? rules.map((r, i) => (
          <div key={i} style={{position: 'absolute', left: dx + i * colW, top: h + 18, width: colW, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.text, opacity: clamp01(pins - i), whiteSpace: 'nowrap', overflow: 'visible'}}>
            <div style={{display: 'inline-block', transform: colW < 220 ? 'scale(0.85)' : undefined}}>{paintPl(r)}</div>
          </div>
        )) : null}
        <div style={{position: 'absolute', left: dx, top: -46, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold}}>{drumLabel}</div>
        <div style={{position: 'absolute', left: w - 40, top: -46, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.teal}}>{crankLabel}</div>
      </div>
    );
  };

// ================================================================ effects and tags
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

export {interpolate, CL, T};
