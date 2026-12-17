// Motifs for Types From Types: coloured terms on a fixed mono grid, the Type Machine, the Level Tower, the Sort Dial,
// the Dependency Grid as a bed plan, rule cards, the context shelf, flag derivations, small trees, plants.
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, interpolate, CL} from './kit';

type K = string | number;
export const P = M;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const CW = 0.6; // JetBrains Mono advance, in em

/** Opacity for something that fades in on one key and (optionally) out on another. */
export const useFade = () => {
  const S = useS();
  return (a: K, b?: K, dur = 12) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined ? 1 : 1 - S.lin(b, dur));
};
/** A value that eases from stop to stop: [[key, value], ...]. */
export const useTrack = () => {
  const S = useS();
  return (stops: [K, number][], dur = 14) => {
    let v = stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      const [k, nv] = stops[i];
      if (S.on(k)) v = lerp(v, nv, S.ease(k, dur));
    }
    return v;
  };
};
export const txt = (s: number, w = 600, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25});
export {interpolate, CL};

// ---------------------------------------------------------------- notation: colour by meaning
const GREEK = /[α-κμ-ωϕ]/; // every lower-case Greek letter but λ
const TYWORDS = ['nat', 'bool', 'List', 'Maybe', 'Tree', 'Either'];
/** One colour per character of a formula, from the video's colour code. */
export const paint = (t: string, base: string = C.text): string[] => {
  const n = t.length;
  const c: string[] = Array(n).fill(base);
  const isL = (ch: string) => /[A-Za-z0-9_]/.test(ch);
  for (let i = 0; i < n; i++) {
    const ch = t[i];
    if (ch === '∗' || ch === '□') c[i] = M.kd;
    else if (GREEK.test(ch)) c[i] = M.ty;
    else if (ch === 'Π') c[i] = M.poly;
    else if (ch === 'Γ' || ch === '∅') c[i] = M.ctx;
    else if (ch === '⊢') c[i] = C.dim;
    else if (ch === 's' && !isL(t[i - 1] || ' ') && !isL(t[i + 1] || ' ')) c[i] = M.kd;
    else if (/[a-z]/.test(ch) && !isL(t[i - 1] || ' ') && !isL(t[i + 1] || ' ')) c[i] = M.tm;
    else if (/[MN]/.test(ch) && !isL(t[i - 1] || ' ') && !isL(t[i + 1] || ' ')) c[i] = M.tm;
  }
  for (const w of TYWORDS) {
    let k = t.indexOf(w);
    while (k >= 0) {
      if (!isL(t[k - 1] || ' ') && !isL(t[k + w.length] || ' ')) for (let j = 0; j < w.length; j++) c[k + j] = M.ty;
      k = t.indexOf(w, k + 1);
    }
  }
  // arrows take the colour of what they join (kinds rose, types lilac)
  for (let i = 0; i < n; i++) {
    if (t[i] !== '→') continue;
    if (t[i + 1] === 'β') continue;
    let j = i - 1;
    while (j >= 0 && /[\s()]/.test(t[j])) j--;
    c[i] = j >= 0 && c[j] === M.kd ? M.kd : M.ty;
  }
  // reduction and conversion signs
  for (let i = 0; i < n - 1; i++) if (/[→↠=]/.test(t[i]) && t[i + 1] === 'β' && (t[i + 2] === undefined || t[i + 2] === ' ')) { c[i] = M.tl; c[i + 1] = M.tl; }
  // binders: λv : A.  (type-level teal, term-level blue)
  const re = /λ([^\s:]+) : ([^.]+)\./g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    const tl = GREEK.test(m[1]);
    const col = tl ? M.tl : M.lam;
    const a = m.index;
    c[a] = col;
    for (let j = 0; j < m[1].length; j++) c[a + 1 + j] = col;
    c[a + 1 + m[1].length + 1] = col; // ':'
    c[a + m[0].length - 1] = col; // '.'
  }
  // primes and subscripts follow what they mark
  for (let i = 1; i < n; i++) if (/[′₁₂]/.test(t[i])) c[i] = c[i - 1];
  return c;
};

/** A glyph in one mono cell; ∗ and □ come from the prose font, scaled to sit on the axis. */
const cell = (ch: string, col: string, k: number, hid?: boolean, extra?: React.CSSProperties) => {
  const st: React.CSSProperties = {display: 'inline-flex', justifyContent: 'center', width: `${CW}em`, color: hid ? 'transparent' : col, ...extra};
  if (ch === '∗') return <span key={k} style={st}><span style={{display: 'inline-block', fontFamily: FONT, transform: `scale(${STAR[0]}) translateY(${STAR[1]}em)`}}>∗</span></span>;
  if (ch === '□') return <span key={k} style={st}><span style={{display: 'inline-block', fontFamily: FONT, transform: `scale(${BOX[0]}) translateY(${BOX[1]}em)`}}>□</span></span>;
  return <span key={k} style={st}><span style={{display: 'inline-block'}}>{ch === ' ' ? '\u00a0' : ch}</span></span>;
};
export const STAR = [1.7, -0.13], BOX = [1.35, -0.02];

export type ExProps = {
  t: string; s?: number; x?: number; y?: number; c?: string; o?: number; w?: number; hide?: number[]; cols?: Record<number, string>;
  glow?: Record<number, number>; style?: React.CSSProperties; base?: string;
};
/** A formula on the mono grid (each character one 0.6 em cell), coloured by meaning. x/y place it absolutely. */
export const Ex: React.FC<ExProps> = ({t, s = 32, x, y, c, o = 1, w = 600, hide = [], cols = {}, glow = {}, style, base}) => {
  if (o <= 0) return null;
  const pc = c ? Array(t.length).fill(c) : paint(t, base);
  const abs = x !== undefined;
  return (
    <div style={{position: abs ? 'absolute' : 'relative', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: w, lineHeight: 1.25, whiteSpace: 'pre', opacity: o, ...style}}>
      {Array.from(t).map((ch, i) => cell(ch, cols[i] || pc[i], i, hide.includes(i), glow[i] ? {textShadow: `0 0 ${12 * glow[i]}px ${cols[i] || pc[i]}`} : undefined))}
    </div>
  );
};
/** Width in px of a formula of n characters at size s. */
export const exW = (t: string | number, s: number) => (typeof t === 'number' ? t : Array.from(t).length) * s * CW;

/** A rounded badge holding a formula (a type badge is lilac). */
export const Badge: React.FC<{t: string; s?: number; c?: string; x?: number; y?: number; o?: number; dash?: boolean; fill?: number; ink?: string; style?: React.CSSProperties}> =
  ({t, s = 30, c = M.ty, x, y, o = 1, dash, fill = 0.14, ink, style}) => o > 0 ? (
    <div style={{position: x !== undefined ? 'absolute' : 'relative', left: x, top: y, display: 'inline-block', opacity: o, padding: `${s * 0.22}px ${s * 0.5}px`, borderRadius: s * 0.5,
      border: `2.5px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.85)}`, background: rgba(c, fill), ...style}}>
      <Ex t={t} s={s} c={ink} />
    </div>
  ) : null;

/** A caption: prose, optionally italic, fading in on a key. */
export const Cap: React.FC<{x: number; y: number; at?: K; out?: K; d?: number; s?: number; c?: string; w?: number; wt?: number; it?: boolean; center?: boolean; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, out, d = 0, s = 28, c = C.dim, w, wt = 600, it = true, center, o = 1, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const op = S.lin(at, 12, d) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
    if (op <= 0) return null;
    return (
      <div style={{position: 'absolute', left: center && w ? x - w / 2 : x, top: y, width: w, opacity: op, transform: `translateY(${(1 - S.ease(at, 14, d)) * 10}px)`,
        fontFamily: FONT, fontSize: s, fontWeight: wt, color: c, fontStyle: it ? 'italic' : 'normal', textAlign: center ? 'center' : undefined, lineHeight: 1.25, ...style}}>{children}</div>
    );
  };

// ---------------------------------------------------------------- the Type Machine
export const machGeo = (x: number, y: number, w = 400, h = 150) => ({
  hx: x + 110, hy: y, hx2: x + 300, by: y + 66, h, cx: x + w + 74, cy: y + 66 + h + 26, w,
});
/** A type constructor drawn as a lilac machine: hopper(s) on top (kind label in rose), chute at bottom right.
    mhop: the hopper is machine-shaped. red: the hopper glows red. ghost: outline only, with a '?'. */
export const Machine: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; ls?: number; hop?: string; hop2?: string; out?: string; mhop?: boolean;
  red?: number; ghost?: boolean; o?: number; glow?: number; kls?: number; style?: React.CSSProperties}> =
  ({x, y, w = 400, h = 150, label, ls = 30, hop, hop2, out, mhop, red = 0, ghost, o = 1, glow = 0, kls = 44, style}) => {
    if (o <= 0) return null;
    const g = machGeo(x, y, w, h);
    const body = ghost ? 'none' : rgba(M.ty, 0.16);
    const stroke = M.ty;
    const hopper = (hx: number, lab?: string) => (
      <g>
        {mhop ? (
          <g>
            <rect x={hx - 62} y={g.hy + 4} width={124} height={50} rx={10} fill={rgba(M.ty, 0.08)} stroke={red > 0 ? interpolateColor(stroke, M.bad, red) : stroke} strokeWidth={4} strokeDasharray="10 6" />
            <path d={`M${hx - 40},${g.hy + 4} L${hx - 30},${g.hy - 18} L${hx + 30},${g.hy - 18} L${hx + 40},${g.hy + 4}`} fill="none" stroke={stroke} strokeWidth={4} strokeDasharray="8 6" />
          </g>
        ) : (
          <path d={`M${hx - 66},${g.hy} L${hx + 66},${g.hy} L${hx + 30},${g.by} L${hx - 30},${g.by} Z`} fill={red > 0 ? rgba(M.bad, 0.35 * red) : rgba(M.ty, ghost ? 0 : 0.1)}
            stroke={red > 0 ? interpolateColor(stroke, M.bad, red) : stroke} strokeWidth={4} strokeLinejoin="round" />
        )}
        {red > 0 ? <ellipse cx={hx} cy={g.hy + 30} rx={90} ry={46} fill={rgba(M.bad, 0.16 * red)} /> : null}
      </g>
    );
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o, ...style}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {glow > 0 ? <rect x={x - 14} y={g.by - 14} width={w + 28} height={h + 28} rx={34} fill={rgba(M.ty, 0.18 * glow)} /> : null}
          {hopper(g.hx, hop)}
          {hop2 !== undefined ? hopper(g.hx2, hop2) : null}
          <rect x={x} y={g.by} width={w} height={h} rx={24} fill={body} stroke={stroke} strokeWidth={4} strokeDasharray={ghost ? '12 8' : undefined} />
          {/* chute */}
          <path d={`M${x + w - 4},${g.by + h - 64} L${g.cx},${g.cy - 34} L${g.cx},${g.cy} L${x + w - 4},${g.by + h - 18} Z`} fill={rgba(M.ty, ghost ? 0 : 0.1)} stroke={stroke} strokeWidth={4} strokeLinejoin="round" strokeDasharray={ghost ? '10 7' : undefined} />
          {/* gears, so it reads as a machine */}
          {[0, 1, 2].map(i => <circle key={i} cx={x + 30 + i * 22} cy={g.by + h - 24} r={6} fill={rgba(M.ty, ghost ? 0.2 : 0.55)} />)}
          {ghost ? <text x={x + w / 2} y={g.by + h / 2 + 26} textAnchor="middle" fill={M.ty} fontFamily={FONT} fontWeight={800} fontSize={78}>?</text> : null}
        </svg>
        {hop ? <Ex t={hop} s={kls} x={hop2 !== undefined ? g.hx - 80 - exW(hop, kls) : g.hx + (mhop ? 72 : 76)} y={g.hy - kls * 0.9} /> : null}
        {hop2 ? <Ex t={hop2} s={kls} x={g.hx2 + 76} y={g.hy - kls * 0.9} /> : null}
        {out ? <Ex t={out} s={kls} x={g.cx + 12} y={g.cy - 30 - kls * 1.2} /> : null}
        {label && !ghost ? (
          <div style={{position: 'absolute', left: x, top: g.by + h / 2 - ls * 0.65, width: w, display: 'flex', justifyContent: 'center'}}>
            <Ex t={label} s={ls} />
          </div>
        ) : null}
      </div>
    );
  };
/** Blend two hex colours. */
export const interpolateColor = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (p: number, s: number) => (p >> s) & 255;
  const mix = (s: number) => Math.round(lerp(ch(pa, s), ch(pb, s), clamp01(t)));
  return `#${((mix(16) << 16) | (mix(8) << 8) | mix(0)).toString(16).padStart(6, '0')}`;
};

/** A card that drops along a path: from (x0,y0) to (x1,y1) as p runs 0..1, shrinking into a hopper if sink. */
export const Drop: React.FC<{t: string; x0: number; y0: number; x1: number; y1: number; p: number; s?: number; c?: string; sink?: boolean; o?: number}> = ({t, x0, y0, x1, y1, p, s = 34, c = M.ty, sink, o = 1}) => {
  if (o <= 0) return null;
  const q = clamp01(p);
  const x = lerp(x0, x1, q), y = lerp(y0, y1, q * q);
  const sc = sink ? lerp(1, 0.4, clamp01((q - 0.7) / 0.3)) : 1;
  const op = sink ? 1 - clamp01((q - 0.85) / 0.15) : 1;
  const wd = exW(t, s) + s;
  return (
    <div style={{position: 'absolute', left: x - wd / 2, top: y - s * 0.8, opacity: op * o, transform: `scale(${sc})`}}>
      <Badge t={t} s={s} c={c} fill={0.22} />
    </div>
  );
};

// ---------------------------------------------------------------- the Level Tower
export const FLOOR_COL = [M.tm, M.ty, M.kd, M.kd];
export const FLOOR_NAME = ['terms', 'types and type constructors', 'kinds', '□ alone'];
/** y of floor k's centre (1-based) for a tower whose ground is at y. */
export const floorC = (y: number, fh: number, k: number) => y - (k - 0.5) * fh;
/** Four floors from the ground up (y is the ground line). p: build progress per floor. roof: 0..1. */
export const Tower: React.FC<{x: number; y: number; w: number; fh: number; p?: number[]; roof?: number; names?: boolean; s?: number; o?: number; hl?: number; ghost5?: number; nums?: boolean; nameW?: number}> =
  ({x, y, w, fh, p = [1, 1, 1, 1], roof = 0, names = true, s = 26, o = 1, hl = 0, ghost5 = 0, nums = true}) => {
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <line x1={x - 30} y1={y} x2={x + w + 30} y2={y} stroke={C.stem} strokeWidth={4} strokeLinecap="round" />
          {[0, 1, 2, 3].map(i => {
            const q = clamp01(p[i] ?? 0);
            if (q <= 0) return null;
            const top = y - (i + 1) * fh, col = FLOOR_COL[i];
            const hh = fh * q;
            return (
              <g key={i}>
                <rect x={x} y={y - i * fh - hh} width={w} height={hh} rx={8} fill={rgba(col, hl === i + 1 ? 0.2 : 0.08)} stroke={rgba(col, 0.75)} strokeWidth={3} />
                {nums && q > 0.6 ? <text x={x + 18} y={top + fh / 2 + s * 0.36} fill={col} fontFamily={MONO} fontWeight={700} fontSize={s} opacity={(q - 0.6) / 0.4}>{i + 1}</text> : null}
              </g>
            );
          })}
          {ghost5 > 0 ? <rect x={x} y={y - 5 * fh} width={w} height={fh} rx={8} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="6 9" opacity={ghost5} /> : null}
          {roof > 0 ? (
            <path d={`M${x - 26},${y - 4 * fh} L${x + w / 2},${y - 4 * fh - 70 * roof} L${x + w + 26},${y - 4 * fh}`} fill={rgba(M.kd, 0.12 * roof)} stroke={M.kd} strokeWidth={5} strokeLinejoin="round" opacity={roof} />
          ) : null}
        </svg>
        {names ? [0, 1, 2, 3].map(i => (p[i] ?? 0) > 0.6 ? (
          <div key={i} style={{position: 'absolute', left: x + w + 24, top: y - (i + 0.5) * fh - s * 0.65, opacity: ((p[i] ?? 0) - 0.6) / 0.4, ...txt(s, 600, FLOOR_COL[i]), whiteSpace: 'nowrap'}}>{FLOOR_NAME[i]}</div>
        ) : null) : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the Sort Dial
/** A small rose dial: v = 0 points at ∗, v = 1 at □. */
export const Dial: React.FC<{x: number; y: number; r?: number; v?: number; o?: number; face?: number}> = ({x, y, r = 34, v = 0, o = 1, face = 1}) => {
  if (o <= 0) return null;
  const ang = lerp(-50, 50, v);
  const rad = (a: number) => (a - 90) * Math.PI / 180;
  const sym = v < 0.5 ? '∗' : '□';
  return (
    <div style={{position: 'absolute', left: x - r - 34, top: y - r - 40, width: 2 * r + 68, height: 2 * r + 60, opacity: o, transform: `scaleX(${face})`}}>
      <svg width={2 * r + 68} height={2 * r + 60} style={{overflow: 'visible'}}>
        <g transform={`translate(${r + 34},${r + 40})`}>
          <circle r={r} fill={rgba(M.kd, 0.14)} stroke={M.kd} strokeWidth={3.5} />
          <line x1={0} y1={0} x2={Math.cos(rad(ang)) * (r - 6)} y2={Math.sin(rad(ang)) * (r - 6)} stroke={M.kd} strokeWidth={5} strokeLinecap="round" />
          <circle r={5} fill={M.kd} />
          <text x={Math.cos(rad(-50)) * (r + 20)} y={Math.sin(rad(-50)) * (r + 20) + 9} textAnchor="middle" fill={M.kd} fontFamily={FONT} fontWeight={700} fontSize={v < 0.5 ? 34 : 24} opacity={v < 0.5 ? 1 : 0.55}>∗</text>
          <text x={Math.cos(rad(50)) * (r + 20)} y={Math.sin(rad(50)) * (r + 20) + 9} textAnchor="middle" fill={M.kd} fontFamily={FONT} fontWeight={700} fontSize={v >= 0.5 ? 30 : 22} opacity={v >= 0.5 ? 1 : 0.55}>□</text>
        </g>
      </svg>
      <span style={{display: 'none'}}>{sym}</span>
    </div>
  );
};

// ---------------------------------------------------------------- rule cards
export type RuleProps = {
  x: number; y: number; w: number; name: string; c: string; prem?: string[]; concl: string; side?: string; s?: number; o?: number;
  dial?: number | null; dialO?: number; hideC?: number[]; lit?: number[]; litC?: string; pOp?: number[]; cOp?: number; hlConcl?: number; glow?: number; h?: number; style?: React.CSSProperties;
};
/** A rule card: name chip, premisses over a line over the conclusion, side condition, optional Sort Dial. */
export const Rule: React.FC<RuleProps> = ({x, y, w, name, c, prem = [], concl, side, s = 28, o = 1, dial = null, dialO = 1, hideC = [], lit = [], litC, pOp = [], cOp = 1, hlConcl = 0, glow = 0, h, style}) => {
  if (o <= 0) return null;
  const lc = litC || c;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', padding: '16px 22px 20px', borderRadius: 20,
      background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.55)}`, borderTop: `6px solid ${c}`,
      boxShadow: glow > 0 ? `0 0 ${40 * glow}px ${rgba(c, 0.45 * glow)}, 0 18px 44px rgba(0,0,0,0.45)` : '0 18px 44px rgba(0,0,0,0.45)', ...style}}>
      <div style={{...txt(26, 800, c), fontFamily: MONO}}>({name})</div>
      <div style={{display: 'flex', justifyContent: 'center', gap: s * 1.6, marginTop: 8}}>
        {prem.map((p, i) => (
          <div key={i} style={{opacity: pOp[i] ?? 1, padding: '2px 8px', borderRadius: 10, background: lit.includes(i) ? rgba(lc, 0.2) : undefined, boxShadow: lit.includes(i) ? `0 0 0 2px ${rgba(lc, 0.8)}` : undefined}}>
            <Ex t={p} s={s} />
          </div>
        ))}
      </div>
      {prem.length ? <div style={{height: 3, background: rgba(C.text, 0.7), margin: '8px 0 8px', borderRadius: 2, position: 'relative'}}>
        {side ? <div style={{position: 'absolute', right: 0, top: 8, opacity: 1}}><Ex t={side} s={s * 0.8} c={C.dim} /></div> : null}
      </div> : null}
      <div style={{display: 'flex', justifyContent: 'center', opacity: cOp}}>
        <div style={{padding: '2px 8px', borderRadius: 10, background: hlConcl ? rgba(lc, 0.2 * hlConcl) : undefined, boxShadow: hlConcl ? `0 0 0 2px ${rgba(lc, 0.8 * hlConcl)}` : undefined}}>
          <Ex t={concl} s={s} hide={hideC} />
        </div>
      </div>
      {dial !== null ? <Dial x={w - 56} y={50} r={28} v={dial} o={dialO} /> : null}
    </div>
  );
};

// ---------------------------------------------------------------- context shelf
export type ShelfItem = {t: string; o?: number; dx?: number; dy?: number; c?: string; tick?: number; dash?: boolean};
/** The context shelf: a slate strip of declaration tags. */
export const Shelf: React.FC<{x: number; y: number; w?: number; items: ShelfItem[]; s?: number; o?: number; label?: string}> = ({x, y, w, items, s = 28, o = 1, label = 'context'}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
      <div style={{...txt(20, 800, M.ctx), letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 6}}>{label}</div>
      <div style={{display: 'flex', gap: 14, alignItems: 'center', padding: '10px 16px', minHeight: s * 1.9, boxSizing: 'border-box', borderRadius: 14, background: rgba(M.ctx, 0.1), borderBottom: `5px solid ${rgba(M.ctx, 0.8)}`}}>
        {items.map((it, i) => (it.o ?? 1) > 0 ? (
          <div key={i} style={{position: 'relative', opacity: it.o ?? 1, transform: `translate(${it.dx || 0}px, ${it.dy || 0}px)`, padding: `${s * 0.12}px ${s * 0.4}px`, borderRadius: 10,
            border: `2px ${it.dash ? 'dashed' : 'solid'} ${rgba(it.c || M.ctx, 0.8)}`, background: rgba(C.panel2, 0.9)}}>
            <Ex t={it.t} s={s} />
            {it.tick ? <div style={{position: 'absolute', right: -14, top: -16, opacity: it.tick, ...txt(26, 800, M.ok)}}>✓</div> : null}
          </div>
        ) : null)}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- flag derivations
export type FRow = {f?: boolean; t: string; n?: string; r?: string; rc?: string; d?: number; o?: number; c?: string; dot?: number; glow?: number; tone?: number};
export const RULE_COL: Record<string, string> = {sort: M.kd, var: M.tm, weak: M.ctx, form: M.ty, appl: M.app, abst: M.lam, conv: M.tl};
/** A flag derivation: flags (declarations) with poles running down beside the lines in their scope. */
export const Flags: React.FC<{x: number; y: number; rows: FRow[]; s?: number; lh?: number; ind?: number; numW?: number; rx?: number; o?: number; poleO?: number}> =
  ({x, y, rows, s = 26, lh, ind = 34, numW = 70, rx, o = 1, poleO = 1}) => {
    if (o <= 0) return null;
    const L = lh || s * 1.75;
    const vis = (r: FRow) => (r.o ?? 1) > 0;
    // pole of a flag at depth d runs to the last following row with depth > d
    const poles = rows.map((r, i) => {
      if (!r.f) return null;
      const d = r.d || 0;
      let last = i;
      for (let j = i + 1; j < rows.length; j++) { if ((rows[j].d || 0) > d) last = j; else break; }
      return {i, last, d};
    }).filter(Boolean) as {i: number; last: number; d: number}[];
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {poles.map(p => {
            const r = rows[p.i];
            if (!vis(r)) return null;
            let last = p.i;
            for (let j = p.i + 1; j <= p.last; j++) if (vis(rows[j])) last = j;
            const px = x + numW + p.d * ind + 4;
            return <line key={p.i} x1={px} y1={y + p.i * L + 4} x2={px} y2={y + last * L + L - 6} stroke={M.ctx} strokeWidth={3.5} opacity={(r.o ?? 1) * poleO} />;
          })}
        </svg>
        {rows.map((r, i) => {
          if (!vis(r)) return null;
          const d = r.d || 0, top = y + i * L;
          const tone = r.tone ?? 1;
          return (
            <div key={i} style={{position: 'absolute', left: 0, top, opacity: r.o ?? 1}}>
              {r.n ? <div style={{position: 'absolute', left: x, top: s * 0.08, ...txt(s * 0.82, 700, r.c || C.dim), fontFamily: MONO, opacity: tone}}>({r.n})</div> : null}
              {r.f ? (
                <div style={{position: 'absolute', left: x + numW + d * ind, top: 0, padding: `1px ${s * 0.4}px`, borderRadius: '4px 10px 10px 4px', background: rgba(M.ctx, 0.16), border: `2px solid ${rgba(M.ctx, 0.75)}`, whiteSpace: 'nowrap'}}>
                  <Ex t={r.t} s={s * 0.92} c={r.c} />
                </div>
              ) : (
                <div style={{position: 'absolute', left: x + numW + d * ind + (d > 0 ? 14 : 0), top: s * 0.12, opacity: tone, textShadow: r.glow ? `0 0 ${18 * r.glow}px ${rgba(C.text, 0.6)}` : undefined}}>
                  <Ex t={r.t} s={s} c={r.c} />
                </div>
              )}
              {r.r && rx !== undefined ? <div style={{position: 'absolute', left: rx, top: s * 0.12, opacity: tone, ...txt(s * 0.82, 700, r.rc || RULE_COL[r.r.split(' ')[0]] || C.dim), fontFamily: MONO, whiteSpace: 'nowrap'}}>({r.r.split(' ')[0]}){r.r.includes(' ') ? <span style={{color: C.dim}}>{' ' + r.r.split(' ').slice(1).join(' ')}</span> : null}</div> : null}
              {r.dot ? <div style={{position: 'absolute', left: x + numW - 30, top: s * 0.5, width: 12, height: 12, borderRadius: 6, background: M.ctx, opacity: r.dot}} /> : null}
            </div>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- derivation trees
export type TNode = {t: string; r?: string; k?: TNode[]; c?: string; o?: number; id?: string; hl?: number};
const tw = (n: TNode, s: number): number => {
  const own = exW(n.t, s) + 16;
  if (!n.k || !n.k.length) return own;
  const kids = n.k.reduce((a, k) => a + tw(k, s), 0) + (n.k.length - 1) * s * 3;
  return Math.max(own, kids);
};
export const treeH = (n: TNode): number => 1 + (n.k && n.k.length ? Math.max(...n.k.map(treeH)) : 0);
/** A derivation tree drawn upward from its conclusion: (cx, y) is the conclusion's centre-top. */
export const Tree: React.FC<{cx: number; y: number; node: TNode; s?: number; lh?: number; o?: number; rs?: number}> = ({cx, y, node, s = 24, lh, o = 1, rs}) => {
  if (o <= 0) return null;
  const L = lh || s * 2.2;
  const out: React.ReactNode[] = [];
  let key = 0;
  const draw = (n: TNode, cxx: number, yy: number) => {
    const no = n.o ?? 1;
    if (no <= 0) return;
    const ow = exW(n.t, s);
    out.push(
      <div key={key++} style={{position: 'absolute', left: cxx - ow / 2 - 6, top: yy, opacity: no, padding: '0 6px', borderRadius: 8, background: n.hl ? rgba(C.gold, 0.25 * n.hl) : undefined}}>
        <Ex t={n.t} s={s} c={n.c} />
      </div>,
    );
    const kids = n.k || [];
    const W = tw(n, s);
    if (!kids.length && !n.r) return;
    const barW = Math.max(ow + 10, kids.length ? kids.reduce((a, k) => a + tw(k, s), 0) + (kids.length - 1) * s * 3 : ow + 10);
    out.push(<div key={key++} style={{position: 'absolute', left: cxx - barW / 2, top: yy - 6, width: barW, height: 2.5, background: rgba(C.text, 0.75), opacity: no}} />);
    if (n.r) out.push(<div key={key++} style={{position: 'absolute', left: cxx + barW / 2 + 8, top: yy - 6 - (rs || s * 0.7) * 0.7, opacity: no, ...txt(rs || s * 0.7, 700, RULE_COL[n.r] || C.dim), fontFamily: MONO, whiteSpace: 'nowrap'}}>({n.r})</div>);
    let left = cxx - (kids.reduce((a, k) => a + tw(k, s), 0) + (kids.length - 1) * s * 3) / 2;
    void W;
    kids.forEach(k => {
      const kw = tw(k, s);
      draw(k, left + kw / 2, yy - L);
      left += kw + s * 3;
    });
  };
  draw(node, cx, y);
  return <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>{out}</div>;
};
export const treeW = tw;

// ---------------------------------------------------------------- garden
/** A sprout in SVG: stem from the ground at (x, y), height h scaled by growth g, with leaves. */
export const Sprout: React.FC<{x: number; y: number; h?: number; g?: number; c?: string; leaves?: number; o?: number; lean?: number; flower?: boolean}> = ({x, y, h = 60, g = 1, c = C.green, leaves = 2, o = 1, lean = 0, flower}) => {
  if (g <= 0 || o <= 0) return null;
  const hh = h * clamp01(g);
  const tx = x + lean * hh * 0.3;
  return (
    <g opacity={o}>
      <path d={`M${x},${y} Q${x + lean * hh * 0.1},${y - hh * 0.6} ${tx},${y - hh}`} fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" />
      {Array.from({length: leaves}).map((_, i) => {
        const t = 0.45 + 0.4 * (i / Math.max(1, leaves - 1));
        const ly = y - hh * t, lx = x + lean * hh * 0.3 * t;
        const sgn = i % 2 ? 1 : -1;
        const L = 16 * clamp01(g * 1.3);
        return <path key={i} d={`M${lx},${ly} q${sgn * L * 0.6},${-L * 0.9} ${sgn * L * 1.3},${-L * 0.3} q${-sgn * L * 0.6},${L * 0.5} ${-sgn * L * 1.3},${L * 0.3} Z`} fill={rgba(c, 0.8)} />;
      })}
      {flower ? <circle cx={tx} cy={y - hh - 6} r={9 * clamp01(g)} fill={c} /> : null}
    </g>
  );
};
/** A bed of soil (DOM), with an optional label at its top-left. */
export const Bed: React.FC<{x: number; y: number; w: number; h: number; label?: string; ls?: number; o?: number; lc?: string; dash?: boolean; children?: React.ReactNode}> = ({x, y, w, h, label, ls = 26, o = 1, lc = M.ctx, dash, children}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 16, background: C.soil, border: `2px ${dash ? 'dashed' : 'solid'} ${rgba(C.stem, 0.6)}`, boxSizing: 'border-box'}}>
    {label ? <div style={{position: 'absolute', left: 14, top: -ls * 1.45, whiteSpace: 'nowrap'}}><Ex t={label} s={ls} c={lc === M.ctx ? undefined : lc} /></div> : null}
    {children}
  </div>
) : null;

/** The Dependency Grid as a bed plan: rows terms/types, columns on terms/on types.
    g: growth of each plot (tt, tT, Tt, TT); cap: show the faint 'a separate extension' and '?'; seed: 0..1 the seed in types-on-terms. */
export const BedPlan: React.FC<{x: number; y: number; w: number; h: number; g?: {tt?: number; tT?: number; Tt?: number; TT?: number}; lit?: {tt?: number; tT?: number; TT?: number};
  cap?: number; q?: number; seed?: number; seedGlow?: number; o?: number; s?: number; labels?: boolean; children?: React.ReactNode}> =
  ({x, y, w, h, g = {}, lit = {}, cap = 1, q = 1, seed = 0, seedGlow = 0, o = 1, s = 26, labels = true, children}) => {
    if (o <= 0) return null;
    const LW = labels ? s * 4.6 : 0, LH = labels ? s * 1.9 : 0;
    const pw = (w - LW - 16) / 2, ph = (h - LH - 16) / 2;
    const px = (col: number) => x + LW + col * (pw + 16), py = (row: number) => y + LH + row * (ph + 16);
    const plot = (row: number, col: number, c: string, gr: number, key: string, l = 0) => {
      const X = px(col), Y = py(row);
      const n = 7;
      return (
        <g key={key}>
          <rect x={X} y={Y} width={pw} height={ph} rx={14} fill={C.soil} stroke={l > 0 ? c : rgba(C.stem, 0.55)} strokeWidth={l > 0 ? 3 + 2 * l : 2} />
          {gr > 0 ? Array.from({length: n}).map((_, i) => (
            <Sprout key={i} x={X + pw * (0.1 + 0.8 * i / (n - 1))} y={Y + ph - 12} h={ph * (0.45 + 0.2 * ((i * 37) % 5) / 4)} g={clamp01(gr * 1.4 - i * 0.06)} c={c} leaves={2} lean={((i * 13) % 5 - 2) * 0.2} />
          )) : null}
        </g>
      );
    };
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {plot(0, 0, M.lam, g.tt ?? 0, 'tt', lit.tt)}
          {plot(0, 1, M.poly, g.tT ?? 0, 'tT', lit.tT)}
          {plot(1, 0, M.ty, g.Tt ?? 0, 'Tt')}
          {plot(1, 1, M.tl, g.TT ?? 0, 'TT', lit.TT)}
          {seed > 0 ? (
            <g opacity={clamp01(seed * 2)}>
              {seedGlow > 0 ? <circle cx={px(0) + pw / 2} cy={py(1) + ph * 0.62} r={30} fill={rgba(C.gold, 0.25 * seedGlow)} /> : null}
              <ellipse cx={px(0) + pw / 2} cy={lerp(py(1) + ph * 0.2, py(1) + ph * 0.62, clamp01(seed))} rx={10} ry={14} fill="#b08a5a" stroke="#e0c08f" strokeWidth={2} />
            </g>
          ) : null}
        </svg>
        {labels ? (
          <>
            <div style={{position: 'absolute', left: px(0), top: y, width: pw, textAlign: 'center', ...txt(s, 700, C.dim)}}>on terms</div>
            <div style={{position: 'absolute', left: px(1), top: y, width: pw, textAlign: 'center', ...txt(s, 700, C.dim)}}>on types</div>
            <div style={{position: 'absolute', left: x, top: py(0) + ph / 2 - s * 0.65, width: LW - 12, textAlign: 'right', ...txt(s, 700, C.dim)}}>terms</div>
            <div style={{position: 'absolute', left: x, top: py(1) + ph / 2 - s * 0.65, width: LW - 12, textAlign: 'right', ...txt(s, 700, C.dim)}}>types</div>
          </>
        ) : null}
        {cap > 0 && (g.tT ?? 0) < 0.3 ? <div style={{position: 'absolute', left: px(1), top: py(0) + ph / 2 - s * 0.6, width: pw, textAlign: 'center', opacity: 0.6 * cap * (1 - clamp01((g.tT ?? 0) / 0.3)), ...txt(s * 0.85, 600, C.dim), fontStyle: 'italic'}}>a separate extension</div> : null}
        {q > 0 && seed <= 0 ? <div style={{position: 'absolute', left: px(0), top: py(1) + ph / 2 - s * 0.9, width: pw, textAlign: 'center', opacity: 0.6 * q, ...txt(s * 1.4, 800, C.dim)}}>?</div> : null}
        {children}
      </div>
    );
  };
export const bedGeo = (x: number, y: number, w: number, h: number, s = 26, labels = true) => {
  const LW = labels ? s * 4.6 : 0, LH = labels ? s * 1.9 : 0;
  const pw = (w - LW - 16) / 2, ph = (h - LH - 16) / 2;
  return {pw, ph, px: (col: number) => x + LW + col * (pw + 16), py: (row: number) => y + LH + row * (ph + 16)};
};

/** Svg overlay layer: a full-frame SVG. */
export const Layer: React.FC<{children?: React.ReactNode; o?: number}> = ({children, o = 1}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>{children}</svg>
);

/** A pill-shaped label (rule pill, small tag). */
export const Pill: React.FC<{x?: number; y?: number; t: React.ReactNode; c?: string; s?: number; o?: number; mono?: boolean; solid?: boolean; dash?: boolean; style?: React.CSSProperties}> = ({x, y, t, c = C.dim, s = 24, o = 1, mono, solid, dash, style}) => o > 0 ? (
  <div style={{position: x !== undefined ? 'absolute' : 'relative', left: x, top: y, display: 'inline-block', opacity: o, padding: `${s * 0.22}px ${s * 0.6}px`, borderRadius: 999,
    border: `2px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.8)}`, background: solid ? c : rgba(c, 0.14), color: solid ? C.bg : c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, whiteSpace: 'nowrap', lineHeight: 1.2, ...style}}>{t}</div>
) : null;

/** A binding wire under a formula: from char a to chars bs (indices), drawn as arcs below the text. */
export const Wires: React.FC<{x: number; y: number; s: number; a: number; bs: number[]; c?: string; p?: number; o?: number; depth?: number}> = ({x, y, s, a, bs, c = M.tl, p = 1, o = 1, depth = 34}) => {
  if (p <= 0 || o <= 0) return null;
  const cx = (i: number) => x + (i + 0.5) * s * CW;
  const base = y + s * 1.25;
  return (
    <Layer o={o}>
      {bs.map((b, i) => {
        const x1 = cx(a), x2 = cx(b), d = depth + i * 6;
        const len = Math.abs(x2 - x1) + 2 * d;
        return <path key={i} d={`M${x1},${base} C${x1},${base + d} ${x2},${base + d} ${x2},${base}`} fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} />;
      })}
    </Layer>
  );
};
/** Centre x of character i of a formula placed at x with size s. */
export const chX = (x: number, s: number, i: number) => x + (i + 0.5) * s * CW;

/** A small machine icon (DOM): a lilac box with a hopper, for machines carried as values. */
export const MiniMach: React.FC<{x: number; y: number; s?: number; o?: number; c?: string; label?: string}> = ({x, y, s = 1, o = 1, c = M.ty, label}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: 70 * s, height: 62 * s, opacity: o}}>
    <svg width={70 * s} height={62 * s} viewBox="0 0 70 62" style={{overflow: 'visible'}}>
      <path d="M18,2 L44,2 L38,18 L24,18 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
      <rect x={4} y={18} width={56} height={34} rx={8} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
      <path d="M58,40 L70,52 L70,60 L58,50 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={2.5} />
    </svg>
    {label ? <div style={{position: 'absolute', left: -60, right: -60, top: 64 * s, textAlign: 'center'}}><Ex t={label} s={20 * Math.max(1, s * 0.9)} /></div> : null}
  </div>
) : null;

// ---------------------------------------------------------------- kinds as sprigs
export type KT = 's' | [KT, KT];
export const kLeaves = (k: KT): number => (k === 's' ? 1 : kLeaves(k[0]) + kLeaves(k[1]));
export const kDepth = (k: KT): number => (k === 's' ? 0 : 1 + Math.max(kDepth(k[0]), kDepth(k[1])));
/** A kind drawn as a sprig: a bud stops as ∗, or forks into two kinds either side of an →.
    (x, y) is where the stem leaves the ground. g: growth 0..1 by depth. mach: hang a machine on forked left branches.
    box: draw a bracket round the right branch of the root. */
export const Sprig: React.FC<{x: number; y: number; k: KT; g?: number; sp?: number; dh?: number; mach?: number; box?: number; o?: number; c?: string}> =
  ({x, y, k, g = 1, sp = 46, dh = 58, mach = 0, box = 0, o = 1, c = M.kd}) => {
    if (o <= 0 || g <= 0) return null;
    const n = kLeaves(k), D = kDepth(k);
    const els: React.ReactNode[] = [];
    let slot = 0, key = 0;
    const rootY = y - 40;
    // returns [x, y] of node; depth d from root
    const lay = (t: KT, d: number, parent: [number, number] | null, isLeftFork: boolean): [number, number] => {
      let px: number;
      const py = rootY - d * dh;
      if (t === 's') { px = x - ((n - 1) * sp) / 2 + slot * sp; slot++; }
      else {
        const a = lay(t[0], d + 1, null, true), b = lay(t[1], d + 1, null, false);
        px = (a[0] + b[0]) / 2;
        const p = clamp01(g * (D + 1) - (d + 1));
        if (p > 0) {
          [a, b].forEach((q, i) => els.push(<line key={key++} x1={px} y1={py} x2={lerp(px, q[0], p)} y2={lerp(py, q[1], p)} stroke={C.stem} strokeWidth={3.5} strokeLinecap="round" />));
          els.push(<text key={key++} x={px + 14} y={py + 22} textAnchor="start" fill={c} fontFamily={FONT} fontWeight={700} fontSize={26} opacity={p}>→</text>);
        }
        if (isLeftFork && mach > 0) els.push(
          <g key={key++} opacity={mach} transform={`translate(${px - 52},${py - 12})`}>
            <line x1={20} y1={-6} x2={46} y2={10} stroke={C.stem} strokeWidth={1.5} />
            <path d="M8,-12 L28,-12 L24,-4 L12,-4 Z" fill={rgba(M.ty, 0.3)} stroke={M.ty} strokeWidth={2} />
            <rect x={2} y={-4} width={32} height={18} rx={4} fill={rgba(M.ty, 0.3)} stroke={M.ty} strokeWidth={2} />
          </g>,
        );
      }
      void parent;
      if (t === 's') {
        const p = clamp01(g * (D + 1) - d);
        if (p > 0) els.push(
          <g key={key++} opacity={p}>
            <ellipse cx={px} cy={py - 6} rx={19 * p} ry={22 * p} fill={rgba(c, 0.25)} stroke={c} strokeWidth={2.5} />
            <text x={px} y={py + 16} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={700} fontSize={52 * p}>∗</text>
          </g>,
        );
      }
      return [px, py];
    };
    const r = lay(k, 0, null, false);
    const stemP = clamp01(g * (D + 1));
    let br: React.ReactNode = null;
    if (box > 0 && k !== 's') {
      const nl = kLeaves(k[0]), nr = kLeaves(k[1]);
      const x0 = x - ((n - 1) * sp) / 2 + nl * sp - sp * 0.45, x1 = x0 + (nr - 1) * sp + sp * 0.9;
      br = <rect x={x0} y={rootY - (kDepth(k[1]) + 1) * dh - 30} width={x1 - x0} height={(kDepth(k[1]) + 1) * dh + 14} rx={16} fill="none" stroke={c} strokeWidth={3} strokeDasharray="8 6" opacity={box} />;
    }
    return (
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
        <line x1={x} y1={y} x2={r[0]} y2={lerp(y, r[1], stemP)} stroke={C.stem} strokeWidth={4} strokeLinecap="round" />
        {els}
        {br}
      </svg>
    );
  };

/** Geometry of a <Rule> card's text, for overlays: centre x of character ci of premiss i (or of the conclusion), and text tops. */
export const ruleGeo = (x: number, y: number, w: number, prem: string[], concl: string, s = 28) => {
  const inL = x + 24, inW = w - 48;
  const pw = prem.map(p => exW(p, s) + 16);
  const tot = pw.reduce((a, b) => a + b, 0) + Math.max(0, prem.length - 1) * s * 1.6;
  const starts: number[] = [];
  let cur = inL + (inW - tot) / 2;
  pw.forEach(wd => { starts.push(cur + 8); cur += wd + s * 1.6; });
  const pTop = y + 6 + 16 + 26 * 1.25 + 8 + 2;
  const cTop = pTop + s * 1.25 + 2 + 19 + 2;
  const cStart = inL + (inW - (exW(concl, s) + 16)) / 2 + 8;
  return {
    px: (i: number, ci: number) => starts[i] + (ci + 0.5) * s * CW, pTop,
    cx: (ci: number) => cStart + (ci + 0.5) * s * CW, cTop, pStart: (i: number) => starts[i], cStart,
  };
};
