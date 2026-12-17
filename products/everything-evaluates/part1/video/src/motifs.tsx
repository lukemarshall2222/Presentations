// Everything Evaluates: this video's own recurring elements and its kitchen world.
// The Lean code card with its infoview beside it (Editor), the reduction ladder (Rung), the type tag (TTag),
// the recipe card (Recipe), and a local "Lean says no" card with underlines (NopeM, a copy of lean.tsx's Nope
// that can underline a span of the message). The kitchen is thin paper-white line art (SVG) on the dark ground.
// All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, M, rgba, useS, In, CL, interpolate} from './kit';
import {paintLean, LeanCard, Ln, CHL, CMark, LEAN} from './lean';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};
export const INK = C.text; // the line art's paper-white

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** A caption on a key (sans; italic unless plain). */
export const Cap: React.FC<{at: K; d?: number; x: number; y: number; w?: number; c?: string; s?: number; out?: K; dim?: K; center?: boolean; plain?: boolean; w8?: number; from?: any; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, c = C.text, s = 34, out, dim, center, plain, w8 = 600, from = 'fade', children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
    <div style={{textAlign: center ? 'center' : 'left', fontFamily: FONT, fontSize: s, fontStyle: plain ? 'normal' : 'italic', fontWeight: w8, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** A banner across the frame (a takeaway line). */
export const Banner: React.FC<{at: K; y?: number; c?: string; s?: number; x?: number; w?: number; children?: React.ReactNode}> = ({at, y = 920, c = C.green, s = 38, x = 260, w = 1400, children}) => (
  <In at={at} x={x} y={y} w={w} from="up">
    <div style={{textAlign: 'center', fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, background: rgba(c, 0.1), border: `2px solid ${rgba(c, 0.6)}`, borderRadius: 16, padding: '12px 24px'}}>{children}</div>
  </In>
);

/** Typing: how much of `full` is typed in by now (about one character a frame). */
export const typed = (S: ReturnType<typeof useS>, full: string, k: K, d = 0) => {
  if (!S.on(k, d)) return '';
  const n = Math.ceil(S.lin(k, Math.max(6, Math.min(34, full.length * 0.9)), d) * full.length);
  return full.slice(0, n);
};

/** A small ✓ or ✗ beside a result. */
export const Tick: React.FC<{x: number; y: number; at: K; ok?: boolean; s?: number; d?: number; o?: number}> = ({x, y, at, ok = true, s = 40, d = 0, o = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: s, fontWeight: 800, color: ok ? C.green : C.red, opacity: Math.min(1, p * 1.5) * o, transform: `scale(${0.6 + 0.4 * p})`, lineHeight: 1}}>{ok ? '✓' : '✗'}</div>;
};

// ---------------------------------------------------------------- the Lean code card and its infoview
/** Geometry of the code card (matches LeanCard): row tops and column x for overlays. */
export const geo = (x: number, y: number, s: number, title = true) => {
  const lh = s * 1.45;
  const hT = title ? s * 0.72 * 1.32 + s * 0.68 + 1 : 0;
  const top = y + 2 + hT + s * 0.5;
  return {lh, top, row: (i: number) => top + i * lh, mid: (i: number) => top + i * lh + lh / 2, col: (c: number) => x + 2 + s * 0.8 + c * s * 0.6, cw: s * 0.6};
};
export type Rep = {line: number; t: React.ReactNode; at: K; out?: K; c?: string};
/**
 * The Lean code card (tab Main.lean) and, on its right, the infoview: each reply sits level with its line.
 * info: {w, at, reps, title, titleAt}. The infoview's height follows the card's.
 */
export const Editor: React.FC<{
  x: number; y: number; w: number; s?: number; lines: Ln[]; at?: K; d?: number; out?: K; hl?: CHL[]; marks?: CMark[]; from?: any;
  info?: {w: number; at: K; reps?: Rep[]; title?: string; titleAt?: K; gap?: number; out?: K}; border?: string; title?: React.ReactNode;
}> = ({x, y, w, s = 30, lines, at = 0, d = 0, out, hl, marks, from = 'up', info, border, title = 'Main.lean'}) => {
  const S = useS();
  const L = lines.map(l => (typeof l === 'string' ? {t: l} : l)) as Exclude<Ln, string>[];
  const lh = s * 1.45;
  const hs = L.map(ln => lh * (ln.at === undefined ? 1 : S.ease(ln.at, 12)) * (1 - (ln.out === undefined ? 0 : S.ease(ln.out, 16))));
  const tops = hs.map((_, i) => hs.slice(0, i).reduce((a, b) => a + b, 0));
  const bodyH = hs.reduce((a, b) => a + b, 0) + s;
  const ix = x + w + (info?.gap ?? 14);
  const tO = info?.titleAt === undefined ? 1 : S.lin(info.titleAt, 12);
  return (
    <>
      <LeanCard x={x} y={y} w={w} s={s} title={title} lines={lines} at={at} d={d} out={out} hl={hl} marks={marks} from={from} border={border} />
      {info ? (
        <In at={info.at} x={ix} y={y} w={info.w} from="left" out={info.out ?? out}>
          <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: rgba(C.teal, 0.06), border: `2px solid ${rgba(C.teal, 0.7)}`, overflow: 'hidden'}}>
            <div style={{fontFamily: MONO, fontSize: s * 0.72, fontWeight: 700, color: C.teal, padding: `${s * 0.34}px ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.teal, 0.4)}`, background: rgba(C.teal, 0.08)}}><span style={{opacity: tO}}>{info.title ?? 'infoview'}</span>&nbsp;</div>
            <div style={{position: 'relative', height: bodyH}}>
              {(info.reps || []).map((r, i) => {
                if (!S.on(r.at)) return null;
                const p = S.ease(r.at, 12);
                const o = r.out === undefined ? 1 : 1 - S.lin(r.out, 8);
                return (
                  <div key={i} style={{position: 'absolute', left: s * 0.8, top: s * 0.5 + tops[r.line - 1], height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: r.c || C.text, opacity: p * o, transform: `translateX(${(1 - p) * -16}px)`}}>
                    {typeof r.t === 'string' && !r.c ? paintLean(r.t, i) : r.t}
                  </div>
                );
              })}
            </div>
          </div>
        </In>
      ) : null}
    </>
  );
};

/** "Lean says no", a local copy of lean.tsx's Nope that can underline spans of the message (marks: line, a, b in columns). */
export const NopeM: React.FC<{x: number; y: number; w: number; s?: number; msg: string[]; plain?: React.ReactNode; plainAt?: K; at?: K; out?: K; marks?: {line: number; a: number; b: number; at: K; c?: string}[]; title?: string}> =
  ({x, y, w, s = 26, msg, plain, plainAt, at = 0, out, marks = [], title = 'Lean says no'}) => {
  const S = useS();
  const pa = plainAt === undefined ? 1 : S.ease(plainAt, 12);
  return (
    <In at={at} out={out} x={x} y={y} w={w} from="left">
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: rgba(M.bad, 0.08), border: `2.5px solid ${M.bad}`, padding: `${s * 0.4}px ${s * 0.7}px ${s * 0.5}px`}}>
        <div style={{fontFamily: FONT, fontSize: Math.max(22, s * 0.8), fontWeight: 800, color: M.bad, marginBottom: s * 0.25}}>{title}</div>
        {msg.map((l, i) => (
          <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: C.text}}>
            {l}
            {marks.filter(m => m.line === i + 1 && S.on(m.at)).map((m, j) => (
              <div key={j} style={{position: 'absolute', left: m.a * s * 0.6, top: s * 1.32, width: (m.b - m.a) * s * 0.6 * S.ease(m.at, 10), height: 3.5, borderRadius: 2, background: m.c || C.teal}} />
            ))}
          </div>
        ))}
        {plain ? <div style={{marginTop: s * 0.5, paddingTop: s * 0.4, borderTop: `1px solid ${rgba(M.bad, 0.4)}`, fontFamily: FONT, fontSize: s * 1.05, fontWeight: 600, color: C.text, opacity: pa}}>{plain}</div> : null}
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- mono lines and the reduction ladder
type Span = {a: number; b: number; at: K; until?: K; c?: string};
/**
 * One line of mono (Lean painted, or one colour with c) at (x, y = top). Overlays by column:
 * glow (the ladder's redex: gold fill and edge), box (thin outline), under, strike. arrow puts ⇒ in the gutter.
 * sink: the span a..b sinks (drops and fades) from its key, as the next rung sets.
 */
export const Mono: React.FC<{x: number; y: number; s?: number; t: string; at?: K; d?: number; out?: K; dim?: K; c?: string; arrow?: boolean | string; from?: any;
  glow?: Span[]; box?: Span[]; under?: Span[]; strike?: Span[]; sink?: {a: number; b: number; at: K}; o?: number; w8?: number; style?: React.CSSProperties}> =
  ({x, y, s = 40, t, at = 0, d = 0, out, dim, c, arrow, from = 'up', glow = [], box = [], under = [], strike = [], sink, o = 1, w8 = 500, style}) => {
  const S = useS();
  const cw = s * 0.6, lh = s * 1.4;
  const paint = (u: string, k: string) => (c ? u : paintLean(u, k));
  const live = (sp: Span) => S.on(sp.at) && (sp.until === undefined || !S.on(sp.until));
  const fade = (sp: Span) => S.ease(sp.at, 10) * (sp.until === undefined ? 1 : 1 - S.lin(sp.until, 10));
  let body: React.ReactNode = null;
  let after = 1;
  if (sink && S.on(sink.at) && S.f >= S.at(sink.at, 22)) { after = 1 - 0.55 * S.lin(sink.at, 8, 22); body = paint(t, 'a'); }
  else if (sink && S.on(sink.at)) {
    const p = S.ease(sink.at, 18);
    body = <>{paint(t.slice(0, sink.a), 'a')}<span style={{display: 'inline-block', transform: `translateY(${p * s * 0.6}px)`, opacity: 1 - p}}>{paint(t.slice(sink.a, sink.b), 'b')}</span>{paint(t.slice(sink.b), 'c')}</>;
  } else if (!body) body = paint(t, 'a');
  return (
    <In at={at} d={d} out={out} dim={dim} x={x} y={y} from={from}>
      <div style={{position: 'relative', height: lh, opacity: o * after, ...style}}>
        {glow.filter(live).map((g, i) => <div key={'g' + i} style={{position: 'absolute', left: g.a * cw - 6, top: 2, width: (g.b - g.a) * cw + 12, height: lh - 4, borderRadius: 10, background: rgba(g.c || C.gold, 0.2 * fade(g)), border: `2.5px solid ${rgba(g.c || C.gold, 0.95 * fade(g))}`, boxShadow: `0 0 ${18 * fade(g)}px ${rgba(g.c || C.gold, 0.45)}`}} />)}
        {box.filter(live).map((g, i) => <div key={'b' + i} style={{position: 'absolute', left: g.a * cw - 5, top: 4, width: (g.b - g.a) * cw + 10, height: lh - 8, borderRadius: 8, border: `2px solid ${rgba(g.c || C.text, 0.8 * fade(g))}`}} />)}
        {arrow ? <div style={{position: 'absolute', left: -s * 1.5, top: 0, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, color: typeof arrow === 'string' ? arrow : C.dim}}>⇒</div> : null}
        <div style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: c || C.text, fontWeight: w8}}>{body}</div>
        {under.filter(live).map((g, i) => <div key={'u' + i} style={{position: 'absolute', left: g.a * cw, top: lh - 6, width: (g.b - g.a) * cw * S.ease(g.at, 10), height: 4, borderRadius: 2, background: g.c || C.gold}} />)}
        {strike.filter(live).map((g, i) => <div key={'s' + i} style={{position: 'absolute', left: g.a * cw - 6, top: lh / 2 - 2, width: ((g.b - g.a) * cw + 12) * S.ease(g.at, 10), height: 4, borderRadius: 2, background: g.c || C.red}} />)}
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- the type tag
/** The type tag: a small teal label (`: Nat`) pressed onto a value as onto a jar. */
export const TTag: React.FC<{x: number; y: number; t?: string; s?: number; at?: K; d?: number; rot?: number; o?: number; c?: string; out?: K}> = ({x, y, t = ': Nat', s = 28, at = 0, d = 0, rot = -4, o = 1, c = C.teal, out}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d, {damping: 13, stiffness: 170});
  const oo = out === undefined ? 1 : 1 - S.lin(out, 8);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${1.35 - 0.35 * p})`, transformOrigin: 'left center', opacity: Math.min(1, p * 1.6) * o * oo}}>
      <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, background: mix(C.bg, c, 0.18), border: `2.5px solid ${c}`, borderRadius: 8, padding: `${s * 0.12}px ${s * 0.4}px`, whiteSpace: 'nowrap', boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}}>{t}</div>
    </div>
  );
};

// ---------------------------------------------------------------- the recipe card
export type RRow = {k: 'needs' | 'makes' | 'method'; t?: string; at?: K; blank?: boolean; fill?: {t: string; at: K}; pulse?: K[]; blink?: K; node?: React.ReactNode};
/** The recipe card: a function as a card. Head (name, blue), rows needs / makes / method, an optional type along its lower edge. */
export const Recipe: React.FC<{x: number; y: number; w: number; s?: number; name: string; nameAt?: K; rows: RRow[]; edge?: string; edgeAt?: K; at?: K; d?: number; out?: K; dim?: K; from?: any; o?: number}> =
  ({x, y, w, s = 28, name, nameAt, rows, edge, edgeAt, at = 0, d = 0, out, dim, from = 'up', o = 1}) => {
  const S = useS();
  const nO = nameAt === undefined ? 1 : S.ease(nameAt, 12);
  return (
    <In at={at} d={d} out={out} dim={dim} x={x} y={y} w={w} from={from}>
      <div style={{opacity: o, boxSizing: 'border-box', width: '100%', borderRadius: 10, background: '#20232a', border: `2px solid ${rgba(INK, 0.55)}`, boxShadow: '0 16px 36px rgba(0,0,0,0.45)', padding: `${s * 0.45}px ${s * 0.8}px ${s * 0.5}px`, position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14, borderBottom: `2px solid ${rgba(C.red, 0.5)}`, paddingBottom: s * 0.3, marginBottom: s * 0.25}}>
          <span style={{fontFamily: FONT, fontSize: s * 0.62, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>recipe</span>
          <span style={{fontFamily: MONO, fontSize: s * 1.05, fontWeight: 700, color: C.blue, opacity: nO}}>{paintLean(name, 'n').map((n, i) => typeof n === 'string' ? <span key={i} style={{color: C.blue}}>{n}</span> : n)}</span>
        </div>
        {rows.map((r, i) => {
          if (r.at !== undefined && !S.on(r.at)) return null;
          const p = r.at === undefined ? 1 : S.ease(r.at, 12);
          const filled = r.fill && S.on(r.fill.at);
          const fp = r.fill ? S.sp(r.fill.at, 0) : 0;
          let pulse = 0;
          (r.pulse || []).forEach(k => { if (S.on(k)) { const q = S.lin(k, 22); pulse = Math.max(pulse, Math.sin(Math.PI * q)); } });
          if (r.blink !== undefined && S.on(r.blink)) { const q = S.lin(r.blink, 24); pulse = Math.max(pulse, Math.abs(Math.sin(2 * Math.PI * q))); }
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: s * 0.6, minHeight: s * 1.5, opacity: p, transform: `translateY(${(1 - p) * 10}px)`, borderBottom: `1px solid ${rgba(C.blue, 0.18)}`}}>
              <span style={{width: s * 3.1, flexShrink: 0, fontFamily: FONT, fontSize: s * 0.66, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim}}>{r.k}</span>
              <span style={{position: 'relative', fontFamily: MONO, fontSize: s, color: C.text, whiteSpace: 'pre'}}>
                {r.node ?? (r.t ? paintLean(r.t, i) : null)}
                {r.blank ? (
                  <span style={{display: 'inline-block', marginLeft: r.t ? s * 0.4 : 0, minWidth: s * 3.4, padding: `0 ${s * 0.3}px`, borderRadius: 8, border: `2.5px dashed ${filled ? rgba(C.gold, 0.9) : rgba(C.slate, 0.6 + 0.4 * pulse)}`, background: rgba(filled ? C.gold : C.slate, 0.08 + 0.22 * pulse), textAlign: 'center', color: C.slate, boxShadow: pulse > 0 ? `0 0 ${20 * pulse}px ${rgba(C.gold, 0.5)}` : undefined}}>
                    {filled ? <span style={{color: C.gold, display: 'inline-block', transform: `translateY(${(1 - fp) * -30}px)`, opacity: Math.min(1, fp * 1.5)}}>{r.fill!.t}</span> : '?'}
                  </span>
                ) : null}
              </span>
            </div>
          );
        })}
        {edge && (edgeAt === undefined || S.on(edgeAt)) ? (
          <div style={{marginTop: s * 0.4, fontFamily: MONO, fontSize: s * 0.82, color: C.teal, opacity: edgeAt === undefined ? 1 : S.ease(edgeAt, 12), textAlign: 'right'}}>{edge}</div>
        ) : null}
      </div>
    </In>
  );
};

// ---------------------------------------------------------------- kitchen line art (SVG, inside <Svg>)
const sk = (o = 1, c = INK, w = 3) => ({fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, opacity: o});
/** A wide shallow pan seen from the front: body x..x+w, rim at y, depth h, handle to the right. */
export const Pan: React.FC<{x: number; y: number; w: number; h?: number; o?: number; c?: string; handle?: boolean}> = ({x, y, w, h = 70, o = 1, c = INK, handle = true}) => (
  <g>
    <path d={`M${x},${y} L${x + w * 0.05},${y + h} Q${x + w * 0.06},${y + h + 8} ${x + w * 0.12},${y + h + 8} L${x + w * 0.88},${y + h + 8} Q${x + w * 0.94},${y + h + 8} ${x + w * 0.95},${y + h} L${x + w},${y}`} fill={rgba('#000000', 0.25)} {...{stroke: c, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: o}} />
    <line x1={x - 10} y1={y} x2={x + w + 10} y2={y} {...sk(o, c, 4)} />
    {handle ? <path d={`M${x + w + 4},${y + 14} L${x + w + 170},${y - 6}`} {...sk(o, c, 9)} /> : null}
  </g>
);
/** A jar: lid, neck, body. Its front (for labels) is x+0.1w .. x+0.9w. */
export const Jar: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string; fill?: string; lid?: boolean}> = ({x, y, w, h, o = 1, c = INK, fill = '#1b1e24', lid = true}) => {
  const lh = h * 0.09, nk = h * 0.06;
  return (
    <g opacity={o}>
      {lid ? <rect x={x + w * 0.16} y={y} width={w * 0.68} height={lh} rx={6} fill={fill} stroke={c} strokeWidth={3} /> : null}
      <path d={`M${x + w * 0.2},${y + lh} L${x + w * 0.2},${y + lh + nk} Q${x},${y + lh + nk + 10} ${x},${y + lh + nk + h * 0.12} L${x},${y + h - 22} Q${x},${y + h} ${x + 22},${y + h} L${x + w - 22},${y + h} Q${x + w},${y + h} ${x + w},${y + h - 22} L${x + w},${y + lh + nk + h * 0.12} Q${x + w},${y + lh + nk + 10} ${x + w * 0.8},${y + lh + nk} L${x + w * 0.8},${y + lh}`}
        fill={fill} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};
/** A plate seen at a low angle: an ellipse with an inner rim. */
export const Plate: React.FC<{cx: number; cy: number; r: number; o?: number; c?: string; glow?: number}> = ({cx, cy, r, o = 1, c = INK, glow = 0}) => (
  <g opacity={o}>
    {glow > 0 ? <ellipse cx={cx} cy={cy} rx={r + 10} ry={r * 0.32 + 8} fill={rgba(C.gold, 0.18 * glow)} stroke={rgba(C.gold, 0.8 * glow)} strokeWidth={3} /> : null}
    <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.3} fill="#1b1e24" stroke={c} strokeWidth={3} />
    <ellipse cx={cx} cy={cy - 2} rx={r * 0.62} ry={r * 0.17} fill="none" stroke={rgba(c, 0.5)} strokeWidth={2} />
  </g>
);
/** A bowl: rim ellipse at y, a half-ellipse body below. */
export const Bowl: React.FC<{cx: number; y: number; w: number; h: number; o?: number; c?: string; fill?: string}> = ({cx, y, w, h, o = 1, c = INK, fill = '#1b1e24'}) => (
  <g opacity={o}>
    <path d={`M${cx - w / 2},${y} A${w / 2},${h} 0 0 0 ${cx + w / 2},${y} Z`} fill={fill} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={cx} cy={y} rx={w / 2} ry={h * 0.16} fill="none" stroke={c} strokeWidth={3} />
  </g>
);
/** A burner ring with flames (lit 0..1). */
export const Burner: React.FC<{cx: number; cy: number; r?: number; lit?: number; o?: number}> = ({cx, cy, r = 70, lit = 1, o = 1}) => {
  const S = useS();
  const fl = Array.from({length: 9}, (_, i) => i);
  return (
    <g opacity={o}>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.22} fill="none" stroke={rgba(INK, 0.6)} strokeWidth={3} />
      {lit > 0 ? fl.map(i => {
        const fx = cx - r * 0.8 + (i * r * 1.6) / 8;
        const hgt = (14 + 6 * Math.sin(S.f / 3 + i * 1.7)) * lit;
        return <path key={i} d={`M${fx - 6},${cy - 2} Q${fx},${cy - hgt * 2} ${fx + 6},${cy - 2} Z`} fill={rgba('#6aa9ff', 0.75 * lit)} stroke={rgba(C.gold, 0.8 * lit)} strokeWidth={1.5} />;
      }) : null}
    </g>
  );
};
/** Line-art icons: a file, an envelope, a database (cylinder). Centre at (x, y), size s. */
export const Icon: React.FC<{k: 'file' | 'mail' | 'db'; x: number; y: number; s?: number; c?: string; o?: number}> = ({k, x, y, s = 90, c = INK, o = 1}) => {
  const h = s / 2;
  if (k === 'file') return <g opacity={o}><path d={`M${x - h * 0.75},${y - h} L${x + h * 0.35},${y - h} L${x + h * 0.75},${y - h * 0.6} L${x + h * 0.75},${y + h} L${x - h * 0.75},${y + h} Z M${x + h * 0.35},${y - h} L${x + h * 0.35},${y - h * 0.6} L${x + h * 0.75},${y - h * 0.6}`} fill="#1b1e24" stroke={c} strokeWidth={3} strokeLinejoin="round" />{[-0.25, 0.05, 0.35].map(t => <line key={t} x1={x - h * 0.45} x2={x + h * 0.45} y1={y + t * h} y2={y + t * h} stroke={rgba(c, 0.6)} strokeWidth={2.5} />)}</g>;
  if (k === 'mail') return <g opacity={o}><rect x={x - h} y={y - h * 0.66} width={s} height={h * 1.32} rx={6} fill="#1b1e24" stroke={c} strokeWidth={3} /><path d={`M${x - h},${y - h * 0.62} L${x},${y + h * 0.1} L${x + h},${y - h * 0.62}`} fill="none" stroke={c} strokeWidth={3} strokeLinejoin="round" /></g>;
  return <g opacity={o}><path d={`M${x - h * 0.8},${y - h * 0.7} L${x - h * 0.8},${y + h * 0.7} A${h * 0.8},${h * 0.25} 0 0 0 ${x + h * 0.8},${y + h * 0.7} L${x + h * 0.8},${y - h * 0.7}`} fill="#1b1e24" stroke={c} strokeWidth={3} /><ellipse cx={x} cy={y - h * 0.7} rx={h * 0.8} ry={h * 0.25} fill="#1b1e24" stroke={c} strokeWidth={3} /><path d={`M${x - h * 0.8},${y - h * 0.1} A${h * 0.8},${h * 0.25} 0 0 0 ${x + h * 0.8},${y - h * 0.1}`} fill="none" stroke={rgba(c, 0.6)} strokeWidth={2.5} /></g>;
};

// ---------------------------------------------------------------- the menu card (S0-2, S6-1)
export const COURSES: {t: string; c: string}[] = [
  {t: 'Evaluation', c: C.gold}, {t: 'Types', c: C.teal}, {t: 'Definitions and functions', c: C.blue}, {t: 'Types are values too', c: C.violet},
];
/** One course on the menu card: a numeral and a name; lit 0..1 brings it from dim to its colour. */
export const Course: React.FC<{x: number; y: number; i: number; at?: K; lit?: number; s?: number; children?: React.ReactNode}> = ({x, y, i, at = 0, lit = 1, s = 50, children}) => {
  const c = COURSES[i];
  return (
    <In at={at} x={x} y={y} from="left">
      <div style={{display: 'flex', alignItems: 'center', gap: 24, opacity: 0.35 + 0.65 * lit}}>
        <div style={{width: s * 1.1, height: s * 1.1, borderRadius: '50%', border: `3px solid ${mix(C.dim, c.c, lit)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: s * 0.6, color: mix(C.dim, c.c, lit)}}>{i + 1}</div>
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 800, color: mix(C.dim, c.c, lit), whiteSpace: 'nowrap'}}>{c.t}</div>
        {children}
      </div>
    </In>
  );
};

/** A homography from a w×h box to a quad (corners in px, order TL, TR, BR, BL), as a CSS matrix3d. */
export const quadMatrix = (w: number, h: number, q: [number, number][]) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, c = x0;
  const d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3, f = y0;
  // unit square -> quad; pre-scale by 1/w, 1/h
  const A = a / w, B = b / h, D = d / w, E = e / h, G = g / w, Hh = hh / h;
  return `matrix3d(${A},${D},0,${G},${B},${E},0,${Hh},0,0,1,0,${c},${f},0,1)`;
};
