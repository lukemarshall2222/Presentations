// Types From Terms: the video's own pieces. Mono terms on a fixed character grid (so a wire can find any
// column), the coral wire, the Inhabitant Lamp, evidence bags and proposition cards, the Dictionary, the
// Dependency Grid, rule fraction cards with Sort Dials, flag derivations, the slate shelf and the amber goal.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';

type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25});
/** Opacity for something that fades in on one key and (optionally) out on another. */
export const useFade = () => {
  const S = useS();
  return (a: K, b?: K, dur = 12) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined || !S.on(b) ? 1 : 1 - S.lin(b, dur));
};

// ---------------------------------------------------------------- colour keys for term markup
export const KEY: Record<string, string> = {
  p: C.paper, q: C.paper2, b: C.blue, a: C.amber, v: C.lilac, c: C.coral, r: C.rose, h: C.parch, s: C.slate,
  g: C.green, x: C.red, d: C.dim,
};
type Seg = {t: string; c?: string};
/** Markup: plain text in the default colour, and {k|text} in colour key k (see KEY). No nesting. */
export const parse = (t: string): Seg[] => {
  const out: Seg[] = [];
  const re = /\{([a-z])\|([^}]*)\}/g;
  let i = 0, m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    if (m.index > i) out.push({t: t.slice(i, m.index)});
    out.push({t: m[2], c: KEY[m[1]]});
    i = m.index + m[0].length;
  }
  if (i < t.length) out.push({t: t.slice(i)});
  return out;
};
export const plain = (t: string) => parse(t).map(s => s.t).join('');
export const CW = 0.6; // character cell, in em
/** Glyphs the mono font lacks fall back wide or low: draw them in-cell. */
const GLYPH: Record<string, [string, string]> = {
  '∗': ['*', 'translateY(0.1em)'],
};
/** The arrow, drawn in its cell (the fallback glyph runs wide). */
const Arw: React.FC<{two?: boolean}> = ({two}) => (
  <svg viewBox="0 0 60 100" style={{width: '0.6em', height: '1em', verticalAlign: '-0.2em', overflow: 'visible'}}>
    <line x1={-2} y1={52} x2={60} y2={52} stroke="currentColor" strokeWidth={7} strokeLinecap="round" />
    <polyline points="42,37 61,52 42,67" fill="none" stroke="currentColor" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    {two ? <polyline points="30,37 49,52 30,67" fill="none" stroke="currentColor" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /> : null}
  </svg>
);
export const tw = (t: string, s: number) => [...plain(t)].length * CW * s;
/** Column of the nth occurrence of sub in the plain text. */
export const col = (t: string, sub: string, nth = 0) => {
  const p = [...plain(t)];
  const q = [...sub];
  let n = 0;
  for (let i = 0; i + q.length <= p.length; i++) {
    if (q.every((ch, j) => p[i + j] === ch)) { if (n === nth) return i; n++; }
  }
  return 0;
};
/** x of the centre of substring sub (nth) in a Tx placed at x (left edge) with size s. */
export const cxOf = (x: number, s: number, t: string, sub: string, nth = 0) => x + (col(t, sub, nth) + [...sub].length / 2) * CW * s;

/**
 * A term, type or rule on a fixed character grid: every character takes 0.6em, whatever its glyph, so
 * columns are exact. n: characters shown (typewriter). center: x is the centre. glow: a soft halo.
 */
export const Tx: React.FC<{x: number; y: number; t: string; s?: number; c?: string; w?: number; o?: number; n?: number; center?: boolean; right?: boolean; style?: React.CSSProperties; glow?: string; strike?: number; font?: boolean}> =
  ({x, y, t, s = 32, c = C.paper, w = 500, o = 1, n, center, right, style, glow, strike = 0, font}) => {
    if (o <= 0) return null;
    const segs = parse(t);
    const L = [...plain(t)].length;
    const W = L * CW * s;
    const left = center ? x - W / 2 : right ? x - W : x;
    let k = 0;
    const lim = n === undefined ? L : n;
    return (
      <div style={{position: 'absolute', left, top: y, height: s * 1.3, width: W, opacity: o, whiteSpace: 'pre', fontFamily: font ? FONT : MONO, fontSize: s, fontWeight: w, lineHeight: `${s * 1.3}px`, textShadow: glow ? `0 0 16px ${glow}` : undefined, ...style}}>
        {segs.map((sg, i) => (
          <React.Fragment key={i}>
            {[...sg.t].map((ch, j) => {
              const idx = k++;
              if (idx >= lim) return null;
              const fx = GLYPH[ch];
              const col = sg.c || c;
              if (ch === '→' || ch === '↠') return <span key={j} style={{display: 'inline-block', width: `${CW}em`, color: col}}><Arw two={ch === '↠'} /></span>;
              return <span key={j} style={{display: 'inline-block', width: `${CW}em`, textAlign: 'center', color: col}}>{fx ? <span style={{display: 'inline-block', transform: fx[1]}}>{fx[0]}</span> : ch}</span>;
            })}
          </React.Fragment>
        ))}
        {strike > 0 ? <div style={{position: 'absolute', left: -4, top: s * 0.66, width: (W + 8) * strike, height: Math.max(3, s * 0.09), borderRadius: 2, background: C.red}} /> : null}
      </div>
    );
  };

/** Caption in Figtree that fades in on a key (and out on another). */
export const Cap: React.FC<{x: number; y: number; at: K; out?: K; s?: number; c?: string; w?: number; center?: boolean; wt?: number; it?: boolean; d?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at, out, s = 30, c = C.text, w, center, wt = 600, it, d = 0, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const o = S.lin(at, 12, d) * (out === undefined || !S.on(out) ? 1 : 1 - S.lin(out, 10));
    if (o <= 0) return null;
    const lift = (1 - S.ease(at, 14, d)) * 14;
    return (
      <div style={{position: 'absolute', left: center ? x - (w ?? 1200) / 2 : x, top: y + lift, width: center ? (w ?? 1200) : w, textAlign: center ? 'center' : undefined, opacity: o, ...txt(s, wt, c), fontStyle: it ? 'italic' : undefined, ...style}}>{children}</div>
    );
  };

/** A plain rounded panel. */
export const Pan: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; fill?: string; bw?: number; dash?: boolean; r?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, c = C.line, o = 1, fill, bw = 2.5, dash, r = 18, style, children}) => o > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: r, border: `${bw}px ${dash ? 'dashed' : 'solid'} ${c}`, background: fill ?? `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, ...style}}>{children}</div>
  ) : null;

// ---------------------------------------------------------------- the coral wire
export const qpt = (x1: number, y1: number, x2: number, y2: number, h: number, t: number) => {
  const cx = (x1 + x2) / 2, cy = Math.min(y1, y2) - h;
  const u = 1 - t;
  return {x: u * u * x1 + 2 * u * t * cx + t * t * x2, y: u * u * y1 + 2 * u * t * cy + t * t * y2};
};
/** An arc from (x1,y1) to (x2,y2), bulging up by h (negative: down). p draws it; tok travels it at tp. Use inside Svg. */
export const Wire: React.FC<{x1: number; y1: number; x2: number; y2: number; h?: number; p?: number; c?: string; w?: number; dash?: boolean; tok?: string; tp?: number; ts?: number; o?: number; dot?: boolean}> =
  ({x1, y1, x2, y2, h = 60, p = 1, c = C.coral, w = 3.5, dash, tok, tp = 0, ts = 30, o = 1, dot = true}) => {
    if (p <= 0 || o <= 0) return null;
    const cx = (x1 + x2) / 2, cy = Math.min(y1, y2) - h;
    const L = Math.hypot(x2 - x1, y2 - y1) + Math.abs(h) * 1.4 + 20;
    const pt = qpt(x1, y1, x2, y2, h, tp);
    return (
      <g opacity={o}>
        <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round"
          strokeDasharray={dash ? '8 8' : `${L} ${L}`} strokeDashoffset={dash ? 0 : L * (1 - p)} opacity={dash ? p : 1} />
        {dot ? <circle cx={x1} cy={y1} r={w + 1.5} fill={c} /> : null}
        {dot && p >= 1 ? <circle cx={x2} cy={y2} r={w + 1.5} fill={c} /> : null}
        {tok && tp > 0 && tp < 1 ? (
          <g>
            <circle cx={pt.x} cy={pt.y} r={ts * 0.75} fill={C.bg} stroke={c} strokeWidth={2.5} />
            <text x={pt.x} y={pt.y + ts * 0.36} textAnchor="middle" fill={C.paper} fontFamily={MONO} fontWeight={700} fontSize={ts}>{tok}</text>
          </g>
        ) : null}
      </g>
    );
  };

// ---------------------------------------------------------------- lamp, evidence bag, proposition card
/** The Inhabitant Lamp: dark, lit green (lit 0..1), or dark with a red ✗ (no 0..1). */
export const Lamp: React.FC<{x: number; y: number; r?: number; lit?: number; no?: number; o?: number}> = ({x, y, r = 18, lit = 0, no = 0, o = 1}) => o > 0 ? (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: o}}>
    <div style={{position: 'absolute', left: r * 0.55, top: -r * 0.5, width: r * 0.9, height: r * 0.6, borderRadius: 3, background: '#4a505c'}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: lit > 0 ? `radial-gradient(circle at 40% 35%, #d9ffe9, ${C.green} 55%, #2f8f5f)` : 'radial-gradient(circle at 40% 35%, #4b515d, #2a2e36 70%)', border: `2px solid ${lit > 0 ? C.green : '#535a67'}`, boxShadow: lit > 0 ? `0 0 ${28 * lit}px ${rgba(C.green, 0.85 * lit)}, 0 0 ${70 * lit}px ${rgba(C.green, 0.35 * lit)}` : undefined, opacity: 1}} />
    {lit > 0 && lit < 1 ? <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #4b515d, #2a2e36 70%)', opacity: 1 - lit}} /> : null}
    {no > 0 ? <div style={{position: 'absolute', left: -r * 0.2, top: -r * 0.45, width: 2.4 * r, textAlign: 'center', opacity: no, ...txt(r * 2.2, 800, C.red), transform: `scale(${0.6 + 0.4 * no})`}}>✗</div> : null}
  </div>
) : null;

/** A sealed evidence bag with a paper tag. */
export const Bag: React.FC<{x: number; y: number; w?: number; tag?: React.ReactNode; o?: number; s?: number; rot?: number; tagMono?: boolean; seal?: number}> = ({x, y, w = 92, tag, o = 1, s = 24, rot = 0, tagMono, seal = 1}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 1.1, opacity: o, transform: `rotate(${rot}deg)`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(180deg, rgba(235,231,224,0.20), rgba(235,231,224,0.08))', border: `2px solid ${rgba(C.paper, 0.6)}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: w * 0.14, height: w * 0.09, background: rgba(C.red, 0.75 * seal)}} />
    <div style={{position: 'absolute', left: w * 0.18, top: w * 0.38, width: w * 0.64, height: w * 0.5, borderRadius: 6, border: `1.5px dashed ${rgba(C.paper, 0.4)}`}} />
    {tag !== undefined ? (
      <div style={{position: 'absolute', left: w * 0.55, top: w * 0.7, padding: '2px 10px', borderRadius: 5, background: C.parch, color: '#2a2418', fontFamily: tagMono ? MONO : FONT, fontSize: s, fontWeight: 700, whiteSpace: 'nowrap', boxShadow: '0 4px 10px rgba(0,0,0,0.4)', transform: 'rotate(-4deg)'}}>{tag}</div>
    ) : null}
  </div>
) : null;

/** A lilac proposition (or type) card: its term, a lamp at the top right, and an exhibit slot underneath. */
export const PropCard: React.FC<{x: number; y: number; w?: number; h?: number; t: string; s?: number; grey?: number; lit?: number; no?: number; lamp?: boolean; slot?: boolean; slotO?: number; o?: number; lr?: number; children?: React.ReactNode}> =
  ({x, y, w = 360, h = 200, t, s = 52, grey = 0, lit = 0, no = 0, lamp = true, slot = true, slotO = 1, o = 1, lr = 26, children}) => o > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: grey > 0 ? `linear-gradient(180deg, ${C.panel2}, ${C.panel})` : `linear-gradient(180deg, ${rgba(C.lilac, 0.22)}, ${rgba(C.lilac, 0.08)})`, border: `3px solid ${grey > 0 ? '#5a6070' : C.lilac}`, filter: grey > 0 ? `saturate(${1 - grey})` : undefined}} />
      <Tx x={w / 2} y={22} t={t} s={s} c={grey > 0 ? '#8f95a3' : C.lilac} w={700} center />
      {lamp ? <Lamp x={w - lr - 22} y={lr + 22} r={lr} lit={lit} no={no} /> : null}
      {slot ? <div style={{position: 'absolute', left: 24, right: 24, top: h - 82, height: 62, borderRadius: 12, border: `2px dashed ${rgba(grey > 0 ? '#7a8090' : C.lilac, 0.6)}`, opacity: slotO, background: 'rgba(0,0,0,0.18)'}} /> : null}
      {children}
    </div>
  ) : null;

// ---------------------------------------------------------------- the Dictionary
export type DRow = {l: React.ReactNode; r: string; p?: number; lit?: number; empty?: boolean};
/** Two columns: logic (parchment) and λP (lilac). Each row fades in on its own progress p; lit glows it. */
export const Dict: React.FC<{x: number; y: number; w?: number; rows: DRow[]; rh?: number; s?: number; o?: number; head?: number; lw?: number}> =
  ({x, y, w = 1000, rows, rh = 58, s = 28, o = 1, head = 1, lw = 0.5}) => o > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w * lw - 10, height: 50, borderRadius: 10, background: rgba(C.parch, 0.16), border: `2px solid ${rgba(C.parch, 0.6)}`, opacity: head, ...txt(28, 800, C.parch), lineHeight: '46px', textAlign: 'center'}}>logic</div>
      <div style={{position: 'absolute', left: w * lw + 10, top: 0, width: w * (1 - lw) - 10, height: 50, borderRadius: 10, background: rgba(C.lilac, 0.16), border: `2px solid ${rgba(C.lilac, 0.6)}`, opacity: head, ...txt(28, 800, C.lilac), lineHeight: '46px', textAlign: 'center'}}>λP</div>
      {rows.map((r, i) => {
        const p = r.p ?? 1;
        if (p <= 0) return null;
        const top = 62 + i * rh;
        const lit = r.lit ?? 0;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: top + (1 - p) * 16, width: w, height: rh - 8, opacity: p}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: lit > 0 ? rgba(C.coral, 0.14 * lit) : 'rgba(255,255,255,0.03)', border: `1.5px solid ${lit > 0 ? rgba(C.coral, 0.8 * lit) : rgba('#ffffff', 0.07)}`}} />
            <div style={{position: 'absolute', left: 20, top: 0, height: rh - 8, display: 'flex', alignItems: 'center', ...txt(s, 600, C.parch)}}>{r.l}</div>
            {r.empty ? (
              <div style={{position: 'absolute', left: w * lw + 20, right: 20, top: 8, height: rh - 24, borderRadius: 8, border: `2px dashed ${rgba(C.dim, 0.5)}`}} />
            ) : (
              <Tx x={w * lw + 20} y={(rh - 8 - s * 1.3) / 2} t={r.r} s={s} c={C.lilac} w={600} />
            )}
          </div>
        );
      })}
    </div>
  ) : null;

// ---------------------------------------------------------------- the Dependency Grid
/** 2×2: rows terms/types (what depends), columns on terms/on types. tl: top-left lit; coral: outline 0..1;
    fill: coral fill 0..1; right: faint captions on the right cells (0..1). */
export const Grid: React.FC<{x: number; y: number; cw?: number; ch?: number; tl?: number; coral?: number; fill?: number; label?: number; right?: number; o?: number; tlText?: React.ReactNode; s?: number; flick?: number; children?: React.ReactNode}> =
  ({x, y, cw = 300, ch = 170, tl = 1, coral = 0, fill = 0, label = 0, right = 0, o = 1, tlText, s = 26, flick = 0, children}) => o > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: 170 + 2 * cw, height: 60 + 2 * ch, opacity: o}}>
      <div style={{position: 'absolute', left: 170, top: 0, width: cw, textAlign: 'center', ...txt(s, 700, C.dim)}}>on terms</div>
      <div style={{position: 'absolute', left: 170 + cw, top: 0, width: cw, textAlign: 'center', ...txt(s, 700, C.dim)}}>on types</div>
      <div style={{position: 'absolute', left: 0, top: 50 + ch / 2 - s * 0.7, width: 156, textAlign: 'right', ...txt(s, 700, C.dim)}}>terms</div>
      <div style={{position: 'absolute', left: 0, top: 50 + ch + ch / 2 - s * 0.7, width: 156, textAlign: 'right', ...txt(s, 700, C.dim)}}>types</div>
      {[0, 1].map(r => [0, 1].map(c => {
        const L = 170 + c * cw, T = 50 + r * ch;
        let bg = 'rgba(255,255,255,0.025)', bd = rgba('#ffffff', 0.12);
        if (r === 0 && c === 0) { bg = rgba(C.paper, 0.16 * tl); bd = tl > 0 ? rgba(C.paper, 0.4 + 0.4 * tl) : bd; }
        if (r === 1 && c === 0) {
          const k = Math.max(fill, flick);
          bg = k > 0.01 ? rgba(C.coral, 0.28 * k) : bg;
          bd = coral > 0.01 || k > 0.01 ? rgba(C.coral, Math.max(coral, k)) : bd;
        }
        return <div key={`${r}${c}`} style={{position: 'absolute', left: L + 4, top: T + 4, width: cw - 8, height: ch - 8, borderRadius: 14, background: bg, border: `2.5px solid ${bd}`, boxSizing: 'border-box'}} />;
      }))}
      {tlText ? <div style={{position: 'absolute', left: 174, top: 54, width: cw - 8, height: ch - 8, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: tl}}>{tlText}</div> : null}
      {label > 0 ? <div style={{position: 'absolute', left: 174, top: 54 + ch, width: cw - 8, height: ch - 8, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: label, ...txt(s, 700, C.coral)}}>types depending on terms</div> : null}
      {right > 0 ? <>
        <div style={{position: 'absolute', left: 174 + cw, top: 54, width: cw - 8, height: ch - 8, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: right, ...txt(s, 600, C.dim), fontStyle: 'italic'}}>type constructors</div>
        <div style={{position: 'absolute', left: 174 + cw, top: 54 + ch, width: cw - 8, height: ch - 8, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: right, ...txt(s, 600, C.dim), fontStyle: 'italic'}}>polymorphism</div>
      </> : null}
      {children}
    </div>
  ) : null;

// ---------------------------------------------------------------- the Sort Dial
/** A small rose dial reading ∗ (v = 0) or □ (v = 1). grey: greyed out. */
export const Dial: React.FC<{x: number; y: number; r?: number; v?: number; o?: number; grey?: number}> = ({x, y, r = 26, v = 0, o = 1, grey = 0}) => {
  if (o <= 0) return null;
  const col = grey > 0 ? '#6b7180' : C.rose;
  const ang = lerp(-50, 50, v);
  const rad = (ang - 90) * Math.PI / 180;
  return (
    <div style={{position: 'absolute', left: x - r - 26, top: y - r - 4, width: 2 * r + 52, height: 2 * r + 8, opacity: o}}>
      <svg width={2 * r + 52} height={2 * r + 8} style={{overflow: 'visible'}}>
        <circle cx={r + 26} cy={r + 4} r={r} fill={rgba(col, 0.12)} stroke={col} strokeWidth={2.5} />
        <line x1={r + 26} y1={r + 4} x2={r + 26 + Math.cos(rad) * r * 0.82} y2={r + 4 + Math.sin(rad) * r * 0.82} stroke={col} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={r + 26} cy={r + 4} r={3.5} fill={col} />
        <text x={8} y={r + 14} fill={col} fontFamily={MONO} fontWeight={700} fontSize={r * 0.95} opacity={0.5 + 0.5 * (1 - v)} textAnchor="middle">*</text>
        <text x={2 * r + 44} y={r + 14} fill={col} fontFamily={MONO} fontWeight={700} fontSize={r * 0.95} opacity={0.5 + 0.5 * v} textAnchor="middle">□</text>
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------- rule fraction cards
export type RP = {t: string; p?: number; lit?: number; o?: number};
/** Geometry of a rule card: where each premiss and the conclusion sit (left edges, tops), absolute. */
export const ruleGeo = (x: number, y: number, w: number, prem: RP[], concl: RP, s: number, gap = 70) => {
  const ws = prem.map(p => tw(p.t, s));
  const tot = ws.reduce((a, b) => a + b, 0) + gap * Math.max(0, prem.length - 1);
  const cx = x + w / 2;
  let px = cx - tot / 2;
  const py = y + 74;
  const ps = ws.map(wd => { const r = {x: px, y: py, w: wd}; px += wd + gap; return r; });
  const ly = py + s * 1.45;
  const cw = tw(concl.t, s);
  return {prem: ps, line: {x1: Math.min(cx - tot / 2, cx - cw / 2) - 20, x2: Math.max(cx + tot / 2, cx + cw / 2) + 20, y: ly}, concl: {x: cx - cw / 2, y: ly + 14, w: cw}, cx};
};
/** A rule as a fraction card: premisses over a line, conclusion under it, name at the right of the line. */
export const Rule: React.FC<{x: number; y: number; w: number; h?: number; name: string; prem: RP[]; concl: RP; s?: number; line?: number; o?: number; c?: string; badge?: number; side?: string; sideBelow?: boolean; grey?: number; gap?: number; nameC?: string; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h = 230, name, prem, concl, s = 30, line = 1, o = 1, c = C.lilac, badge = 0, side, sideBelow, grey = 0, gap = 70, nameC, style, children}) => {
    if (o <= 0) return null;
    const g = ruleGeo(0, 0, w, prem, concl, s, gap);
    const ink = grey > 0 ? '#8b919c' : C.paper;
    const bc = grey > 0 ? '#4a505c' : c;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${rgba(bc, 0.7)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: 22, top: 14, ...txt(28, 800, grey > 0 ? '#8b919c' : (nameC ?? c), true)}}>{name}</div>
        {badge > 0 ? <div style={{position: 'absolute', right: 18, top: 12, width: 46, height: 46, borderRadius: 12, background: rgba(C.coral, 0.2 * badge + 0.05), border: `2.5px solid ${rgba(C.coral, 0.4 + 0.6 * badge)}`, boxShadow: badge > 0.6 ? `0 0 ${24 * badge}px ${rgba(C.coral, 0.5 * badge)}` : undefined, ...txt(32, 800, C.coral, true), lineHeight: '42px', textAlign: 'center'}}>Π</div> : null}
        {prem.map((p, i) => <Tx key={i} x={g.prem[i].x} y={g.prem[i].y} t={p.t} s={s} c={ink} o={(p.p ?? 1) * (p.o ?? 1)} glow={p.lit ? rgba(C.amber, 0.9 * p.lit) : undefined} style={p.lit ? {background: rgba(C.amber, 0.12 * p.lit), borderRadius: 8} : undefined} />)}
        <div style={{position: 'absolute', left: g.line.x1, top: g.line.y, width: (g.line.x2 - g.line.x1) * line, height: 3, borderRadius: 2, background: ink}} />
        {side && !sideBelow ? <div style={{position: 'absolute', left: g.line.x2 + 14, top: g.line.y - 18, opacity: line, ...txt(24, 600, C.dim)}}>{side}</div> : null}
        {side && sideBelow ? <div style={{position: 'absolute', left: 0, width: w, textAlign: 'center', top: g.concl.y + s * 1.4, opacity: line * (concl.p ?? 1), ...txt(24, 600, C.dim)}}>{side}</div> : null}
        <Tx x={g.concl.x} y={g.concl.y} t={concl.t} s={s} c={ink} o={(concl.p ?? 1) * (concl.o ?? 1)} glow={concl.lit ? rgba(C.amber, 0.9 * concl.lit) : undefined} />
        {children}
      </div>
    );
  };

// ---------------------------------------------------------------- flag derivations
export type DR = {flag?: boolean; d: number; t: string; n?: string; why?: string; p?: number; o?: number; c?: string; dx?: number; dy?: number; close?: boolean; blur?: number};
/**
 * Flag notation. Rows are flags (a declaration in a slate box) or numbered lines, at depth d. A flag's pole
 * runs down beside every visible row after it with a greater depth. Row i sits at y + i*lh (plus dy).
 */
export const Deriv: React.FC<{x: number; y: number; rows: DR[]; lh?: number; s?: number; ind?: number; whyX?: number; o?: number; numW?: number}> =
  ({x, y, rows, lh = 52, s = 28, ind = 46, whyX = 760, o = 1, numW = 4.2}) => {
    if (o <= 0) return null;
    const vis = rows.map(r => (r.p ?? 1) > 0);
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
        {rows.map((r, i) => {
          if (!r.flag || !vis[i]) return null;
          // pole: down through following visible rows that are deeper
          let last = i;
          for (let j = i + 1; j < rows.length; j++) { if (rows[j].d <= r.d) break; if (vis[j]) last = j; }
          const top = i * lh + (r.dy ?? 0) + lh * 0.82;
          const bot = last * lh + (rows[last].dy ?? 0) + lh * 0.92;
          const px = r.d * ind + 10 + (r.dx ?? 0);
          const hgt = Math.max(0, bot - top) * (r.p ?? 1);
          return <div key={'p' + i} style={{position: 'absolute', left: px, top, width: 4, height: hgt, borderRadius: 2, background: C.slate, opacity: (r.o ?? 1) * 0.9}} />;
        })}
        {rows.map((r, i) => {
          const p = r.p ?? 1;
          if (p <= 0) return null;
          const top = i * lh + (r.dy ?? 0);
          const lx = r.d * ind + (r.dx ?? 0);
          const op = Math.min(1, p * 1.5) * (r.o ?? 1);
          const bl = r.blur ? {filter: `blur(${r.blur}px)`} : {};
          if (r.flag) {
            return (
              <div key={i} style={{position: 'absolute', left: lx, top: top + (1 - p) * 12, opacity: op, ...bl}}>
                <div style={{position: 'absolute', left: 0, top: 4, height: lh - 12, padding: '0 14px', boxSizing: 'border-box', minWidth: 60, borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14), display: 'flex', alignItems: 'center'}}>
                  <span style={{fontFamily: MONO, fontSize: s, color: r.c ?? C.paper, whiteSpace: 'pre'}}>{plain(r.t)}</span>
                </div>
              </div>
            );
          }
          return (
            <div key={i} style={{position: 'absolute', left: lx, top: top + (1 - p) * 12, opacity: op, ...bl}}>
              <div style={{position: 'absolute', left: 12, top: (lh - s * 1.3) / 2, ...txt(s * 0.86, 700, C.dim, true), whiteSpace: 'pre'}}>{r.n ?? ''}</div>
              <Tx x={12 + numW * CW * s} y={(lh - s * 1.3) / 2} t={r.t} s={s} c={r.c ?? C.paper} />
              {r.why ? <div style={{position: 'absolute', left: whyX - lx, top: (lh - s * 1.1) / 2, whiteSpace: 'pre', ...txt(s * 0.86, 500, C.dim, true)}}>{r.why}</div> : null}
            </div>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- the slate shelf (context Γ)
export type SE = {t: string; p?: number; lit?: number; c?: string};
/** An open slate ledge with declarations standing on it. Entries are laid left to right. */
export const Shelf: React.FC<{x: number; y: number; w: number; items?: SE[]; s?: number; o?: number; label?: string; gap?: number}> = ({x, y, w, items = [], s = 26, o = 1, label = 'Γ', gap = 18}) => {
  if (o <= 0) return null;
  let cx = 54;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: s * 1.6 + 16, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: s * 1.6 + 4, width: w, height: 6, borderRadius: 3, background: C.slate}} />
      <div style={{position: 'absolute', left: 4, top: s * 1.6 + 10, width: 10, height: 18, background: rgba(C.slate, 0.6)}} />
      <div style={{position: 'absolute', right: 4, top: s * 1.6 + 10, width: 10, height: 18, background: rgba(C.slate, 0.6)}} />
      <div style={{position: 'absolute', left: 8, top: 2, ...txt(s * 1.1, 700, C.slate, true)}}>{label}</div>
      {items.map((it, i) => {
        const p = it.p ?? 1;
        const W = tw(it.t, s) + 24;
        const left = cx; cx += W + gap;
        if (p <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: left + (1 - p) * 40, top: 0, width: W, height: s * 1.5, borderRadius: 8, background: rgba(C.slate, 0.13), border: `2px solid ${rgba(it.lit ? C.amber : C.slate, it.lit ? 0.9 : 0.55)}`, opacity: Math.min(1, p * 1.4)}}>
            <Tx x={12} y={(s * 1.5 - s * 1.3) / 2 - 2} t={it.t} s={s} c={it.c ?? C.paper} />
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- amber goal
/** The amber goal box `? : T`. fill: term shown in the box instead of ?, paper once closed (done 0..1). */
export const Goal: React.FC<{x: number; y: number; t: string; s?: number; o?: number; fill?: string; done?: number; boxW?: number; center?: boolean}> = ({x, y, t, s = 34, o = 1, fill, done = 0, boxW, center}) => {
  if (o <= 0) return null;
  const inner = fill ?? '?';
  const bw = boxW ?? Math.max(1.6, [...inner].length) * CW * s + 26;
  const total = bw + 16 + tw(' : ' + t, s);
  const left = center ? x - total / 2 : x;
  const col = done > 0 ? C.paper : C.amber;
  return (
    <div style={{position: 'absolute', left, top: y, opacity: o, height: s * 1.6}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: bw, height: s * 1.6, borderRadius: 10, border: `3px solid ${done > 0 ? rgba(C.paper, 0.8) : C.amber}`, background: done > 0 ? rgba(C.paper, 0.1) : rgba(C.amber, 0.12), boxSizing: 'border-box'}}>
        <Tx x={bw / 2} y={s * 0.15} t={inner} s={s} c={col} w={700} center />
      </div>
      <Tx x={bw + 8} y={s * 0.15} t={' : ' + t} s={s} c={C.lilac} />
    </div>
  );
};

/** A small paper tile or token. */
export const Tok: React.FC<{x: number; y: number; t: string; s?: number; c?: string; o?: number; bg?: string; bd?: string; center?: boolean; pad?: number}> = ({x, y, t, s = 30, c = C.paper, o = 1, bg, bd, center = true, pad = 14}) => {
  if (o <= 0) return null;
  const W = tw(t, s) + 2 * pad, Hh = s * 1.5;
  return (
    <div style={{position: 'absolute', left: center ? x - W / 2 : x, top: center ? y - Hh / 2 : y, width: W, height: Hh, borderRadius: 10, background: bg ?? rgba(c, 0.12), border: `2px solid ${bd ?? rgba(c, 0.7)}`, opacity: o}}>
      <Tx x={pad} y={(Hh - s * 1.3) / 2} t={t} s={s} c={c} w={600} />
    </div>
  );
};

/** Parchment card for ordinary logic. */
export const Parch: React.FC<{x: number; y: number; w: number; h: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o = 1, style, children}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 14, background: 'linear-gradient(180deg, #2b2720, #221f1a)', border: `2.5px solid ${rgba(C.parch, 0.75)}`, boxShadow: '0 14px 34px rgba(0,0,0,0.45)', ...style}}>{children}</div>
) : null;

// ---------------------------------------------------------------- the seven rules of λP, and the Rule Wall
export type RuleDef = {k: string; name: string; prem: string[]; concl: string; side?: string; changed?: boolean; glow?: [number, number]};
export const RULES: Record<string, RuleDef> = {
  sort: {k: 'sort', name: '(sort)', prem: [], concl: '∅ ⊢ ∗ : □'},
  var: {k: 'var', name: '(var)', prem: ['Γ ⊢ A : s'], concl: 'Γ, x : A ⊢ x : A', side: 'x not in Γ'},
  weak: {k: 'weak', name: '(weak)', prem: ['Γ ⊢ A : B', 'Γ ⊢ C : s'], concl: 'Γ, x : C ⊢ A : B', side: 'x not in Γ'},
  conv: {k: 'conv', name: '(conv)', prem: ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], concl: 'Γ ⊢ A : B′', side: 'B =β B′'},
  form: {k: 'form', name: '(form)', prem: ['Γ ⊢ A : ∗', 'Γ, x : A ⊢ B : s'], concl: 'Γ ⊢ {c|Π}x : A. B : s', changed: true, glow: [4, 9]},
  appl: {k: 'appl', name: '(appl)', prem: ['Γ ⊢ M : {c|Π}x : A. B', 'Γ ⊢ N : A'], concl: 'Γ ⊢ M N : {c|B[x := N]}', changed: true, glow: [8, 9]},
  abst: {k: 'abst', name: '(abst)', prem: ['Γ, x : A ⊢ M : B', 'Γ ⊢ {c|Π}x : A. B : s'], concl: 'Γ ⊢ {b|λx : A.} M : {c|Π}x : A. B', changed: true, glow: [16, 9]},
};
/** The Rule Wall: four unchanged cards (grey) over three changed ones (coral Π badges). 1720 × 480 at scale 1. */
export const RuleWall: React.FC<{x: number; y: number; scale?: number; o?: number; badge?: number; glow?: number; lit?: Record<string, number>; p?: (k: string) => number}> = ({x, y, scale = 1, o = 1, badge = 1, glow = 0, lit = {}, p}) => {
  if (o <= 0) return null;
  const s = 24;
  const row1 = ['sort', 'var', 'weak', 'conv'], row2 = ['form', 'appl', 'abst'];
  const card = (k: string, cx: number, cy: number, w: number) => {
    const r = RULES[k];
    const pp = p ? p(k) : 1;
    if (pp <= 0) return null;
    const g = ruleGeo(0, 0, w, r.prem.map(t => ({t})), {t: r.concl}, s, 34);
    const l = lit[k] ?? 0;
    return (
      <div key={k} style={{position: 'absolute', left: cx, top: cy + (1 - pp) * 30, opacity: pp}}>
        <Rule x={0} y={0} w={w} h={220} name={r.name} prem={r.prem.map(t => ({t}))} concl={{t: r.concl}} s={s} gap={34} side={r.side} sideBelow
          grey={r.changed ? 0 : 1} c={r.changed ? C.coral : C.line} badge={r.changed ? badge : 0} nameC={r.changed ? C.coral : undefined}
          style={l > 0 ? {filter: `drop-shadow(0 0 ${18 * l}px ${rgba(C.amber, 0.8 * l)})`} : undefined}>
          {r.glow && glow > 0 ? <div style={{position: 'absolute', left: g.concl.x + r.glow[0] * CW * s - 4, top: g.concl.y - 2, width: r.glow[1] * CW * s + 8, height: s * 1.3 + 4, borderRadius: 8, background: rgba(C.coral, 0.25 * glow), boxShadow: `0 0 ${22 * glow}px ${rgba(C.coral, 0.7 * glow)}`, border: `2px solid ${rgba(C.coral, glow)}`}} /> : null}
          {l > 0 ? <div style={{position: 'absolute', inset: -4, borderRadius: 22, border: `3px solid ${rgba(C.amber, l)}`}} /> : null}
        </Rule>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 1720, height: 480, opacity: o, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
      {row1.map((k, i) => card(k, i * 436, 0, 410))}
      {row2.map((k, i) => card(k, i * 582, 254, 556))}
    </div>
  );
};

// ---------------------------------------------------------------- the first derivation, (1)–(18)
export const D18: DR[] = [
  {d: 0, n: '(1)', t: '∗ : □', why: '(sort)'},
  {d: 0, flag: true, t: 'A : ∗'},
  {d: 1, n: '(2)', t: 'A : ∗', why: '(var) on (1)'},
  {d: 1, n: '(3)', t: '∗ : □', why: '(weak) on (1), (1)'},
  {d: 1, flag: true, t: 'x : A'},
  {d: 2, n: '(4)', t: '∗ : □', why: '(weak) on (3), (2)'},
  {d: 1, n: '(5)', t: 'A → ∗ : □', why: '(form) on (2), (4)'},
  {d: 1, flag: true, t: 'P : A → ∗'},
  {d: 2, n: '(6)', t: 'P : A → ∗', why: '(var) on (5)'},
  {d: 2, n: '(7)', t: 'A : ∗', why: '(weak) on (2), (5)'},
  {d: 2, n: '(8)', t: '∗ : □', why: '(weak) on (3), (5)'},
  {d: 2, flag: true, t: 'x : A'},
  {d: 3, n: '(9)', t: 'x : A', why: '(var) on (7)'},
  {d: 3, n: '(10)', t: 'P : A → ∗', why: '(weak) on (6), (7)'},
  {d: 3, n: '(11)', t: 'P x : ∗', why: '(appl) on (10), (9)'},
  {d: 2, n: '(12)', t: '{c|Π}x : A. P x : ∗', why: '(form) on (7), (11)'},
  {d: 2, flag: true, t: 'x : A'},
  {d: 3, flag: true, t: 'y : P x'},
  {d: 4, n: '(13)', t: 'P x : ∗', why: '(weak) on (11), (11)'},
  {d: 3, n: '(14)', t: 'P x → P x : ∗', why: '(form) on (11), (13)'},
  {d: 2, n: '(15)', t: '{c|Π}x : A. P x → P x : ∗', why: '(form) on (7), (14)'},
  {d: 2, flag: true, t: 'x : A'},
  {d: 3, flag: true, t: 'y : P x'},
  {d: 4, n: '(16)', t: 'y : P x', why: '(var) on (11)'},
  {d: 3, n: '(17)', t: '{b|λy : P x.} y : P x → P x', why: '(abst) on (16), (14)'},
  {d: 2, n: '(18)', t: '{b|λx : A. λy : P x.} y : {c|Π}x : A. P x → P x', why: '(abst) on (17), (15)'},
];

export {CL, interpolate};
