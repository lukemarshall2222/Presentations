import React from 'react';
import {C, FONT, MONO, In, Card, T, Svg, Arrow, Node, rgba, useS, interpolate, CL} from './kit';

type K = string | number;

// ---------------------------------------------------------------- Tbl
export type Row = {at?: K; d?: number; c: React.ReactNode[]; color?: string; l?: number};
/** A table whose rows arrive on cues. The newest row is lit; earlier rows settle back. */
export const Tbl: React.FC<{x?: number; y?: number; w?: number; cols: number[]; head?: React.ReactNode[]; rows: Row[]; s?: number; l?: number; mono?: number[]; color?: string; gap?: number; lit?: boolean}> =
  ({x = 100, y = 300, w = 1720, cols, head, rows, s = 26, l = 2, mono = [], color = C.blue, gap = 8, lit = true}) => {
    const S = useS();
    const tot = cols.reduce((a, b) => a + b, 0);
    const px = cols.map(c => (c / tot) * w);
    let active = -1;
    rows.forEach((r, i) => { if (r.at !== undefined && S.on(r.at, r.d || 0)) active = i; });
    const hh = head ? s * 1.9 : 0;
    let cy = y + hh;
    return (
      <>
        {head ? (
          <In x={x} y={y} w={w} from="fade">
            <div style={{display: 'flex', padding: '0 18px', boxSizing: 'border-box'}}>
              {head.map((h, i) => <div key={i} style={{width: px[i], boxSizing: 'border-box', paddingRight: 16, fontFamily: FONT, fontSize: s * 0.82, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>{h}</div>)}
            </div>
          </In>
        ) : null}
        {rows.map((r, i) => {
          const h = s * 1.26 * (r.l || l) + 18;
          const top = cy; cy += h + gap;
          const col = r.color || color;
          const on = lit && i === active;
          return (
            <In key={i} at={r.at ?? 0} d={r.d ?? (r.at === undefined ? i * 3 : 0)} x={x} y={top} w={w} h={h} from="left">
              <div style={{display: 'flex', alignItems: 'center', height: '100%', boxSizing: 'border-box', padding: '0 18px', borderRadius: 14, background: on ? rgba(col, 0.16) : rgba(C.panel2, 0.85), border: `2px solid ${on ? rgba(col, 0.9) : rgba(C.line, 0.9)}`, borderLeft: `8px solid ${col}`}}>
                {r.c.map((cell, k) => (
                  <div key={k} style={{width: px[k], boxSizing: 'border-box', paddingRight: 16, fontFamily: mono.includes(k) ? MONO : FONT, fontSize: mono.includes(k) ? s * 0.9 : s, lineHeight: 1.26, fontWeight: k === 0 ? 700 : 500, color: k === 0 ? col : C.text}}>{cell}</div>
                ))}
              </div>
            </In>
          );
        })}
      </>
    );
  };

// ---------------------------------------------------------------- Flow
export type FN = {id: string; x: number; y: number; w: number; h: number; t: React.ReactNode; sub?: React.ReactNode; c?: string; at?: K; d?: number; s?: number; subS?: number; soft?: boolean; q?: boolean; from?: any};
export type FE = {a: string; b: string; at?: K; d?: number; label?: string; dash?: boolean; c?: string; bend?: number; as?: 'l' | 'r' | 't' | 'b'; bs?: 'l' | 'r' | 't' | 'b'; lx?: number; ly?: number; dot?: boolean; w?: number; ao?: number; bo?: number};
export type FG = {x: number; y: number; w: number; h: number; label?: string; c?: string; at?: K; d?: number};
const side = (n: FN, s: string, o = 0) => s === 'r' ? [n.x + n.w + 6, n.y + n.h / 2 + o] : s === 'l' ? [n.x - 6, n.y + n.h / 2 + o] : s === 't' ? [n.x + n.w / 2 + o, n.y - 6] : [n.x + n.w / 2 + o, n.y + n.h + 6];
/** Boxes and arrows. Nodes pop in and edges draw themselves on cues; a dot runs along each edge once. */
export const Flow: React.FC<{nodes: FN[]; edges?: FE[]; groups?: FG[]; s?: number; ls?: number}> = ({nodes, edges = [], groups = [], s = 28, ls = 21}) => {
  const S = useS();
  const by: Record<string, FN> = {};
  nodes.forEach(n => (by[n.id] = n));
  const geo = edges.map(e => {
    const a = by[e.a], b = by[e.b];
    if (!a || !b) throw new Error(`Flow: edge ${e.a}->${e.b}`);
    const dx = b.x + b.w / 2 - (a.x + a.w / 2), dy = b.y + b.h / 2 - (a.y + a.h / 2);
    const horiz = Math.abs(dx) >= Math.abs(dy);
    const as = e.as || (horiz ? (dx > 0 ? 'r' : 'l') : dy > 0 ? 'b' : 't');
    const bs = e.bs || (horiz ? (dx > 0 ? 'l' : 'r') : dy > 0 ? 't' : 'b');
    const [x1, y1] = side(a, as, e.ao || 0), [x2, y2] = side(b, bs, e.bo || 0);
    return {e, x1, y1, x2, y2};
  });
  return (
    <>
      {groups.map((g, i) => {
        const col = g.c || C.slate;
        if (!S.on(g.at ?? 0, g.d || 0)) return null;
        const p = S.lin(g.at ?? 0, 12, g.d || 0);
        return (
          <div key={i} style={{position: 'absolute', left: g.x, top: g.y, width: g.w, height: g.h, borderRadius: 26, border: `3px dashed ${rgba(col, 0.6)}`, background: rgba(col, 0.05), opacity: p, boxSizing: 'border-box'}}>
            {g.label ? <div style={{position: 'absolute', left: 22, top: -19, background: C.bg, padding: '0 12px', fontFamily: FONT, fontWeight: 700, fontSize: 24, color: col, whiteSpace: 'nowrap', borderRadius: 8}}>{g.label}</div> : null}
          </div>
        );
      })}
      <Svg>
        {geo.map(({e, x1, y1, x2, y2}, i) => {
          const col = e.c || C.teal;
          const p = S.ease(e.at ?? 0, 16, (e.d || 0) + 14);
          const L = Math.hypot(x2 - x1, y2 - y1) || 1, bend = e.bend || 0;
          const cx = (x1 + x2) / 2 - ((y2 - y1) / L) * bend, cy = (y1 + y2) / 2 + ((x2 - x1) / L) * bend;
          const q = (t: number) => [(1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2, (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2];
          const [dx, dy] = q(p);
          return (
            <g key={i}>
              <Arrow x1={x1} y1={y1} x2={x2} y2={y2} at={e.at ?? 0} d={e.d || 0} color={col} w={e.w || 4} bend={bend} dash={e.dash} />
              {e.dot !== false && p > 0 && p < 1 ? <circle cx={dx} cy={dy} r={8} fill={C.text} opacity={0.9} /> : null}
            </g>
          );
        })}
      </Svg>
      {nodes.map(n => (
        <In key={n.id} at={n.at ?? 0} d={n.d || 0} x={n.x} y={n.y} w={n.w} h={n.h} from={n.from || 'pop'}>
          <Node color={n.c || C.blue} s={n.s || s} sub={n.sub} subS={n.subS || Math.round((n.s || s) * 0.74)} soft={n.soft} style={n.q ? {borderRadius: 999, borderStyle: 'dashed'} : undefined}>{n.t}</Node>
        </In>
      ))}
      {geo.map(({e, x1, y1, x2, y2}, i) => e.label ? (
        <In key={i} at={e.at ?? 0} d={(e.d || 0) + 6} x={(x1 + x2) / 2 + (e.lx || 0) - 200} y={(y1 + y2) / 2 + (e.ly ?? -16) - 14} w={400} from="fade">
          <div style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: ls, fontWeight: 600, color: e.c || C.teal, background: rgba(C.bg, 0.92), padding: '2px 9px', borderRadius: 8, whiteSpace: 'nowrap'}}>{e.label}</span></div>
        </In>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- Code
const KW = /\b(pub|fn|let|mut|match|if|else|while|loop|use|mod|const|static|struct|impl|return|break|continue|rec|choice|or|end|partition|task|resource|state|signal|endpoint|protocol|chain|periodic|sporadic|peripherals)\b/g;
const paint = (line: string, k: number) => {
  const ci = line.indexOf('//');
  const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  const parts: React.ReactNode[] = []; let last = 0; let m: RegExpExecArray | null; KW.lastIndex = 0;
  while ((m = KW.exec(code))) { parts.push(code.slice(last, m.index)); parts.push(<span key={k + '_' + m.index} style={{color: C.violet}}>{m[0]}</span>); last = m.index + m[0].length; }
  parts.push(code.slice(last));
  if (com) parts.push(<span key={k + 'c'} style={{color: rgba(C.green, 0.75)}}>{com}</span>);
  return parts;
};
export type HL = {at: K; a: number; b: number; c?: string};
/** A code card. hl lights a range of lines (1-based, inclusive) from its cue until the next one. */
export const Code: React.FC<{x: number; y: number; w: number; h?: number; s?: number; title?: string; code: string; hl?: HL[]; at?: K; d?: number; term?: boolean; plain?: boolean; color?: string}> =
  ({x, y, w, h, s = 24, title, code, hl = [], at = 0, d = 0, term, plain, color = C.slate}) => {
    const S = useS();
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    let cur: HL | null = null;
    hl.forEach(hh => { if (S.on(hh.at)) cur = hh; });
    const curHL = cur && (cur as HL).a > 0 ? (cur as HL) : null;
    const p = curHL ? S.lin(curHL.at, 8) : 0;
    return (
      <In at={at} d={d} x={x} y={y} w={w} h={h}>
        <div style={{boxSizing: 'border-box', width: '100%', height: h ? '100%' : undefined, borderRadius: 18, background: term ? '#070b16' : '#0d1328', border: `2px solid ${rgba(color, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
          {title ? <div style={{fontFamily: MONO, fontSize: s * 0.8, fontWeight: 700, color: C.dim, padding: `${s * 0.36}px ${s * 0.9}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
          <div style={{padding: `${s * 0.55}px 0`}}>
            {lines.map((ln, i) => {
              const inHL = curHL && i + 1 >= curHL.a && i + 1 <= curHL.b;
              const o = curHL ? (inHL ? 1 : 1 - 0.62 * p) : 1;
              const hc = (curHL && curHL.c) || C.gold;
              return (
                <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: term ? '#cfe8d6' : C.text, opacity: o, padding: `0 ${s * 0.9}px`, borderLeft: `6px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                  {plain || term ? ln || ' ' : paint(ln || ' ', i)}
                </div>
              );
            })}
          </div>
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- IO
/** The data card of a component: what comes in, what it keeps, what leaves. */
export const IO: React.FC<{x?: number; y: number; w?: number; h: number; in?: React.ReactNode[]; kept?: React.ReactNode[]; out?: React.ReactNode[]; at: [K, K, K]; s?: number}> =
  ({x = 100, y, w = 1720, h, in: i = [], kept = [], out = [], at, s = 25}) => {
    const cw = (w - 2 * 70) / 3;
    const col = (k: number, name: string, color: string, items: React.ReactNode[]) => (
      <In at={at[k]} x={x + k * (cw + 70)} y={y} w={cw} h={h}>
        <Card color={color} pad="16px 22px">
          <T s={22} w={800} c={color} style={{letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8}}>{name}</T>
          {items.map((it, n) => (
            <div key={n} style={{display: 'flex', gap: 10, marginTop: 7}}>
              <div style={{width: 8, height: 8, borderRadius: 4, background: color, marginTop: s * 0.52, flexShrink: 0}} />
              <T s={s} w={500} lh={1.24}>{it}</T>
            </div>
          ))}
        </Card>
      </In>
    );
    return (
      <>
        {col(0, 'In', C.teal, i)}{col(1, 'Kept', C.gold, kept)}{col(2, 'Out', C.green, out)}
        <Svg>
          <Arrow x1={x + cw + 8} y1={y + h / 2} x2={x + cw + 62} y2={y + h / 2} at={at[1]} color={C.dim} w={5} />
          <Arrow x1={x + 2 * cw + 78} y1={y + h / 2} x2={x + 2 * cw + 132} y2={y + h / 2} at={at[2]} color={C.dim} w={5} />
        </Svg>
      </>
    );
  };

// ---------------------------------------------------------------- Bul
export type BI = {at?: K; d?: number; t: React.ReactNode; sub?: React.ReactNode; c?: string; n?: string};
/** A list whose items arrive on cues. Each item is a soft card with a coloured marker. */
export const Bul: React.FC<{x?: number; y?: number; w?: number; items: BI[]; s?: number; gap?: number; color?: string; h?: number; num?: boolean}> =
  ({x = 100, y = 300, w = 1720, items, s = 32, gap = 14, color = C.blue, h, num}) => {
    let cy = y;
    return (
      <>
        {items.map((it, i) => {
          const hh = h || s * 1.3 + (it.sub ? s * 0.95 : 0) + 28;
          const top = cy; cy += hh + gap;
          const col = it.c || color;
          return (
            <In key={i} at={it.at ?? 0} d={it.d ?? (it.at === undefined ? i * 4 : 0)} x={x} y={top} w={w} h={hh} from="left">
              <div style={{display: 'flex', alignItems: 'center', gap: 20, height: '100%', boxSizing: 'border-box', padding: '0 22px', borderRadius: 16, background: rgba(col, 0.09), border: `2px solid ${rgba(col, 0.45)}`}}>
                {num || it.n ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: s * 0.9, color: C.bg, background: col, borderRadius: 10, minWidth: s * 1.3, textAlign: 'center', padding: '2px 6px'}}>{it.n || i + 1}</div> : <div style={{width: 12, height: 12, borderRadius: 6, background: col, flexShrink: 0}} />}
                <div>
                  <T s={s} w={700} lh={1.2}>{it.t}</T>
                  {it.sub ? <T s={s * 0.74} w={500} c={C.dim} lh={1.22} style={{marginTop: 3}}>{it.sub}</T> : null}
                </div>
              </div>
            </In>
          );
        })}
      </>
    );
  };

// ---------------------------------------------------------------- Gantt
export type GBar = {row: number; a: number; b: number; at?: K; d?: number; c?: string; t?: string; lock?: boolean; ghost?: boolean; out?: K; dur?: number};
export type GMark = {row?: number; t: number; at?: K; d?: number; kind: 'rel' | 'dl' | 'line'; label?: string; c?: string; out?: K};
/** A schedule: one lane per Task, bars that grow on cues, release arrows and deadline marks. */
export const Gantt: React.FC<{x: number; y: number; w: number; t0: number; t1: number; rows: {t: string; sub?: string; c?: string}[]; bars?: GBar[]; marks?: GMark[]; ticks?: number[]; unit?: string; rowH?: number; lw?: number; at?: K; s?: number}> =
  ({x, y, w, t0, t1, rows, bars = [], marks = [], ticks = [], unit = 'ms', rowH = 92, lw = 210, at = 0, s = 28}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const ap = S.lin(at, 12);
    const px = (t: number) => x + lw + ((t - t0) / (t1 - t0)) * (w - lw);
    const H = rows.length * rowH;
    const bh = rowH * 0.5;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: ap}}>
        <Svg>
          {rows.map((r, i) => (
            <g key={i}>
              <line x1={x + lw} y1={y + (i + 1) * rowH - 8} x2={x + w} y2={y + (i + 1) * rowH - 8} stroke={rgba(C.line, 0.9)} strokeWidth={3} />
              <text x={x + lw - 18} y={y + i * rowH + rowH * 0.56} textAnchor="end" fill={r.c || C.text} fontFamily={FONT} fontWeight={700} fontSize={s}>{r.t}</text>
              {r.sub ? <text x={x + lw - 18} y={y + i * rowH + rowH * 0.56 + s * 0.85} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={500} fontSize={s * 0.68}>{r.sub}</text> : null}
            </g>
          ))}
          <line x1={x + lw} y1={y + H + 6} x2={x + w} y2={y + H + 6} stroke={C.dim} strokeWidth={3} />
          {ticks.map(t => (
            <g key={t}>
              <line x1={px(t)} y1={y + H} x2={px(t)} y2={y + H + 16} stroke={C.dim} strokeWidth={3} />
              <line x1={px(t)} y1={y} x2={px(t)} y2={y + H} stroke={rgba(C.line, 0.45)} strokeWidth={1.5} />
              <text x={px(t)} y={y + H + 46} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{t}</text>
            </g>
          ))}
          {ticks.length ? <text x={x + w + 30} y={y + H + 46} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={600}>{unit}</text> : null}
          {bars.map((b, i) => {
            if (!S.on(b.at ?? 0, b.d || 0)) return null;
            const p = S.ease(b.at ?? 0, b.dur || 18, b.d || 0);
            const o = b.out === undefined ? 1 : 1 - S.lin(b.out, 8);
            const col = b.c || rows[b.row].c || C.blue;
            const xa = px(b.a), xb = px(b.a + (b.b - b.a) * p);
            const top = y + b.row * rowH + rowH - 8 - bh;
            return (
              <g key={i} opacity={o}>
                <rect x={xa} y={top} width={Math.max(0, xb - xa)} height={bh} rx={8} fill={b.ghost ? rgba(col, 0.1) : rgba(col, 0.82)} stroke={col} strokeWidth={b.ghost ? 3 : 0} strokeDasharray={b.ghost ? '9 7' : undefined} />
                {b.lock && xb - xa > 4 ? <rect x={xa} y={top} width={xb - xa} height={10} rx={5} fill={C.gold} /> : null}
                {b.t && p > 0.7 ? <text x={(px(b.a) + px(b.b)) / 2} y={top + bh * 0.66} textAnchor="middle" fill={b.ghost ? col : C.bg} fontFamily={FONT} fontWeight={800} fontSize={s * 0.78} opacity={interpolate(p, [0.7, 1], [0, 1], CL)}>{b.t}</text> : null}
              </g>
            );
          })}
          {marks.map((m, i) => {
            if (!S.on(m.at ?? 0, m.d || 0)) return null;
            const p = S.sp(m.at ?? 0, m.d || 0);
            const o = (m.out === undefined ? 1 : 1 - S.lin(m.out, 8)) * Math.min(1, p * 1.5);
            const xx = px(m.t);
            if (m.kind === 'line') {
              const col = m.c || C.amber;
              return (
                <g key={i} opacity={o}>
                  <line x1={xx} y1={y - 8} x2={xx} y2={y + H + 6} stroke={col} strokeWidth={3} strokeDasharray="8 7" />
                  {m.label ? <text x={xx} y={y - 18} textAnchor="middle" fill={col} fontFamily={FONT} fontWeight={700} fontSize={22}>{m.label}</text> : null}
                </g>
              );
            }
            const base = y + (m.row || 0) * rowH + rowH - 8;
            const top = base - bh - 22;
            const col = m.c || (m.kind === 'rel' ? C.teal : C.red);
            return m.kind === 'rel' ? (
              <g key={i} opacity={o}>
                <line x1={xx} y1={base} x2={xx} y2={top + 8} stroke={col} strokeWidth={4} />
                <polygon points={`${xx},${top - 4} ${xx - 9},${top + 12} ${xx + 9},${top + 12}`} fill={col} />
                {m.label ? <text x={xx + 12} y={top + 10} fill={col} fontFamily={FONT} fontWeight={700} fontSize={20}>{m.label}</text> : null}
              </g>
            ) : (
              <g key={i} opacity={o}>
                <line x1={xx} y1={base} x2={xx} y2={top} stroke={col} strokeWidth={4} />
                <polygon points={`${xx},${base} ${xx - 9},${base - 16} ${xx + 9},${base - 16}`} fill={col} />
                {m.label ? <text x={xx - 12} y={top + 10} textAnchor="end" fill={col} fontFamily={FONT} fontWeight={700} fontSize={20}>{m.label}</text> : null}
              </g>
            );
          })}
        </Svg>
      </div>
    );
  };

// ---------------------------------------------------------------- Seq
export type SStep = {a: number; b?: number; t: string; at?: K; d?: number; note?: boolean; c?: string; span?: number};
/** A sequence diagram: lifelines, with one message or one activity per cue. */
export const Seq: React.FC<{x?: number; y?: number; w?: number; lanes: {t: string; c?: string}[]; steps: SStep[]; step?: number; s?: number; at?: K}> =
  ({x = 100, y = 290, w = 1720, lanes, steps, step = 56, s = 24, at = 0}) => {
    const S = useS();
    const n = lanes.length, lw = w / n;
    const lx = (i: number) => x + (i + 0.5) * lw;
    const bottom = y + 86 + steps.length * step;
    let active = -1;
    steps.forEach((st, i) => { if (S.on(st.at ?? 0, st.d || 0)) active = i; });
    return (
      <>
        <Svg>
          {lanes.map((l, i) => S.on(at) ? <line key={i} x1={lx(i)} y1={y + 70} x2={lx(i)} y2={bottom} stroke={rgba(l.c || C.blue, 0.4)} strokeWidth={3} strokeDasharray="6 8" opacity={S.lin(at, 12)} /> : null)}
          {steps.map((st, i) => st.b !== undefined && st.b !== st.a ? (
            <Arrow key={i} x1={lx(st.a) + (st.b > st.a ? 10 : -10)} y1={y + 86 + i * step + step * 0.62} x2={lx(st.b) + (st.b > st.a ? -10 : 10)} y2={y + 86 + i * step + step * 0.62} at={st.at ?? 0} d={st.d || 0} color={st.c || C.teal} w={4} />
          ) : null)}
        </Svg>
        {lanes.map((l, i) => <In key={i} at={at} d={i * 3} x={lx(i) - lw / 2 + 24} y={y} w={lw - 48} h={66} from="down"><Node color={l.c || C.blue} s={s + 4}>{l.t}</Node></In>)}
        {steps.map((st, i) => {
          const top = y + 86 + i * step;
          const on = i === active;
          if (st.b !== undefined && st.b !== st.a) {
            const xa = Math.min(lx(st.a), lx(st.b)), xb = Math.max(lx(st.a), lx(st.b));
            return <In key={i} at={st.at ?? 0} d={(st.d || 0) + 3} x={xa} y={top + step * 0.62 - s * 1.5} w={xb - xa} from="fade"><T s={s} w={700} c={st.c || C.teal} center style={{whiteSpace: 'nowrap'}}><span style={{background: rgba(C.bg, 0.9), padding: '0 10px', borderRadius: 6}}>{st.t}</span></T></In>;
          }
          const col = st.c || (st.note ? C.amber : lanes[st.a].c || C.blue);
          const bw = (st.span || 1) * lw - 36;
          return (
            <In key={i} at={st.at ?? 0} d={st.d || 0} x={lx(st.a) - (lw - 36) / 2} y={top + 5} w={bw} h={step - 10} from="pop">
              <div style={{height: '100%', boxSizing: 'border-box', borderRadius: st.note ? 999 : 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: rgba(col, on ? 0.3 : 0.14), border: `2px ${st.note ? 'dashed' : 'solid'} ${rgba(col, 0.85)}`, fontFamily: FONT, fontWeight: 600, fontSize: s, color: C.text, whiteSpace: 'nowrap'}}>{st.t}</div>
            </In>
          );
        })}
      </>
    );
  };

// ---------------------------------------------------------------- small pieces
/** A line of emphasis along the bottom of the content area. */
export const Foot: React.FC<{at?: K; d?: number; c?: string; y?: number; s?: number; children?: React.ReactNode}> = ({at = 0, d = 0, c = C.green, y = 944, s = 36, children}) => (
  <In at={at} d={d} x={100} y={y} w={1720}><T s={s} w={800} c={c} center>{children}</T></In>
);
/** A label with a caption above it, for small callouts. */
export const Tag: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; c?: string; k?: React.ReactNode; s?: number; from?: any; children?: React.ReactNode}> = ({x, y, w, at = 0, d = 0, c = C.blue, k, s = 30, from = 'up', children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from={from}>
    {k ? <T s={s * 0.72} w={800} c={c} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4}}>{k}</T> : null}
    <T s={s} w={600} lh={1.25}>{children}</T>
  </In>
);
/** A boxed card placed absolutely, arriving on a cue. */
export const Box: React.FC<{x: number; y: number; w: number; h?: number; at?: K; d?: number; c?: string; soft?: boolean; k?: React.ReactNode; s?: number; from?: any; pad?: string | number; out?: K; dim?: K; children?: React.ReactNode}> = ({x, y, w, h, at = 0, d = 0, c = C.blue, soft, k, s = 30, from = 'up', pad = '18px 24px', out, dim, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} h={h} from={from} out={out} dim={dim}>
    <Card color={c} soft={soft} pad={pad} fill={!!h}>
      {k ? <T s={21} w={800} c={c} style={{letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 6}}>{k}</T> : null}
      <T s={s} w={600} lh={1.26}>{children}</T>
    </Card>
  </In>
);
export const m = (t: React.ReactNode, c: string = C.gold) => <span style={{fontFamily: MONO, color: c, fontSize: '0.92em'}}>{t}</span>;
export const hi = (t: React.ReactNode, c: string = C.gold) => <span style={{color: c, fontWeight: 800}}>{t}</span>;
export const dimt = (t: React.ReactNode) => <span style={{color: C.dim, fontWeight: 500}}>{t}</span>;

/** A wrapping row of chips that arrive one after another on one cue (or each on its own). */
export const Chips: React.FC<{x: number; y: number; w?: number; items: (React.ReactNode | {t: React.ReactNode; at?: K; c?: string})[]; at?: K; d?: number; c?: string; s?: number; step?: number; mono?: boolean; gap?: number; center?: boolean}> = ({x, y, w = 1720, items, at = 0, d = 0, c = C.teal, s = 28, step = 4, mono, gap = 14, center}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexWrap: 'wrap', gap, justifyContent: center ? 'center' : undefined}}>
      {items.map((it: any, i) => {
        const o = it && typeof it === 'object' && 't' in it ? it : {t: it};
        const a = o.at ?? at, dd = o.at !== undefined ? 0 : d + i * step;
        const p = S.sp(a, dd), col = o.c || c;
        return (
          <span key={i} style={{visibility: S.on(a, dd) ? 'visible' : 'hidden', opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 24}px)`, display: 'inline-block', padding: `${s * 0.26}px ${s * 0.62}px`, borderRadius: 999, fontSize: s, fontWeight: 700, fontFamily: mono ? MONO : FONT, color: col, background: rgba(col, 0.14), border: `2px solid ${rgba(col, 0.7)}`, whiteSpace: 'nowrap', lineHeight: 1.15}}>{o.t}</span>
        );
      })}
    </div>
  );
};
