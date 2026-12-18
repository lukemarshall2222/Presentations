// Part 3's world: an archive of family records and royal successions.
// Two reusable instruments: <Chart> (the descent chart: a solid arrow means "happens before") and <Roll> (one atomic's values in order).
import React from 'react';
import {loadFont} from '@remotion/google-fonts/EBGaramond';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';
import {TH} from './series';

const g0 = loadFont('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin']});
loadFont('italic', {weights: ['400', '600'], subsets: ['latin']});
export const SERIF = `${g0.fontFamily}, Georgia, serif`;
export type K = string | number;

/** Ordering colours, fixed for the whole video. */
export const O = {rlx: '#9aa3b5', rel: '#ffbf5e', acq: '#5fd99a', sc: '#b39dff', plain: '#cfd3dc'};
export type Ord = keyof typeof O;
/** The archive's own colours. */
export const P = {ground: '#2a251d', ink: '#e9dcc0', paper: '#e2d2ab', paperHi: '#efe3c4', paperLo: '#c2ab78', inkD: '#36291a', faint: '#8d7850',
  wood: '#6b4a30', woodD: '#40291a', woodL: '#8c6544', brass: '#d9a648', brassD: '#8f6a24', red: '#b23a2e', redL: '#d9604f', green: '#3f8f63', goldInk: '#9a6a12', violetInk: '#6a4fc0', skin: '#e3b48c', dark: '#1d1812'};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number) => cl01((p - a) / (b - a));

// ------------------------------------------------------------------ SVG basics
export const Sv: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; f?: string; i?: boolean; o?: number; ls?: number; rot?: number; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, a = 'middle', f = FONT, i, o = 1, ls, rot, children}) => (
    <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontStyle={i ? 'italic' : undefined} opacity={o} letterSpacing={ls} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
  );
/** A quadratic or cubic path that draws itself with p (0..1); len is a generous length estimate. */
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; len?: number; o?: number; cap?: 'round' | 'butt'}> = ({d, p, c, w = 5, len = 2400, o = 1, cap = 'round'}) =>
  p <= 0 ? null : <path d={d} pathLength={1000} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" opacity={o} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - Math.min(1, p))} data-len={len} />;

/** The archive's room: warm parchment-dark wall with panelling, lamplight and (optionally) a floor. */
export const Room: React.FC<{floor?: number; lamp?: [number, number]; o?: number}> = ({floor, lamp = [50, 30], o = 1}) => (
  <div style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, opacity: o, background: P.ground, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(90deg, rgba(0,0,0,0.16) 0 3px, rgba(255,235,190,0.025) 3px 6px, transparent 6px 170px)`}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1100px 760px at ${lamp[0]}% ${lamp[1]}%, rgba(255,214,140,0.20), transparent 72%), radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)`}} />
    {floor ? <div style={{position: 'absolute', left: 0, right: 0, top: floor + 60, bottom: 0, background: `linear-gradient(180deg, #5a3f29, #2c1e13 55%)`, borderTop: '8px solid #21160d'}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.28) 0 2px, transparent 2px 230px)'}} />
    </div> : null}
  </div>
);

/** A sheet of paper, placed by its top-left. */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; ruled?: number; c?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, ruled, c = P.paper, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: rot ? `rotate(${rot}deg)` : undefined, borderRadius: 5, color: P.inkD, fontFamily: SERIF,
    background: `${ruled ? `repeating-linear-gradient(180deg, transparent 0 ${ruled - 2}px, rgba(90,64,30,0.22) ${ruled - 2}px ${ruled}px), ` : ''}radial-gradient(120% 120% at 30% 20%, ${P.paperHi}, ${c} 55%, ${P.paperLo} 115%)`,
    boxShadow: '0 22px 50px rgba(0,0,0,0.55), inset 0 0 40px rgba(120,85,35,0.28)', ...style}}>{children}</div>
);

/** A person of the archive. (x, y) is the point between the feet; s = 1 is 300 px tall. look: -1 left, 1 right, 0 front, 2 away.
    arm: where a hand reaches, in frame coordinates. */
export const Person: React.FC<{x: number; y: number; s?: number; c?: string; hair?: string; look?: -1 | 0 | 1 | 2; arm?: [number, number]; arm2?: [number, number]; o?: number; bun?: boolean; down?: number; skin?: string}> =
  ({x, y, s = 1, c = C.slate, hair = '#3a2a1e', look = 0, arm, arm2, o = 1, bun, down = 0, skin = P.skin}) => {
    const shade = 'rgba(0,0,0,0.22)';
    const L = (a: [number, number], side: number) => {
      const ax = (a[0] - x) / s, ay = (a[1] - y) / s, sx = side * 40, sy = -196;
      const mx = (sx + ax) / 2 + side * 10, my = (sy + ay) / 2 + 26;
      return <g><path d={`M${sx},${sy} Q${mx},${my} ${ax},${ay}`} fill="none" stroke={c} strokeWidth={30} strokeLinecap="round" /><path d={`M${sx},${sy} Q${mx},${my} ${ax},${ay}`} fill="none" stroke={shade} strokeWidth={8} strokeLinecap="round" /><circle cx={ax} cy={ay} r={14} fill={skin} /></g>;
    };
    const ex = look === 2 ? 0 : look * 12, dy = down * 7;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        <ellipse cx={0} cy={2} rx={78} ry={12} fill="rgba(0,0,0,0.35)" />
        <path d="M-62,0 C-66,-70 -60,-150 -50,-190 C-44,-222 44,-222 50,-190 C60,-150 66,-70 62,0 Z" fill={c} />
        <path d="M8,-212 C44,-214 48,-200 50,-190 C60,-150 66,-70 62,0 L26,0 C30,-80 26,-160 8,-212 Z" fill={shade} />
        <rect x={-13} y={-232} width={26} height={30} rx={10} fill={skin} />
        <g transform={`translate(0,${dy})`}>
          <circle cx={0} cy={-258} r={38} fill={look === 2 ? hair : skin} />
          {look === 2 ? null : <path d={`M-39,-256 C-44,-306 44,-306 39,-256 C36,-${270 + (look === 0 ? 8 : 0)} ${look * 14 + 10},-286 ${look * 10},-284 C${look * 8 - 20},-284 -34,-276 -39,-256 Z`} fill={hair} />}
          {bun ? <circle cx={look === 0 ? 0 : -look * 22} cy={-300} r={17} fill={hair} /> : null}
          {look === 2 ? null : <>
            <circle cx={ex - 12} cy={-254 + dy * 0.5} r={4.4} fill="#231a14" /><circle cx={ex + 12} cy={-254 + dy * 0.5} r={4.4} fill="#231a14" />
            <path d={`M${ex - 8},-238 Q${ex},-233 ${ex + 8},-238`} stroke="#8a4d3a" strokeWidth={3} fill="none" strokeLinecap="round" />
          </>}
        </g>
        {arm ? L(arm, arm[0] >= x ? 1 : -1) : null}{arm2 ? L(arm2, arm2[0] >= x ? 1 : -1) : null}
      </g>
    );
  };

/** A quill whose nib is at (x, y). */
export const Quill: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = '#f4ecd8'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,0 L12,-26 L120,-210" stroke="#b9a273" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M34,-62 C20,-130 70,-210 138,-246 C150,-190 120,-104 34,-62 Z" fill={c} stroke="#bcae8c" strokeWidth={3} />
    <path d="M34,-62 L128,-226 M60,-108 L52,-138 M84,-150 L78,-184 M70,-124 L100,-128 M92,-164 L122,-172" stroke="#bcae8c" strokeWidth={3} fill="none" />
    <path d="M0,0 L5,-22 L16,-18 Z" fill="#2a2018" />
  </g>
);

// ------------------------------------------------------------------ code
const ORDW = /\b(Relaxed|Acquire|Release|AcqRel|SeqCst)\b/;
const OC: Record<string, string> = {Relaxed: O.rlx, Acquire: O.acq, Release: O.rel, AcqRel: O.rel, SeqCst: O.sc};
/** One line of Rust with the ordering words in the video's fixed ordering colours. */
export const paintO = (line: string): React.ReactNode[] => {
  const ci = line.indexOf('//'), code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
  return [...code.split(ORDW).map((t, i) => i % 2 ? <span key={'o' + i} style={{color: OC[t], fontWeight: 700}}>{t}</span> : <React.Fragment key={'t' + i}>{paintRust(t)}</React.Fragment>),
    com ? <span key="c" style={{color: R.comment, fontStyle: 'italic'}}>{com}</span> : null];
};
type Hl = {line: number; at: K; out?: K; c?: string; from?: number; to?: number};
/** The Rust code card of this video (the series card's look, with ordering colours). */
export const OCard: React.FC<{code: string; x: number; y: number; w?: number; s?: number; at?: K; d?: number; out?: K; title?: string; tc?: string; hl?: Hl[]; lineAt?: (K | undefined)[]; dim?: {lines: number[]; at: K; out?: K}[]; border?: string; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({code, x, y, w, s = 28, at = 0, d = 0, out, title, tc, hl = [], lineAt, dim = [], border = C.violet, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const L = code.split('\n'), sp = S.sp(at, d), o = out === undefined ? 1 : 1 - S.lin(out, 8), lh = s * 1.5, head = title ? 46 : 0;
    const W = w ?? Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 72);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: head + 36 + L.length * lh, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 26}px)`, ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
        {title ? <div style={{position: 'absolute', left: 32, top: 12, fontFamily: FONT, fontSize: 25, fontWeight: 700, color: tc ?? border}}>{title}</div> : null}
        {hl.map((h, k) => {
          if (!S.on(h.at)) return null;
          const p = S.ease(h.at, 10) * (h.out === undefined ? 1 : 1 - S.lin(h.out, 8)), c = h.c ?? C.gold;
          const x0 = h.from === undefined ? 8 : 32 + h.from * s * 0.6 - 5, x1 = h.to === undefined ? W - 8 : 32 + h.to * s * 0.6 + 5;
          return <div key={k} style={{position: 'absolute', left: x0, top: head + 18 + h.line * lh, width: (x1 - x0) * p, height: lh, background: rgba(c, 0.18), borderRadius: 6, boxShadow: h.from === undefined ? `inset 5px 0 0 ${c}` : `inset 0 -3px 0 ${c}`, opacity: p > 0 ? 1 : 0}} />;
        })}
        {L.map((l, i) => {
          const la = lineAt?.[i]; if (la !== undefined && !S.on(la)) return null;
          const lp = la === undefined ? 1 : S.sp(la);
          const dm = dim.reduce((a, q) => q.lines.includes(i) ? Math.max(a, S.lin(q.at, 10) * (q.out === undefined ? 1 : 1 - S.lin(q.out, 10))) : a, 0);
          return <div key={i} style={{position: 'absolute', left: 32, top: head + 18 + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: Math.min(1, lp * 1.4) * (1 - 0.68 * dm)}}>{paintO(l)}</div>;
        })}
        {children}
      </div>
    );
  };

// ------------------------------------------------------------------ the descent chart
export type COp = {id: string; col: number; row: number; t: string; o?: Ord; at?: K; d?: number; out?: K; lit?: K; litC?: string; dim?: K; undim?: K; val?: string; valAt?: K; valC?: string; w?: number; dx?: number; dy?: number; dashed?: boolean; fill?: string};
export type CEdge = {a: string; b: string; at?: K; d?: number; out?: K; c?: string; w?: number; dur?: number; kind?: 'sb' | 'sw'; label?: string; lx?: number; ly?: number; lit?: K; litC?: string};
export type ChartProps = {x: number; y: number; colW?: number; gap?: number; rowH?: number; boxH?: number; s?: number; cols: {t: string; c: string; at?: K}[]; ops: COp[]; edges?: CEdge[]; auto?: boolean; at?: K; headH?: number; noHead?: boolean; o?: number};
const CG = {colW: 520, gap: 300, rowH: 112, boxH: 66, headH: 74};
/** Where the chart's boxes are. */
export const chartGeom = (p: Pick<ChartProps, 'x' | 'y' | 'colW' | 'gap' | 'rowH' | 'boxH' | 'headH' | 'noHead'>) => {
  const q = {...CG, ...Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined))} as Required<ChartProps>;
  const hh = p.noHead ? 0 : q.headH;
  return {
    left: (col: number) => q.x + col * (q.colW + q.gap), right: (col: number) => q.x + col * (q.colW + q.gap) + q.colW, mid: (col: number) => q.x + col * (q.colW + q.gap) + q.colW / 2,
    top: (row: number) => q.y + hh + row * q.rowH, cy: (row: number) => q.y + hh + row * q.rowH + q.boxH / 2, bot: (row: number) => q.y + hh + row * q.rowH + q.boxH, q,
  };
};
const Head: React.FC<{x: number; y: number; ang: number; c: string; s: number; o: number}> = ({x, y, ang, c, s, o}) => <polygon points={`0,0 ${-s},${-s * 0.5} ${-s},${s * 0.5}`} fill={c} transform={`translate(${x},${y}) rotate(${ang})`} opacity={o} />;
/** THE descent chart. One column per thread, time running down. Every solid arrow means "happens before"; nothing else is ever drawn as a solid arrow.
    Consecutive operations of one column are joined automatically (sequenced in the thread); crossing edges must be given, kind 'sw'. */
export const Chart: React.FC<ChartProps> = (p) => {
  const S = useS(), uid = React.useId();
  const G = chartGeom(p), {colW, boxH} = G.q, {cols, ops, edges = [], auto = true, at = 0, s = 28, noHead, o: opac = 1} = p;
  if (!S.on(at)) return null;
  const by = Object.fromEntries(ops.map(o => [o.id, o]));
  const bx = (o: COp) => { const w = o.w ?? colW; return {x: G.left(o.col) + (colW - w) / 2 + (o.dx ?? 0), y: G.top(o.row) + (o.dy ?? 0), w}; };
  const all: CEdge[] = [];
  if (auto) cols.forEach((_, c) => { const L = ops.filter(o => o.col === c).sort((a, b) => a.row - b.row); L.slice(1).forEach((o, i) => all.push({a: L[i].id, b: o.id, at: o.at ?? at, d: (o.d ?? 0) + 4, out: o.out, kind: 'sb'})); });
  // an explicit edge between the same two boxes replaces the automatic one
  const E = [...all.filter(e => !edges.some(q => q.a === e.a && q.b === e.b)), ...edges];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin(at, 10) * opac}}>
      {noHead ? null : cols.map((c, i) => S.on(c.at ?? at) ? (
        <div key={i} style={{position: 'absolute', left: G.left(i), top: p.y, width: colW, textAlign: 'center', opacity: S.lin(c.at ?? at, 10)}}>
          <span style={{display: 'inline-block', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.bg, background: c.c, borderRadius: 12, padding: '5px 22px'}}>{c.t}</span>
        </div>) : null)}
      <Sv>
        {E.map((e, i) => {
          const a = by[e.a], b = by[e.b]; if (!a || !b) throw new Error(`Chart: edge ${e.a}->${e.b}`);
          const pr = S.ease(e.at ?? at, e.dur ?? (e.kind === 'sw' ? 20 : 12), e.d ?? 0); if (pr <= 0) return null;
          const oo = e.out === undefined ? 1 : 1 - S.lin(e.out, 8);
          const A = bx(a), B = bx(b); const lit = e.lit !== undefined && S.on(e.lit);
          if (a.col === b.col) {
            const x = A.x + A.w / 2, y1 = A.y + boxH + 3, y2 = B.y - 3, c = lit ? (e.litC ?? C.gold) : (e.c ?? '#cfc9bb'), w = (e.w ?? 5) + (lit ? 3 : 0), hs = w * 3.4;
            const ye = mix(y1, y2, pr);
            return <g key={i} opacity={oo}><line x1={x} y1={y1} x2={x} y2={Math.max(y1, ye - hs * 0.8)} stroke={c} strokeWidth={w} /><Head x={x} y={ye} ang={90} c={c} s={hs} o={pr > 0.3 ? 1 : 0} /></g>;
          }
          const dir = b.col > a.col ? 1 : -1, x1 = dir > 0 ? A.x + A.w + 4 : A.x - 4, x2 = dir > 0 ? B.x - 4 : B.x + B.w + 4, y1 = A.y + boxH / 2, y2 = B.y + boxH / 2;
          const w = e.w ?? 8, hs = w * 2.8, c = lit ? (e.litC ?? C.gold) : (e.c ?? O.rel), x2e = x2 - dir * hs * 0.8, mx = (x1 + x2) / 2;
          const gid = `cg${uid}-${i}`;
          return (
            <g key={i} opacity={oo}>
              <defs><linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2 + 0.01}><stop offset="0" stopColor={c} /><stop offset="1" stopColor={e.c && !lit ? e.c : lit ? c : O.acq} /></linearGradient></defs>
              <Draw d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2e},${y2}`} p={pr} c={`url(#${gid})`} w={w} cap="butt" />
              <Head x={x2} y={y2} ang={dir > 0 ? 0 : 180} c={e.c && !lit ? e.c : lit ? c : O.acq} s={hs} o={seg(pr, 0.8, 1)} />
              {e.label ? <Tx x={mx + (e.lx ?? 0)} y={(y1 + y2) / 2 - 22 + (e.ly ?? 0)} s={27} w={700} c={C.text} o={seg(pr, 0.6, 1)}>{e.label}</Tx> : null}
            </g>
          );
        })}
      </Sv>
      {ops.map(o => {
        const f = S.sp(o.at ?? at, o.d ?? 0); if (!S.on(o.at ?? at, o.d ?? 0)) return null;
        const oo = o.out === undefined ? 1 : 1 - S.lin(o.out, 8);
        const dm = (o.dim === undefined ? 0 : S.lin(o.dim, 10)) * (o.undim === undefined ? 1 : 1 - S.lin(o.undim, 10));
        const lp = o.lit === undefined ? 0 : S.ease(o.lit, 10), B = bx(o), c = O[o.o ?? 'plain'], lc = o.litC ?? c;
        const words = o.o && o.o !== 'plain' ? c : C.slate;
        return (
          <div key={o.id} style={{position: 'absolute', left: B.x, top: B.y, width: B.w, height: boxH, opacity: Math.min(1, f * 1.5) * oo * (1 - 0.65 * dm), transform: `scale(${0.86 + 0.14 * f})`}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: o.fill ?? '#23272f', border: `${o.dashed ? '3px dashed' : '3px solid'} ${words}`, boxShadow: lp > 0 ? `0 0 ${30 * lp}px ${rgba(lc, 0.75 * lp)}, 0 10px 24px rgba(0,0,0,0.4)` : '0 10px 24px rgba(0,0,0,0.4)'}} />
            {lp > 0 ? <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: rgba(lc, 0.2 * lp)}} /> : null}
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 14, borderRadius: '12px 0 0 12px', background: words}} />
            <div style={{position: 'absolute', left: 14, right: 0, top: 0, height: boxH, lineHeight: `${boxH}px`, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: s, fontWeight: 500, color: C.text, whiteSpace: 'pre'}}>{paintO(o.t)}</div>
            {o.val !== undefined && S.on(o.valAt ?? 0) ? <div style={{position: 'absolute', right: -16, top: -24, minWidth: 34, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.bg, background: o.valC ?? C.gold, borderRadius: 10, padding: '1px 11px', transform: `scale(${0.5 + 0.5 * S.sp(o.valAt ?? 0)})`}}>{o.val}</div> : null}
          </div>
        );
      })}
    </div>
  );
};
/** The chart's one-line key. */
export const ChartKey: React.FC<{x: number; y: number; at?: K; t?: string}> = ({x, y, at = 0, t = 'happens before'}) => {
  const S = useS(); if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 12), display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>
    <svg width={84} height={24}><line x1={2} y1={12} x2={62} y2={12} stroke="#cfc9bb" strokeWidth={6} /><polygon points="84,12 60,1 60,23" fill="#cfc9bb" /></svg>{t}</div>;
};

// ------------------------------------------------------------------ the succession roll
export const Crown: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = P.brass}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-34,14 L-40,-18 L-18,0 L0,-28 L18,0 L40,-18 L34,14 Z" fill={c} stroke={P.brassD} strokeWidth={3} strokeLinejoin="round" /><rect x={-34} y={14} width={68} height={9} rx={3} fill={c} stroke={P.brassD} strokeWidth={2.5} /><circle cx={0} cy={-31} r={5} fill={c} /><circle cx={-41} cy={-21} r={4.5} fill={c} /><circle cx={41} cy={-21} r={4.5} fill={c} /></g>
);
export type Reign = {v: string; sub?: string; o?: Ord; at?: K; d?: number; by?: string; regnal?: string; regAt?: K; c?: string; past?: K; lit?: K; litC?: string};
export const rollGeom = (x: number, y: number, cw: number, h = 260) => ({cx: (i: number) => x + 46 + (i + 0.5) * cw, cy: y + h * 0.44, top: y, bot: y + h});
/** THE succession roll: one atomic variable's values, in the single order every thread agrees on. The paper unrolls as reigns arrive. */
export const Roll: React.FC<{x: number; y: number; cw?: number; h?: number; name?: string; reigns: Reign[]; at?: K; n?: number; o?: number; link?: boolean}> = ({x, y, cw = 280, h = 260, name, reigns, at = 0, n, o = 1, link = true}) => {
  const S = useS(); if (!S.on(at)) return null;
  const N = n ?? reigns.length, G = rollGeom(x, y, cw, h);
  const shown = Math.max(S.ease(at, 18), reigns.reduce((a, r) => a + S.ease(r.at ?? at, 18, r.d ?? 0), 0));
  const W = 46 + Math.min(N, shown) * cw + 40;
  const rod = (rx: number, k: string) => <g key={k}><rect x={rx - 17} y={y - 26} width={34} height={h + 52} rx={15} fill={P.wood} /><rect x={rx - 11} y={y - 26} width={8} height={h + 52} rx={4} fill={P.woodL} /><circle cx={rx} cy={y - 34} r={15} fill={P.brass} stroke={P.brassD} strokeWidth={3} /><circle cx={rx} cy={y + h + 34} r={15} fill={P.brass} stroke={P.brassD} strokeWidth={3} /></g>;
  return (
    <Sv style={{opacity: S.lin(at, 10) * o}}>
      <rect x={x + 6} y={y + 10} width={W} height={h} fill="rgba(0,0,0,0.35)" />
      <rect x={x} y={y} width={W} height={h} fill={P.paper} />
      <rect x={x} y={y} width={W} height={16} fill={P.paperLo} opacity={0.7} /><rect x={x} y={y + h - 16} width={W} height={16} fill={P.paperLo} opacity={0.7} />
      <line x1={x} y1={y + 22} x2={x + W} y2={y + 22} stroke={P.faint} strokeWidth={2} opacity={0.6} /><line x1={x} y1={y + h - 22} x2={x + W} y2={y + h - 22} stroke={P.faint} strokeWidth={2} opacity={0.6} />
      {reigns.map((r, i) => {
        const p = S.sp(r.at ?? at, (r.d ?? 0) + (r.at === undefined ? i * 4 : 6)); if (!S.on(r.at ?? at, (r.d ?? 0) + (r.at === undefined ? i * 4 : 6))) return null;
        const cx = G.cx(i), cy = G.cy, past = r.past === undefined ? 0 : S.lin(r.past, 12), lp = r.lit === undefined ? 0 : S.ease(r.lit, 10);
        const rr = Math.min(56, h * 0.22, cw * 0.28);
        return (
          <g key={i} opacity={Math.min(1, p * 1.4)}>
            {i > 0 && link ? <path d={`M${cx - cw + rr + 12},${cy} L${cx - rr - 22},${cy}`} stroke={P.inkD} strokeWidth={5} /> : null}
            {i > 0 && link ? <polygon points={`${cx - rr - 10},${cy} ${cx - rr - 30},${cy - 11} ${cx - rr - 30},${cy + 11}`} fill={P.inkD} /> : null}
            {lp > 0 ? <circle cx={cx} cy={cy} r={rr + 16} fill={rgba(r.litC ?? '#c98a1c', 0.4 * lp)} /> : null}
            <circle cx={cx} cy={cy} r={rr} fill={P.paperHi} stroke={r.o ? (r.o === 'rel' ? P.goldInk : r.o === 'acq' ? P.green : r.o === 'sc' ? P.violetInk : '#6d7384') : P.inkD} strokeWidth={6} />
            <circle cx={cx} cy={cy} r={rr - 8} fill="none" stroke={P.faint} strokeWidth={1.5} opacity={0.7} />
            <Crown x={cx} y={cy - rr - 4} s={rr / 62} />
            <Tx x={cx} y={cy + rr * 0.34} s={rr * 1.02} f={SERIF} w={700} c={r.c ?? P.inkD}>{r.v}</Tx>
            {r.sub ? <Tx x={cx} y={cy + rr + 40} s={25} f={monoStack(MONO)} w={700} c={r.o === 'rel' ? P.goldInk : r.o === 'rlx' ? '#59607a' : P.inkD}>{r.sub}</Tx> : null}
            {r.by ? <Tx x={cx} y={cy + rr + 72} s={25} f={SERIF} i w={600} c={P.inkD}>{r.by}</Tx> : null}
            {r.regnal && S.on(r.regAt ?? at) ? <Tx x={cx} y={cy + rr + 72} s={29} f={SERIF} i w={700} c={P.red} o={S.lin(r.regAt ?? at, 10)}>{r.regnal}</Tx> : null}
            {past > 0 ? <rect x={cx - cw / 2} y={y} width={cw} height={h} fill="#2a1f12" opacity={0.62 * past} /> : null}
          </g>
        );
      })}
      {rod(x, 'l')}{rod(x + W, 'r')}
      {name ? <g><rect x={x - 12} y={y - 88} width={Math.max(76, name.length * 22 + 40)} height={52} rx={10} fill={P.brass} /><Tx x={x - 12 + Math.max(76, name.length * 22 + 40) / 2} y={y - 51} s={34} f={monoStack(MONO)} w={700} c={P.dark}>{name}</Tx></g> : null}
    </Sv>
  );
};

/** A tick or a cross that lands. */
export const Mark: React.FC<{x: number; y: number; ok: boolean; at: K; d?: number; s?: number; c?: string}> = ({x, y, ok, at, d = 0, s = 1, c}) => {
  const S = useS(); if (!S.on(at, d)) return null; const p = S.sp(at, d), col = c ?? (ok ? C.green : C.red);
  return <g transform={`translate(${x},${y}) scale(${s * (1.5 - 0.5 * p)})`} opacity={Math.min(1, p * 2)}>
    {ok ? <path d="M-20,2 L-6,18 L24,-18" fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke={col} strokeWidth={10} strokeLinecap="round" />}</g>;
};

/** Half of the two-part brass seal. side 'rel' is the gold left half, 'acq' the green right half; (x, y) is the centre of the whole seal. */
export const HalfSeal: React.FC<{x: number; y: number; side: 'rel' | 'acq'; s?: number; o?: number; rot?: number}> = ({x, y, side, s = 1, o = 1, rot = 0}) => {
  const rel = side === 'rel', c = rel ? O.rel : O.acq, dk = rel ? '#9a6a1c' : '#23784d', lt = rel ? '#ffe0a3' : '#b4f2cf';
  // the joint: a stepped edge that only the other half completes
  const j = 'L0,-64 L18,-52 L18,-22 L-18,-10 L-18,22 L18,34 L18,58 L0,70 L0,100';
  const jr = 'L0,70 L18,58 L18,34 L-18,22 L-18,-10 L18,-22 L18,-52 L0,-64 L0,-100';
  const d = rel ? `M0,-100 ${j} A100,100 0 0 1 0,-100 Z` : `M0,100 ${jr} A100,100 0 0 1 0,100 Z`;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`} opacity={o}>
      <path d={d} fill="rgba(0,0,0,0.4)" transform="translate(6,10)" />
      <path d={d} fill={c} stroke={dk} strokeWidth={5} strokeLinejoin="round" />
      <path d={rel ? 'M-8,-84 A84,84 0 0 0 -8,84' : 'M8,-84 A84,84 0 0 1 8,84'} fill="none" stroke={lt} strokeWidth={5} opacity={0.8} />
      {/* half of a star, so that each half's pattern is useless alone */}
      <path d={rel ? 'M-24,-52 L-34,-18 L-70,-16 L-42,6 L-52,42 L-24,24' : 'M26,-50 L36,-18 L70,-16 L42,6 L52,42 L26,24'} fill="none" stroke={dk} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};
export {C, FONT, MONO, rgba, useS, interpolate, CL, TH, R, monoStack};
