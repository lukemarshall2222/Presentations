// The instance table: a recurring element of all four Evidence, Please videos (shared; built in Part 1, copied byte for byte
// into parts 2-4; do not edit per part). A narrow ruled panel headed "instances". Each row reads `Class Type ... ↦ implementation`.
// It is a drawing of what Lean does (tag it "illustration" the first time in each video), not real output.
//
//   rows     oldest first; each new row (with `at`) drops in on top and pushes the older ones down (newest on top).
//            A `miss` row is a failed search: an empty rose row at the foot, named. It appears at its `at`, or when a
//            lookup reaches it.
//   lookups  a marker runs down from the top, past every row above the target, and stops: a found row lights green
//            (or `c`); a miss row appears. `cols` lights only those type cells of the found row. `back` returns it.
//   needs    dashed links on the table's left: from one row down (or up) to another row it needs, or out to a point
//            outside the table with a label (e.g. "whoever calls").
//   per row  `tint` washes a superseded row in slate from a cue; `fx` renders the row through heavy effects (Fx);
//            `lit` lights it; `ghost` hides its contents (space kept) so a scene can draw a copy being pulled out;
//            `faint` draws library rows dim; `out` removes it (the rows below close up).
//   cells    a string (painted as Lean: types teal, numbers gold), or {t, c, empty, at, node}: `empty` is a dashed blank
//            cell (filled with t on `at`, if given), `at` fills a cell on a cue, `node` puts any picture in the cell.
// Everything is timed from cues (or frame numbers) through useS(). Use instGeom with the same props to point at rows.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {paintLean, fixW} from './lean';
import {Fx} from './motifs';

type K = string | number;
type S_ = ReturnType<typeof useS>;
export type ICell = string | {t?: string; c?: string; empty?: boolean; at?: K; node?: React.ReactNode; w?: number};
export type ILit = {at: K; until?: K; c?: string};
export type IRow = {
  id: string; cls: string; args?: ICell[]; impl?: string; arrow?: string; implC?: string;
  at?: K; out?: K; miss?: boolean; tint?: K; fx?: any[]; lit?: ILit[]; ghost?: K; faint?: boolean; note?: string;
};
// cols: which type cells to light on arrival (1 = the first type cell), instead of the whole row
export type ILookup = {at: K; to: string; per?: number; hold?: number; back?: boolean; c?: string; cols?: number[]; faint?: boolean; out?: K};
export type INeed = {from: string; to: string | {x: number; y: number; label?: string}; at: K; c?: string; dur?: number; out?: K};
export type ITableProps = {
  x: number; y: number; w?: number; s?: number; rows: IRow[]; lookups?: ILookup[]; needs?: INeed[];
  at?: K; out?: K; title?: string; tag?: string | null; dim?: number;
};

const cellText = (c: ICell) => (typeof c === 'string' ? c : c.t ?? '');
const cellW = (c: ICell) => (typeof c === 'string' ? Array.from(c).length : c.w ?? Array.from(c.t ?? '').length);

/** Sizes that don't change with the frame. */
const metrics = (p: ITableProps) => {
  const s = p.s ?? 24, cw = s * 0.6, rowH = Math.round(s * 1.85), gut = Math.round(s * 1.3), pad = Math.round(s * 0.6);
  const head = Math.round(s * 2.1);
  const nArgs = Math.max(0, ...p.rows.map(r => (r.args ?? []).length));
  const colW: number[] = [Math.max(...p.rows.map(r => Array.from(r.cls).length))];
  for (let i = 0; i < nArgs; i++) colW.push(Math.max(1, ...p.rows.map(r => (r.args && r.args[i] !== undefined ? cellW(r.args[i]) : 0))));
  const arrowW = 1, implW = Math.max(0, ...p.rows.map(r => Array.from(r.impl ?? '').length));
  const gapC = 1; // one column between cells
  const colX: number[] = []; let acc = 0;
  colW.forEach((w, i) => { colX.push(acc); acc += w + gapC; });
  const arrowX = acc, implX = acc + arrowW + gapC;
  const natural = gut + pad + (implX + implW) * cw + pad * 1.5;
  const W = Math.max(p.w ?? 0, Math.ceil(natural), 240);
  return {s, cw, rowH, gut, pad, head, colW, colX, arrowX, implX, W};
};

/** Where every row is at this frame. Rows take space as they arrive and give it back as they leave. */
const layout = (p: ITableProps, S: S_) => {
  const m = metrics(p);
  const look = p.lookups ?? [];
  const normal = p.rows.filter(r => !r.miss), miss = p.rows.filter(r => r.miss);
  const presence = (r: IRow) => {
    let a = r.at === undefined ? 1 : S.sp(r.at, 0, {damping: 17, stiffness: 150});
    if (r.at !== undefined && !S.on(r.at)) a = 0;
    if (r.out !== undefined) a *= 1 - S.ease(r.out, 14);
    return Math.max(0, Math.min(1.08, a));
  };
  const pres: Record<string, number> = {};
  normal.forEach(r => { pres[r.id] = presence(r); });
  const top: Record<string, number> = {};
  // newest (last in the list) on top
  let yy = m.head;
  for (let i = normal.length - 1; i >= 0; i--) { const r = normal[i]; top[r.id] = yy; yy += m.rowH * Math.min(1, pres[r.id]); }
  const bodyEnd = yy;
  // the lookups: start frame, the row they stop at, arrival frame
  const lk = look.map(L => {
    const t0 = S.at(L.at);
    const per = L.per ?? 5;
    const target = p.rows.find(r => r.id === L.to);
    // rows passed on the way: every visible normal row above the target (a miss passes all of them)
    const passed = target && !target.miss ? normal.filter(r => top[r.id] < (top[target.id] ?? 0) && pres[r.id] > 0.5).length : normal.filter(r => pres[r.id] > 0.5).length;
    const dur = Math.max(8, (passed + 1) * per);
    return {L, t0, dur, arrive: t0 + dur, target};
  });
  // miss rows at the foot; one with no `at` appears when a lookup arrives at it
  yy = bodyEnd + (miss.length ? Math.round(m.s * 0.35) : 0);
  for (const r of miss) {
    const by = lk.find(k => k.L.to === r.id);
    const a = r.at !== undefined ? r.at : by ? by.arrive - 2 : 0;
    let pr = S.on(a) ? S.sp(a, 0, {damping: 17, stiffness: 150}) : 0;
    if (r.out !== undefined) pr *= 1 - S.ease(r.out, 14);
    pres[r.id] = Math.max(0, Math.min(1.08, pr));
    top[r.id] = yy; yy += m.rowH * Math.min(1, pres[r.id]);
  }
  const H = yy + m.pad;
  return {...m, top, pres, H, lk, bodyEnd};
};

/** Positions inside a table drawn with these props, at the current frame (call it in the scene with the same props). */
export const instGeom = (p: ITableProps, S: S_) => {
  const L = layout(p, S);
  const ox = p.x, oy = p.y;
  return {
    x: ox, y: oy, w: L.W, h: L.H, rowH: L.rowH,
    rowTop: (id: string) => oy + (L.top[id] ?? L.head),
    rowMid: (id: string) => oy + (L.top[id] ?? L.head) + L.rowH / 2,
    /** left edge of a row's text column: 0 the class, 1.. the type cells, 'arrow', 'impl' */
    colX: (c: number | 'arrow' | 'impl') => ox + L.gut + L.pad + (c === 'arrow' ? L.arrowX : c === 'impl' ? L.implX : L.colX[c]) * L.cw,
    left: ox, right: ox + L.W, shown: (id: string) => (L.pres[id] ?? 0) > 0.02,
  };
};

const Cell: React.FC<{c: ICell; x: number; w: number; s: number; cw: number; rowH: number; S: S_; color?: string; lit?: number; litC?: string}> = ({c, x, w, s, cw, rowH, S, color, lit = 0, litC = C.green}) => {
  const o = typeof c === 'string' ? {} as Exclude<ICell, string> : c;
  // an empty cell with no `at` stays empty; with `at` it fills on that cue
  const show = o.at === undefined ? (o.empty ? 0 : 1) : S.ease(o.at, 12);
  const txt = cellText(c);
  return (
    <div style={{position: 'absolute', left: x, top: 0, height: rowH, display: 'flex', alignItems: 'center'}}>
      {lit > 0 ? <div style={{position: 'absolute', left: -cw * 0.3, top: rowH * 0.14, width: w * cw + cw * 0.6, height: rowH * 0.72, borderRadius: 6, background: rgba(litC, 0.22 * lit), border: `2px solid ${rgba(litC, 0.8 * lit)}`}} /> : null}
      {o.empty ? <div style={{position: 'absolute', left: -cw * 0.2, top: rowH * 0.2, width: w * cw + cw * 0.4, height: rowH * 0.6, borderRadius: 6, border: `2px dashed ${rgba(C.dim, 0.7 * (1 - show))}`}} /> : null}
      <div style={{position: 'relative', fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: o.c ?? color ?? C.text, opacity: show, lineHeight: 1}}>
        {o.node ?? (o.c || color ? fixW(txt, 'c') : paintLean(txt, 'c'))}
      </div>
    </div>
  );
};

/** The instance table. See the file header for the props. */
export const InstanceTable: React.FC<ITableProps> = (p) => {
  const S = useS();
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const L = layout(p, S);
  const {s, cw, rowH, gut, pad, W, H} = L;
  const enter = p.at === undefined ? 1 : S.on(p.at) ? S.sp(p.at, 0, {damping: 18}) : 0;
  const leave = p.out === undefined ? 0 : S.ease(p.out, 14);
  if (enter <= 0 || leave >= 1) return null;
  const textX = gut + pad;
  const litOf = (r: IRow) => {
    let v = 0, c = C.green;
    for (const l of r.lit ?? []) { if (!S.on(l.at)) continue; const a = S.ease(l.at, 8) * (l.until === undefined ? 1 : 1 - S.ease(l.until, 10)); if (a > v) { v = a; c = l.c ?? C.green; } }
    for (const k of L.lk) {
      if (k.L.to !== r.id || r.miss) continue;
      const a = interpolate(S.f, [k.arrive - 2, k.arrive + 4], [0, 1], CL) * (k.L.out === undefined ? 1 : 1 - S.ease(k.L.out, 10));
      if (a > v && !k.L.cols) { v = a; c = k.L.c ?? C.green; }
    }
    return {v, c};
  };
  const colLit = (r: IRow, ci: number) => {
    let v = 0, c = C.green;
    for (const k of L.lk) {
      if (k.L.to !== r.id || !k.L.cols || !k.L.cols.includes(ci)) continue;
      const a = interpolate(S.f, [k.arrive - 2, k.arrive + 4], [0, 1], CL) * (k.L.out === undefined ? 1 : 1 - S.ease(k.L.out, 10));
      if (a > v) { v = a; c = k.L.c ?? C.green; }
    }
    return {v, c};
  };
  // marker position (one at a time: the latest started)
  const act = [...L.lk].reverse().find(k => S.f >= k.t0 && (k.L.out === undefined || !S.on(k.L.out, 10)));
  let mk: {y: number; o: number; c: string} | null = null;
  if (act) {
    const y0 = L.head - rowH * 0.25, y1 = (L.top[act.L.to] ?? L.head) + rowH / 2;
    const tr = interpolate(S.f, [act.t0, act.arrive], [0, 1], CL);
    const hold = act.L.hold ?? 14;
    const bk = act.L.back ? interpolate(S.f, [act.arrive + hold, act.arrive + hold + Math.round(act.dur * 0.7)], [0, 1], CL) : 0;
    const y = y0 + (y1 - y0) * tr - (y1 - y0) * bk;
    const o = interpolate(S.f, [act.t0, act.t0 + 4], [0, 1], CL) * (act.L.back ? 1 - interpolate(bk, [0.85, 1], [0, 1], CL) : 1) * (act.L.out === undefined ? 1 : 1 - S.lin(act.L.out, 8));
    mk = {y, o: o * (act.L.faint ? 0.5 : 1), c: act.L.c ?? C.gold};
  }
  const rowNode = (r: IRow) => {
    const pr = Math.min(1, L.pres[r.id]);
    if (pr <= 0.01) return null;
    const lit = litOf(r);
    const tint = r.tint === undefined ? 0 : S.ease(r.tint, 24);
    const ghost = r.ghost === undefined ? 1 : 1 - S.ease(r.ghost, 6);
    const passing = mk && act && !r.miss && mk.y > L.top[r.id] && mk.y < L.top[r.id] + rowH && act.L.to !== r.id ? 0.08 : 0;
    const miss = !!r.miss;
    const fg = miss ? C.red : undefined;
    const content = (
      <div style={{position: 'relative', width: W - gut - 6, height: rowH}}>
        {lit.v > 0 ? <div style={{position: 'absolute', left: 4, right: 8, top: 3, bottom: 3, borderRadius: 8, background: rgba(lit.c, 0.16 * lit.v), border: `2px solid ${rgba(lit.c, 0.85 * lit.v)}`}} /> : null}
        {passing ? <div style={{position: 'absolute', left: 4, right: 8, top: 3, bottom: 3, borderRadius: 8, background: rgba(C.text, passing)}} /> : null}
        {miss ? <div style={{position: 'absolute', left: 4, right: 8, top: 4, bottom: 4, borderRadius: 8, background: rgba(C.red, 0.1), border: `2px dashed ${rgba(C.red, 0.9)}`}} /> : null}
        <div style={{position: 'absolute', left: pad, top: 0, height: rowH, opacity: ghost * (r.faint ? 0.5 : 1) * (1 - 0.35 * tint), filter: tint > 0 ? `grayscale(${tint})` : undefined}}>
          <Cell c={{t: r.cls, c: fg ?? C.violet}} x={L.colX[0] * cw} w={L.colW[0]} s={s} cw={cw} rowH={rowH} S={S} />
          {(r.args ?? []).map((a, i) => { const cl = colLit(r, i + 1); return <Cell key={i} c={a} x={L.colX[i + 1] * cw} w={L.colW[i + 1]} s={s} cw={cw} rowH={rowH} S={S} color={fg} lit={cl.v} litC={cl.c} />; })}
          {!miss && (r.impl || r.arrow) ? (r.arrow && r.arrow !== '↦'
            ? <Cell c={{t: r.arrow, c: C.dim}} x={L.arrowX * cw} w={1} s={s} cw={cw} rowH={rowH} S={S} />
            : <svg style={{position: 'absolute', left: L.arrowX * cw - cw * 0.25, top: rowH / 2 - s * 0.4, overflow: 'visible'}} width={cw * 1.5} height={s * 0.8}>
                <line x1={1.5} y1={s * 0.15} x2={1.5} y2={s * 0.65} stroke={C.dim} strokeWidth={2.2} strokeLinecap="round" />
                <line x1={1.5} y1={s * 0.4} x2={cw * 1.5 - 3} y2={s * 0.4} stroke={C.dim} strokeWidth={2.2} strokeLinecap="round" />
                <polyline points={`${cw * 1.5 - s * 0.3},${s * 0.2} ${cw * 1.5 - 2},${s * 0.4} ${cw * 1.5 - s * 0.3},${s * 0.6}`} fill="none" stroke={C.dim} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>) : null}
          {!miss && r.impl ? <Cell c={{t: r.impl, c: r.implC ?? C.blue}} x={L.implX * cw} w={Array.from(r.impl).length} s={s} cw={cw} rowH={rowH} S={S} /> : null}
          {miss ? <div style={{position: 'absolute', left: L.arrowX * cw, top: 0, height: rowH, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: Math.max(20, s * 0.8), fontWeight: 700, color: C.red, whiteSpace: 'nowrap'}}>{r.note ?? 'none found'}</div> : null}
        </div>
        {tint > 0 ? <div style={{position: 'absolute', left: 4, right: 8, top: 3, bottom: 3, borderRadius: 8, background: rgba(C.slate, 0.22 * tint)}} /> : null}
      </div>
    );
    const dy = (1 - pr) * -rowH * 0.6;
    return (
      <div key={r.id} style={{position: 'absolute', left: gut, top: L.top[r.id] + dy, width: W - gut - 6, height: rowH, opacity: Math.min(1, pr * 1.4)}}>
        {r.fx ? <Fx w={W - gut - 6} h={rowH} effects={r.fx}>{content}</Fx> : content}
      </div>
    );
  };
  // rules under each visible row
  const rules = p.rows.filter(r => !r.miss && L.pres[r.id] > 0.3).map(r => L.top[r.id] + rowH);
  // dashed links
  const links = (p.needs ?? []).map((n, i) => {
    const pr = S.ease(n.at, n.dur ?? 18);
    if (pr <= 0) return null;
    const o = n.out === undefined ? 1 : 1 - S.lin(n.out, 8);
    const ya = (L.top[n.from] ?? L.head) + rowH / 2, xa = 2;
    const col = n.c ?? C.dim;
    let d: string, len: number, lab: React.ReactNode = null;
    if (typeof n.to === 'string') {
      const yb = (L.top[n.to] ?? L.head) + rowH / 2;
      const bulge = Math.min(120, 30 + Math.abs(yb - ya) * 0.35);
      d = `M${xa},${ya} C${xa - bulge},${ya} ${xa - bulge},${yb} ${xa},${yb}`;
      len = Math.abs(yb - ya) + bulge * 1.6;
    } else {
      const tx = n.to.x - p.x, ty = n.to.y - p.y;
      d = `M${xa},${ya} C${(xa + tx) / 2},${ya} ${(xa + tx) / 2},${ty} ${tx},${ty}`;
      len = Math.hypot(tx - xa, ty - ya) * 1.15;
      if (n.to.label) lab = <div key={'l' + i} style={{position: 'absolute', left: tx - 8, top: ty - Math.max(20, s * 0.85) * 1.6, transform: 'translateX(-100%)', fontFamily: FONT, fontSize: Math.max(20, s * 0.85), fontWeight: 700, color: col, whiteSpace: 'nowrap', opacity: interpolate(pr, [0.7, 1], [0, 1], CL) * o}}>{n.to.label}</div>;
    }
    const mid = `ilink${uid}${i}`;
    return {svg: (
      <g key={i} opacity={o}>
        <mask id={mid} maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={4000} height={4000}>
          <path d={d} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - pr)} />
        </mask>
        <path d={d} fill="none" stroke={col} strokeWidth={3} strokeDasharray="9 8" mask={`url(#${mid})`} />
        <circle cx={xa} cy={ya} r={5} fill={col} />
        {pr > 0.95 ? <circle cx={typeof n.to === 'string' ? xa : n.to.x - p.x} cy={typeof n.to === 'string' ? (L.top[n.to] ?? L.head) + rowH / 2 : n.to.y - p.y} r={5} fill={col} /> : null}
      </g>), lab};
  }).filter(Boolean) as {svg: React.ReactNode; lab: React.ReactNode}[];
  const tag = p.tag === undefined ? 'illustration' : p.tag;
  return (
    <div style={{position: 'absolute', left: p.x, top: p.y, width: W, height: H, opacity: Math.min(1, enter * 1.5) * (1 - leave) * (p.dim ?? 1), transform: `translateX(${(1 - enter) * 70}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}} />
      {/* header */}
      <div style={{position: 'absolute', left: textX, top: 0, height: L.head, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{fontFamily: FONT, fontSize: Math.max(20, s * 0.95), fontWeight: 800, letterSpacing: 1.5, color: C.dim}}>{p.title ?? 'instances'}</div>
        {tag ? <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 9px', whiteSpace: 'nowrap'}}>{tag}</div> : null}
      </div>
      <div style={{position: 'absolute', left: 10, right: 10, top: L.head - 2, height: 2, background: C.line}} />
      {/* the marker's gutter */}
      <div style={{position: 'absolute', left: gut - 2, top: L.head, width: 1.5, height: Math.max(0, L.bodyEnd - L.head), background: rgba(C.line, 0.8)}} />
      {rules.map((y, i) => <div key={i} style={{position: 'absolute', left: gut + 6, right: 14, top: y - 0.5, height: 1, background: rgba(C.line, 0.7)}} />)}
      {p.rows.map(rowNode)}
      {mk ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={gut} height={10}>
        <g transform={`translate(${gut * 0.42},${mk.y})`} opacity={mk.o}>
          <polygon points={`${-s * 0.32},${-s * 0.42} ${s * 0.42},0 ${-s * 0.32},${s * 0.42}`} fill={mk.c} stroke={rgba('#000000', 0.35)} strokeWidth={1.5} />
        </g>
      </svg> : null}
      {links.length ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={W} height={H}>{links.map(l => l.svg)}</svg> : null}
      {links.map(l => l.lab)}
    </div>
  );
};
