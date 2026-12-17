// Read, Spec, Step: this video's own colours, code card geometry, and its mountain-trail world.
// Recurring elements: the code cards (KCard), the fingerpost (three arms: ok, fail, div), the cairn (stones laid
// by step), and the countdown ring (kit Ring). Trail pieces used more than once: the route card, the slots, the
// you-are-here row, the summit register, the walker dot. All positions are in the 1920×1080 frame.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintLean, paintRust} from './lean';
import {P, monoStack} from './palette';
type K = string | number;

// ---------------------------------------------------------------- this video's extra roles (never in palette.ts)
export const LLBC = '#5b9dff';   // the intermediate form
export const MAG = '#f07ad8';    // backward functions and the put side
export const TAN = '#c9a77c';    // trail posts, boards and paths
export const STONE = '#8e96ad';  // cairn stones
export const CONT = '#5b6b9a';   // contour lines
export const MONOF = monoStack(MONO);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};
/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONOF : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** Fade-in value 0..1 on a key, or 0 before it. */
export const useF = () => {
  const S = useS();
  const fi = (k: K, dur = 10, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
  const fo = (k: K, dur = 10, d = 0) => 1 - (S.on(k, d) ? S.lin(k, dur, d) : 0);
  return {S, fi, fo};
};

// ---------------------------------------------------------------- code card with exact geometry
export type CG = {x: number; y: number; s: number; cw: number; lh: number; th: number; padX: number; padY: number; col: (n: number) => number; line: (i: number) => number; mid: (i: number) => number};
/** Geometry of a KCard: col(n) is the left edge of character n, line(i) the top of 0-based line i. */
export const cg = (x: number, y: number, s: number, title = true): CG => {
  const cw = s * 0.6, lh = Math.round(s * 1.45), th = title ? Math.round(s * 1.5) : 0, padX = 8 + Math.round(s * 0.8), padY = Math.round(s * 0.45);
  return {x, y, s, cw, lh, th, padX, padY, col: n => x + padX + n * cw, line: i => y + th + padY + i * lh, mid: i => y + th + padY + i * lh + lh / 2};
};
export const cardH = (s: number, n: number, title = true) => { const g = cg(0, 0, s, title); return g.th + 2 * g.padY + n * g.lh; };

export type Span = {l: number; a: number; b: number; c: string};
export type Lang = 'lean' | 'rust' | 'plain';
const CELL: React.CSSProperties = {display: 'inline-block', width: '0.6em', textAlign: 'center'};
/** Puts every character of painted code in a 0.6em cell, so fallback glyphs (← → ∀ ≤ …) keep the grid. */
export const grid = (nodes: React.ReactNode[]): React.ReactNode[] => nodes.map((n, i) => {
  if (typeof n === 'string') return <span key={'g' + i}>{Array.from(n).map((ch, j) => <span key={j} style={CELL}>{ch}</span>)}</span>;
  if (React.isValidElement(n) && typeof (n.props as any).children === 'string') {
    const t = (n.props as any).children as string;
    return React.cloneElement(n as React.ReactElement<any>, {key: 'g' + i}, Array.from(t).map((ch, j) => <span key={j} style={CELL}>{ch}</span>));
  }
  return n;
});
const paintAny = (t: string, lang: Lang) => grid(lang === 'rust' ? paintRust(t) : lang === 'plain' ? [<span key={0} style={{color: C.text, fontWeight: 600}}>{t}</span>] : paintLean(t));

/** A code card in the Aeneas look: panel #0d1328, a gutter bar (orange Rust, violet Lean), a title row.
    lit(i) 0..1 lights a line (tint + bar); op(i) sets a line's opacity; spans recolour character ranges. */
export const KCard: React.FC<{x: number; y: number; w: number; s?: number; title?: React.ReactNode; lang?: Lang; code: string; edge?: string; o?: number;
  lit?: (i: number) => number; litC?: string | ((i: number) => string); op?: (i: number) => number; spans?: Span[]; minH?: number; style?: React.CSSProperties; dashed?: boolean}> =
  ({x, y, w, s = 28, title, lang = 'lean', code, edge, o = 1, lit, litC = C.gold, op, spans = [], minH, style, dashed}) => {
    const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
    const g = cg(x, y, s, title !== undefined);
    const ed = edge ?? (lang === 'rust' ? P.rust : lang === 'lean' ? C.violet : C.slate);
    const h = Math.max(minH ?? 0, cardH(s, lines.length, title !== undefined));
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px ${dashed ? 'dashed' : 'solid'} ${rgba(ed, 0.5)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: ed}} />
        {title !== undefined ? (
          <div style={{position: 'absolute', left: 8, right: 0, top: 0, height: g.th, boxSizing: 'border-box', padding: `0 ${s * 0.7}px`, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9), ...txt(Math.max(24, Math.round(s * 0.78)), 700, C.dim)}}>{title}</div>
        ) : null}
        {lines.map((ln, i) => {
          const L = lit ? clamp01(lit(i)) : 0;
          const lc = typeof litC === 'function' ? litC(i) : litC;
          const sp = spans.filter(q => q.l === i).sort((a, b) => a.a - b.a);
          let body: React.ReactNode;
          if (!sp.length) body = paintAny(ln || ' ', lang);
          else {
            const parts: React.ReactNode[] = []; let c0 = 0;
            sp.forEach((q, k) => {
              if (q.a > c0) parts.push(<React.Fragment key={'p' + k}>{paintAny(ln.slice(c0, q.a), lang)}</React.Fragment>);
              parts.push(<span key={'s' + k} style={{color: q.c, fontWeight: 700}}>{grid([ln.slice(q.a, q.b)])}</span>);
              c0 = q.b;
            });
            if (c0 < ln.length) parts.push(<React.Fragment key="end">{paintAny(ln.slice(c0), lang)}</React.Fragment>);
            body = parts;
          }
          return (
            <div key={i} style={{position: 'absolute', left: 8, right: 0, top: g.line(i) - y, height: g.lh, background: L > 0 ? rgba(lc, 0.13 * L) : undefined}}>
              {L > 0 ? <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, background: rgba(lc, L)}} /> : null}
              <div style={{position: 'absolute', left: g.padX - 8, top: 0, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: MONOF, fontSize: s, whiteSpace: 'pre', color: P.code, opacity: op ? op(i) : 1}}>{body}</div>
            </div>
          );
        })}
      </div>
    );
  };

/** A mark over characters a..b of line l of a KCard: a box, an underline, or a soft fill. */
export const Mark: React.FC<{g: CG; l: number; a: number; b: number; c: string; kind?: 'box' | 'under' | 'fill' | 'ring'; o?: number; pad?: number; dy?: number; w?: number}> = ({g, l, a, b, c, kind = 'box', o = 1, pad = 4, dy = 0, w = 3}) => {
  if (o <= 0) return null;
  const x0 = g.col(a) - pad, x1 = g.col(b) + pad;
  if (kind === 'under') return <div style={{position: 'absolute', left: x0, top: g.line(l) + g.lh - 6 + dy, width: (x1 - x0) * clamp01(o * 1.5), height: w + 1, borderRadius: 3, background: c, opacity: o}} />;
  return <div style={{position: 'absolute', left: x0, top: g.line(l) + 3 + dy, width: x1 - x0, height: g.lh - 6, boxSizing: 'border-box', borderRadius: kind === 'ring' ? 999 : 8, border: kind === 'fill' ? undefined : `${w}px solid ${c}`, background: kind === 'fill' ? rgba(c, 0.22) : kind === 'box' ? rgba(c, 0.08) : undefined, opacity: o}} />;
};

/** A plain text label (always with an explicit colour). */
export const Lbl: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; o?: number; center?: boolean; italic?: boolean; width?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, s = 30, c = C.text, w = 600, mono, o = 1, center, italic, width, children, style}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: center ? x - (width ?? 800) / 2 : x, top: y, width: center ? (width ?? 800) : width, textAlign: center ? 'center' : undefined, opacity: o, fontStyle: italic ? 'italic' : undefined, ...txt(s, w, c, mono), ...style}}>{children}</div>
  );

/** A small amber "?" tag. */
export const QTag: React.FC<{x: number; y: number; o?: number; s?: number; c?: string; pulse?: number}> = ({x, y, o = 1, s = 34, c = C.amber, pulse = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: 99, background: rgba(c, 0.18), border: `2.5px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, transform: `scale(${1 + 0.35 * pulse})`, ...txt(s * 0.68, 800, c)}}>?</div>
);

/** A value chip in mono. */
export const VChip: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; children?: React.ReactNode; solid?: boolean; style?: React.CSSProperties}> = ({x, y, c = C.text, s = 32, o = 1, children, solid, style}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 14, background: solid ? c : rgba(c, 0.16), border: `2.5px solid ${c}`, opacity: o, ...txt(s, 700, solid ? C.bg : c, true)}}>{children}</div>
);

/** A slot (S2-3's x / y slots and their callbacks): a label above a box holding a value. */
export const Slot: React.FC<{x: number; y: number; w?: number; h?: number; label: React.ReactNode; c?: string; o?: number; children?: React.ReactNode; glow?: number}> = ({x, y, w = 170, h = 110, label, c = C.slate, o = 1, children, glow = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: -44, width: w, textAlign: 'center', ...txt(30, 700, c, true)}}>{label}</div>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `3px solid ${rgba(c, 0.8)}`, background: rgba(c, 0.08 + 0.12 * glow), boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${rgba(c, 0.6)}` : undefined}} />
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
  </div>
);

/** The walker: a small white dot. */
export const Walker: React.FC<{x: number; y: number; o?: number; r?: number}> = ({x, y, o = 1, r = 11}) => o <= 0 ? null : <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={C.bg} strokeWidth={3} opacity={o} />;

/** Striped tape (amber and dark), drawn across a rectangle centred at cx, cy, rotated by ang. */
export const Tape: React.FC<{cx: number; cy: number; w: number; h?: number; ang?: number; p?: number; id: string}> = ({cx, cy, w, h = 26, ang = -18, p = 1, id}) => p <= 0 ? null : (
  <g transform={`translate(${cx},${cy}) rotate(${ang})`} opacity={clamp01(p * 1.5)}>
    <defs>
      <pattern id={id} width={28} height={28} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={14} height={28} fill={C.amber} /><rect x={14} width={14} height={28} fill="#1a1408" />
      </pattern>
    </defs>
    <rect x={-w / 2} y={-h / 2} width={w * clamp01(p)} height={h} fill={`url(#${id})`} stroke="#1a1408" strokeWidth={2} />
  </g>
);

// ---------------------------------------------------------------- the fingerpost (recurring 2)
export type ArmState = {show?: number; color?: number; label?: number; tape?: number; fall?: number; ghost?: number; strike?: number; glow?: number};
export const ARMS = {
  ok: {dir: 1, dy: -480, c: C.green, t: 'ok v'},
  fail: {dir: -1, dy: -390, c: C.red, t: 'fail e'},
  div: {dir: 1, dy: -300, c: C.dim, t: 'div'},
} as const;
export type ArmK = keyof typeof ARMS;
/** Arm tip (the pointed end) in frame coordinates, for a fingerpost at post x / ground y and scale sc. */
export const armTip = (x: number, y: number, sc: number, k: ArmK, L = 300) => ({x: x + ARMS[k].dir * L * sc, y: y + ARMS[k].dy * sc});
/** A trail fingerpost at a junction: a tan post, an optional plate (Result), three arms. SVG; use inside <Svg>. */
export const Fingerpost: React.FC<{x: number; y: number; sc?: number; arms: Partial<Record<ArmK, ArmState>>; plate?: string; plateO?: number; plateGlow?: number; o?: number; L?: number; id: string; labels?: Partial<Record<ArmK, string>>}> =
  ({x, y, sc = 1, arms, plate, plateO = 1, plateGlow = 0, o = 1, L = 300, id, labels = {}}) => {
    const H = 540, AH = 66;
    return (
      <g transform={`translate(${x},${y}) scale(${sc})`} opacity={o}>
        <line x1={-120} y1={0} x2={120} y2={0} stroke={rgba(TAN, 0.5)} strokeWidth={4} strokeLinecap="round" />
        <rect x={-11} y={-H} width={22} height={H} rx={5} fill="#5a4a36" stroke={TAN} strokeWidth={3} />
        <rect x={-16} y={-H - 14} width={32} height={18} rx={5} fill={TAN} />
        {(Object.keys(ARMS) as ArmK[]).map(k => {
          const st = arms[k]; if (!st) return null;
          const A = ARMS[k];
          const show = clamp01(st.show ?? 1);
          if (show <= 0 && !(st.ghost)) return null;
          const col = mix(TAN, A.c, st.color ?? 1);
          const fall = clamp01(st.fall ?? 0);
          const rot = (1 - show) * -80 * A.dir + fall * 70 * A.dir;
          const d = A.dir;
          const pts = `0,${-AH / 2} ${d * (L - 34)},${-AH / 2} ${d * L},0 ${d * (L - 34)},${AH / 2} 0,${AH / 2}`;
          const ghost = clamp01(st.ghost ?? 0);
          return (
            <g key={k}>
              {show > 0 ? (
                <g transform={`translate(0,${A.dy + fall * 160}) rotate(${rot})`} opacity={show * (1 - fall)}>
                  <polygon points={pts} fill={mix('#3a3024', rgba(A.c, 1), 0.0)} stroke={col} strokeWidth={4} strokeLinejoin="round" />
                  <polygon points={pts} fill={rgba(A.c, 0.22 * (st.color ?? 1) + 0.25 * (st.glow ?? 0))} />
                  <text x={d * (L - 40) / 2 + d * 8} y={13} textAnchor="middle" fill={A.c} fontFamily={MONOF} fontWeight={800} fontSize={38} opacity={clamp01(st.label ?? 1)}>{labels[k] ?? A.t}</text>
                </g>
              ) : null}
              {ghost > 0 ? (
                <g transform={`translate(0,${A.dy})`} opacity={ghost * 0.85}>
                  <polygon points={pts} fill="none" stroke={A.c} strokeWidth={3} strokeDasharray="10 8" />
                  <text x={d * (L - 40) / 2 + d * 8} y={13} textAnchor="middle" fill={rgba(A.c, 0.8)} fontFamily={MONOF} fontWeight={800} fontSize={38}>{labels[k] ?? A.t}</text>
                  {st.strike ? <line x1={d * 10} y1={8} x2={d * (L - 10) * clamp01(st.strike)} y2={-8} stroke={A.c} strokeWidth={5} strokeLinecap="round" /> : null}
                </g>
              ) : null}
              {st.tape ? <Tape cx={d * L * 0.5} cy={A.dy} w={L * 0.95} h={30} ang={d * -14} p={st.tape} id={`${id}-tape-${k}`} /> : null}
            </g>
          );
        })}
        {plate ? (
          <g transform={`translate(0,${-200})`} opacity={plateO}>
            <rect x={-95} y={-30} width={190} height={60} rx={10} fill={rgba('#2a2418', 1)} stroke={mix(TAN, C.slate, plateGlow)} strokeWidth={3 + 2 * plateGlow} />
            <text x={0} y={12} textAnchor="middle" fill={mix(C.slate, '#ffffff', plateGlow)} fontFamily={MONOF} fontWeight={800} fontSize={34}>{plate}</text>
          </g>
        ) : null}
      </g>
    );
  };

// ---------------------------------------------------------------- the cairn (recurring 3)
export type StoneT = {t?: React.ReactNode; at: K; d?: number; w?: number; lit?: number; mark?: React.ReactNode};
/** A pile of flat stones on the ground at x (centre), y. Each stone drops in on its key, bottom stone first in the list.
    Inscriptions in spec gold. HTML (absolutely placed). */
export const Cairn: React.FC<{x: number; y: number; stones: StoneT[]; sh?: number; s?: number; o?: number; base?: boolean; baseAt?: K}> = ({x, y, stones, sh = 62, s = 28, o = 1, base = true, baseAt = 0}) => {
  const S = useS();
  const baseIn = S.on(baseAt) ? S.sp(baseAt) : 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {base && baseIn > 0 ? <div style={{position: 'absolute', left: x - 200, top: y - 22, width: 400, height: 26, borderRadius: 14, background: 'linear-gradient(180deg,#5d6479,#3e4457)', border: `2px solid ${STONE}`, opacity: Math.min(1, baseIn * 1.5), transform: `scaleX(${0.6 + 0.4 * baseIn})`}} /> : null}
      {stones.map((st, i) => {
        if (!S.on(st.at, st.d ?? 0)) return null;
        const sp = S.sp(st.at, st.d ?? 0, {damping: 13, stiffness: 140});
        const w = st.w ?? Math.max(220, 380 - i * 34);
        const top = y - 22 - (i + 1) * (sh + 4) + 2;
        const lit = clamp01(st.lit ?? 0);
        return (
          <div key={i} style={{position: 'absolute', left: x - w / 2, top: top - (1 - sp) * 90, width: w, height: sh, borderRadius: sh / 2, background: `linear-gradient(180deg, ${mix('#6b7389', '#8a7a45', lit)}, ${mix('#454b5f', '#5c5230', lit)})`, border: `2.5px solid ${mix(STONE, C.gold, lit)}`, boxShadow: lit > 0 ? `0 0 ${26 * lit}px ${rgba(C.gold, 0.55)}` : '0 6px 14px rgba(0,0,0,0.4)', opacity: Math.min(1, sp * 1.6), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 700, C.gold, true)}}>
            {st.t}{st.mark}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- the route card (S0-3, called back in S9-1)
/** A ruled card with an elevation profile at its foot, drawn leg by leg (legs[i] 0..1) to read / spec / step. SVG part only. */
export const routePts = (x: number, y: number, w: number, h: number) => {
  // profile: base, read, spec, summit
  return [[x, y + h], [x + w * 0.33, y + h * 0.62], [x + w * 0.66, y + h * 0.3], [x + w, y]] as [number, number][];
};
export const RouteProfile: React.FC<{x: number; y: number; w: number; h: number; legs: number[]; lit?: number[]; sw?: number}> = ({x, y, w, h, legs, lit = [0, 0, 0], sw = 6}) => {
  const pts = routePts(x, y, w, h);
  return (
    <g>
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={rgba(TAN, 0.35)} strokeWidth={2} strokeDasharray="6 8" />
      {[0, 1, 2].map(i => {
        const p = clamp01(legs[i] ?? 0); if (p <= 0) return null;
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
        // a gently wavy leg
        const mx = (ax + bx) / 2, my = (ay + by) / 2 + 18;
        const L = Math.hypot(bx - ax, by - ay) * 1.08;
        return (
          <g key={i}>
            <path d={`M${ax},${ay} Q${mx},${my} ${bx},${by} L${bx},${y + h} L${ax},${y + h} Z`} fill={rgba(TAN, 0.08 + 0.12 * (lit[i] ?? 0))} opacity={p} />
            <path d={`M${ax},${ay} Q${mx},${my} ${bx},${by}`} fill="none" stroke={mix(TAN, C.gold, lit[i] ?? 0)} strokeWidth={sw + 2 * (lit[i] ?? 0)} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
          </g>
        );
      })}
      {[1, 2, 3].map(i => (legs[i - 1] ?? 0) >= 1 ? <circle key={i} cx={pts[i][0]} cy={pts[i][1]} r={sw * 1.6} fill={i === 3 ? C.gold : TAN} stroke={C.bg} strokeWidth={3} /> : null)}
    </g>
  );
};

// ---------------------------------------------------------------- the summit register (S8-3, S9-1)
/** An open book: two pages with a crease. Children are placed on the pages (absolute, local coords). */
export const Register: React.FC<{x: number; y: number; w: number; h: number; o?: number; open?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, open = 1, children}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `perspective(1400px) rotateX(${(1 - open) * 60}deg)`, transformOrigin: '50% 100%'}}>
    <div style={{position: 'absolute', inset: -10, borderRadius: 18, background: '#4a3b28', border: `3px solid ${TAN}`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: w / 2 - 2, height: h, borderRadius: '12px 4px 4px 12px', background: 'linear-gradient(90deg,#1d2440,#18203a)', borderRight: `2px solid ${rgba(TAN, 0.4)}`}} />
    <div style={{position: 'absolute', left: w / 2 + 2, top: 0, width: w / 2 - 2, height: h, borderRadius: '4px 12px 12px 4px', background: 'linear-gradient(270deg,#1d2440,#18203a)'}} />
    <div style={{position: 'absolute', left: w / 2 - 3, top: 0, width: 6, height: h, background: rgba('#000000', 0.35)}} />
    {children}
  </div>
);

// ---------------------------------------------------------------- the you-are-here row (S8-1, called back in S8-4)
/** A row of numbered trail stages (cells). vals: what each cell shows (null = empty). colour per cell via cc. */
export const StageRow: React.FC<{x: number; y: number; vals: (string | null)[]; cw?: number; ch?: number; gap?: number; label?: React.ReactNode; labelC?: string; cc?: (i: number) => string; o?: number; nums?: boolean; s?: number}> =
  ({x, y, vals, cw = 104, ch = 92, gap = 12, label, labelC = C.text, cc, o = 1, nums = true, s = 40}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {label ? <div style={{position: 'absolute', left: x - 140, top: y + ch / 2 - 22, width: 120, textAlign: 'right', ...txt(36, 800, labelC, true)}}>{label}</div> : null}
      {vals.map((v, i) => {
        const c = cc ? cc(i) : C.slate;
        return (
          <div key={i} style={{position: 'absolute', left: x + i * (cw + gap), top: y, width: cw, height: ch}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `2.5px solid ${rgba(c, 0.85)}`, background: rgba(c, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 700, v === null ? C.dim : c, true)}}>{v ?? ''}</div>
            {nums ? <div style={{position: 'absolute', left: 0, width: cw, top: ch + 6, textAlign: 'center', ...txt(22, 600, C.dim, true)}}>{i}</div> : null}
          </div>
        );
      })}
    </div>
  );
/** The you-are-here pin, its point at (x, y). */
export const Pin: React.FC<{x: number; y: number; o?: number; label?: React.ReactNode; c?: string; faint?: boolean}> = ({x, y, o = 1, label, c = C.red, faint}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x - 24, top: y - 66, width: 48, height: 66, opacity: o}}>
    <svg width={48} height={66} viewBox="0 0 48 66"><path d="M24 64 C 14 44, 3 34, 3 23 A 21 21 0 1 1 45 23 C 45 34, 34 44, 24 64 Z" fill={faint ? 'none' : c} stroke={faint ? rgba(c, 0.6) : '#ffffff'} strokeWidth={faint ? 2.5 : 3} strokeDasharray={faint ? '5 4' : undefined} />{faint ? null : <circle cx={24} cy={23} r={8} fill="#ffffff" />}</svg>
    {label ? <div style={{position: 'absolute', left: 54, top: 2, ...txt(30, 800, c, true)}}>{label}</div> : null}
  </div>
);

// ---------------------------------------------------------------- footprint glyph
export const Foot: React.FC<{x: number; y: number; sc?: number; c?: string; o?: number; flip?: boolean}> = ({x, y, sc = 1, c = C.teal, o = 1, flip}) => o <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${flip ? -sc : sc},${sc})`} opacity={o}>
    <ellipse cx={0} cy={6} rx={11} ry={17} fill={c} />
    <ellipse cx={-3} cy={-20} rx={8} ry={7} fill={c} />
    {[[-12, -30], [-5, -34], [2, -33], [8, -29]].map(([a, b], i) => <circle key={i} cx={a + 3} cy={b + 1} r={3} fill={c} />)}
  </g>
);

/** A box that springs in, for labelled glosses. */
export const Gloss: React.FC<{at: K; d?: number; x: number; y: number; c?: string; s?: number; out?: K; children?: React.ReactNode; w?: number; italic?: boolean; center?: boolean}> = ({at, d = 0, x, y, c = C.text, s = 30, out, children, w, italic = true, center}) => (
  <In at={at} d={d} x={center ? x - (w ?? 600) / 2 : x} y={y} w={center ? (w ?? 600) : w} from="up" out={out}>
    <div style={{...txt(s, 600, c), fontStyle: italic ? 'italic' : undefined, textAlign: center ? 'center' : undefined, whiteSpace: w ? 'normal' : 'nowrap'}}>{children}</div>
  </In>
);

/** A check mark, centred at x, y. */
export const Tick: React.FC<{x: number; y: number; o?: number; c?: string; s?: number}> = ({x, y, o = 1, c = C.green, s = 36}) => o <= 0 ? null : (
  <svg width={s} height={s} viewBox="0 0 36 36" style={{position: 'absolute', left: x - s / 2, top: y - s / 2, opacity: o, overflow: 'visible'}}>
    <circle cx={18} cy={18} r={17} fill={rgba(c, 0.16)} stroke={c} strokeWidth={2.5} />
    <path d="M9 18.5 L15.5 25 L27 11.5" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset={30 * (1 - clamp01(o * 1.4))} />
  </svg>
);
/** One line of painted Lean, absolutely placed, with optional recoloured ranges. */
export const LeanLine: React.FC<{x: number; y: number; t: string; s?: number; spans?: Span[]; o?: number; lang?: Lang}> = ({x, y, t, s = 32, spans = [], o = 1, lang = 'lean'}) => {
  const sp = spans.slice().sort((a, b) => a.a - b.a);
  const parts: React.ReactNode[] = []; let c0 = 0;
  sp.forEach((q, k) => {
    if (q.a > c0) parts.push(<React.Fragment key={'p' + k}>{paintAny(t.slice(c0, q.a), lang)}</React.Fragment>);
    parts.push(<span key={'s' + k} style={{color: q.c, fontWeight: 700}}>{grid([t.slice(q.a, q.b)])}</span>);
    c0 = q.b;
  });
  if (c0 < t.length) parts.push(<React.Fragment key="end">{paintAny(t.slice(c0), lang)}</React.Fragment>);
  return o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, fontFamily: MONOF, fontSize: s, lineHeight: 1.3, whiteSpace: 'pre', color: P.code, opacity: o}}>{parts}</div>;
};
