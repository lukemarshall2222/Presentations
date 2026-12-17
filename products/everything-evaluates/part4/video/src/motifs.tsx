// Saying It Shorter: this video's own recurring elements and its print-shop world.
// The line of sorts (single metal letters in a composing stick) and its frisket (the mask with two green
// edges), the rewrite ladder, and the print-shop pieces later slides call back: the platen press, the
// compositor's case, the page-cord block. Plus small helpers for placing marks over code-card tokens.
// All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
import {paintLean} from './lean';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
/** 0 → 1 → 0 over p in 0..1. */
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
/** Painted Lean inside one's own device, in mono. */
export const L: React.FC<{t: string; s?: number; c?: string; style?: React.CSSProperties}> = ({t, s = 30, c = C.text, style}) => (
  <span style={{fontFamily: MONO, fontSize: s, color: c, whiteSpace: 'pre', ...style}}>{paintLean(t, t)}</span>
);

/** Ease helper that is 0 before the key. */
export const useE = () => {
  const S = useS();
  return (k: K, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
};

/** A caption, italic, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; dim?: K; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, dim, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out} dim={dim}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** A round ✓ or ✗ mark. */
export const Mark: React.FC<{ok?: boolean; s?: number; c?: string}> = ({ok = true, s = 56, c}) => {
  const col = c || (ok ? C.green : C.red);
  return <div style={{width: s, height: s, borderRadius: 99, border: `4px solid ${col}`, background: rgba(col, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s * 0.6, 800, col), flexShrink: 0}}>{ok ? '✓' : '✗'}</div>;
};

// ---------------------------------------------------------------- token geometry in a LeanCard
/** Where columns a..b (0-based, end exclusive) of line n (1-based) sit in a LeanCard at (x, y), text size s, no title. */
export const tok = (x: number, y: number, s: number, n: number, a: number, b: number) => {
  const lh = s * 1.45, cw = s * 0.6;
  return {x: x + 2 + s * 0.8 + a * cw, y: y + 2 + s * 0.5 + (n - 1) * lh, w: (b - a) * cw, h: lh};
};
/** A glow box over a LeanCard token, lit on a key (and out on another). */
export const Lit: React.FC<{x: number; y: number; s: number; n: number; a: number; b: number; at: K; out?: K; c?: string; pad?: number; fill?: number; dash?: boolean}> = ({x, y, s, n, a, b, at, out, c = C.gold, pad = 4, fill = 0.16, dash}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const o = S.lin(at, 8) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  if (o <= 0) return null;
  const r = tok(x, y, s, n, a, b);
  return <div style={{position: 'absolute', left: r.x - pad, top: r.y + 2, width: r.w + 2 * pad, height: r.h - 4, borderRadius: 8, border: `3px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.95)}`, background: rgba(c, fill), boxShadow: `0 0 18px ${rgba(c, 0.45)}`, opacity: o, pointerEvents: 'none'}} />;
};

// ---------------------------------------------------------------- mono glyph beds (code that rearranges itself)
export type G = {t: string; a: [number, number]; b?: [number, number]; p?: number; o?: number; dy?: number; dx?: number; c?: string; glow?: number; gc?: string; scale?: number};
/** Tokens set absolutely on a mono grid: each moves from cell a (line, col) to cell b as p goes 0..1. */
export const Glyphs: React.FC<{x: number; y: number; s: number; g: G[]; lh?: number}> = ({x, y, s, g, lh = s * 1.45}) => {
  const cw = s * 0.6;
  return (
    <>
      {g.map((q, i) => {
        const p = clamp01(q.p ?? 0);
        const b = q.b || q.a;
        const lx = lerp(q.a[1], b[1], p), ly = lerp(q.a[0], b[0], p);
        const o = q.o ?? 1;
        if (o <= 0.001) return null;
        const gl = q.glow ?? 0;
        const gc = q.gc || C.gold;
        return (
          <div key={i} style={{position: 'absolute', left: x + lx * cw + (q.dx ?? 0), top: y + ly * lh + (q.dy ?? 0), height: lh, display: 'flex', alignItems: 'center', opacity: o, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text, transform: q.scale ? `scale(${q.scale})` : undefined, transformOrigin: 'left center',
            borderRadius: 8, background: gl > 0 ? rgba(gc, 0.18 * gl) : undefined, boxShadow: gl > 0 ? `0 0 ${20 * gl}px ${rgba(gc, 0.5 * gl)}, inset 0 0 0 ${2.5 * gl}px ${rgba(gc, 0.9 * gl)}` : undefined}}>
            {q.t === '→' ? <span style={{display: 'inline-block', width: cw, textAlign: 'center', color: C.text}}>→</span>
              : <span style={{whiteSpace: 'pre'}}>{q.c ? <span style={{color: q.c}}>{q.t}</span> : paintLean(q.t, i)}</span>}
          </div>
        );
      })}
    </>
  );
};
/** The editor panel a Glyphs bed sits on (same look as LeanCard). */
export const Bed: React.FC<{x: number; y: number; w: number; h: number; o?: number; border?: string}> = ({x, y, w, h, o = 1, border = C.line}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 16, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', opacity: o}} />
);

// ---------------------------------------------------------------- the line of sorts (recurring 2)
export const SORT = {body: '#262b35', edge: '#9aa3b5', face: '#f3efe6', stick: '#5b6375'};
export type Slot = {x: number; w: number};
/** The x and width of each sort in a line, the α sort a little wider. */
export const sortLayout = (chars: string[], x: number, sw: number, gap = 6): Slot[] => {
  let cx = x;
  return chars.map(ch => {
    const w = ch === 'α' ? sw * 1.35 : ch.length > 1 ? sw * (0.62 * ch.length + 0.2) : sw;
    const r = {x: cx, w};
    cx += w + gap;
    return r;
  });
};
export const lineW = (sl: Slot[]) => (sl.length ? sl[sl.length - 1].x + sl[sl.length - 1].w - sl[0].x : 0);

/** One metal sort (local box at left/top), the character on its face. A space is a blank, lower body. */
export const Sort: React.FC<{x: number; y: number; w: number; h: number; ch: string; o?: number; face?: string; edge?: string; glow?: number; gc?: string; fill?: string; fs?: number; dash?: boolean; rot?: number; pitch?: number}> = ({x, y, w, h, ch, o = 1, face = SORT.face, edge = SORT.edge, glow = 0, gc = C.green, fill = SORT.body, fs, dash, rot = 0, pitch}) => {
  const blank = ch === ' ' || ch === '␣';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: rot ? `rotate(${rot}deg)` : undefined}}>
      <div style={{position: 'absolute', left: 0, top: blank ? h * 0.22 : 0, width: w, height: blank ? h * 0.78 : h, boxSizing: 'border-box', borderRadius: 7, background: glow > 0 ? mix(fill, rgba(gc, 0.45), glow) : fill, border: `2.5px ${dash ? 'dashed' : 'solid'} ${glow > 0 ? mix(edge, gc, glow) : edge}`, boxShadow: glow > 0 ? `0 0 ${22 * glow}px ${rgba(gc, 0.6 * glow)}` : '0 6px 14px rgba(0,0,0,0.35)'}}>
        {/* the nick, a groove across the body */}
        <div style={{position: 'absolute', left: 4, right: 4, bottom: h * 0.14, height: 3, borderRadius: 2, background: rgba(edge, 0.35)}} />
      </div>
      {pitch && ch.length > 1 ? ch.split('').map((c, i) => <div key={i} style={{position: 'absolute', left: i * pitch, top: 0, width: w - (ch.length - 1) * pitch, height: h * 0.86, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: fs ?? h * 0.52, color: c === '␣' ? rgba(face, 0.45) : face}}>{c}</div>)
        : blank ? null : <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h * 0.86, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: fs ?? Math.min(h * 0.52, (w / Math.max(1, ch.length)) * 1.25), color: face, whiteSpace: 'pre'}}>{ch}</div>}
    </div>
  );
};

/** A composing stick: the steel tray the line is set in (a floor and a knee at the left). */
export const Stick: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string}> = ({x, y, w, h, o = 1, c = SORT.stick}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 0, bottom: 0, width: w, height: 14, borderRadius: 5, background: `linear-gradient(180deg, ${rgba(c, 1)}, ${rgba('#2f3542', 1)})`, border: `1.5px solid ${rgba('#c8cfdc', 0.35)}`}} />
    <div style={{position: 'absolute', left: 0, bottom: 0, width: 14, height: h * 0.7, borderRadius: 5, background: c, border: `1.5px solid ${rgba('#c8cfdc', 0.35)}`}} />
  </div>
);

/** A line of sorts in a stick. op/dy/glow per sort (index → value). Returns the layout through `lay` for overlays. */
export const SortLine: React.FC<{x: number; y: number; chars: string[]; sw?: number; sh?: number; gap?: number; op?: (i: number) => number; dy?: (i: number) => number; dx?: (i: number) => number; glow?: (i: number) => number; gc?: string | ((i: number) => string); face?: (i: number) => string | undefined; stick?: number; o?: number}> =
  ({x, y, chars, sw = 56, sh = 78, gap = 6, op, dy, dx, glow, gc = C.green, face, stick = 1, o = 1}) => {
    const sl = sortLayout(chars, x + 20, sw, gap);
    const W = lineW(sl) + 40;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        {stick > 0 ? <Stick x={x} y={y - 4} w={W} h={sh + 22} o={stick} /> : null}
        {chars.map((ch, i) => (
          <Sort key={i} x={sl[i].x + (dx ? dx(i) : 0)} y={y + (dy ? dy(i) : 0)} w={sl[i].w} h={sh} ch={ch} o={op ? op(i) : 1} glow={glow ? glow(i) : 0} gc={typeof gc === 'function' ? gc(i) : gc} face={face ? face(i) : undefined} />
        ))}
      </div>
    );
  };

/** The frisket over a line: everything outside l..r (px) is masked dark, and the two green edges stand at l and r. */
export const Frisket: React.FC<{x0: number; x1: number; y: number; h: number; l: number; r: number; o?: number; showL?: number; showR?: number; mask?: number}> = ({x0, x1, y, h, l, r, o = 1, showL = 1, showR = 1, mask = 1}) => {
  const top = y - 18, hh = h + 36;
  const edge = (xx: number, s: number, side: -1 | 1) => s > 0 ? (
    <div style={{position: 'absolute', left: xx - 5, top: top - 6, width: 10, height: hh + 12, borderRadius: 5, background: C.green, boxShadow: `0 0 16px ${rgba(C.green, 0.6)}`, opacity: s}}>
      <div style={{position: 'absolute', [side < 0 ? 'right' : 'left']: 8, top: 0, width: 18, height: 8, borderRadius: 4, background: C.green}} />
      <div style={{position: 'absolute', [side < 0 ? 'right' : 'left']: 8, bottom: 0, width: 18, height: 8, borderRadius: 4, background: C.green}} />
    </div>
  ) : null;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o, pointerEvents: 'none'}}>
      {l > x0 ? <div style={{position: 'absolute', left: x0, top, width: l - x0, height: hh, background: rgba('#0b0c10', 0.72 * mask * showL), borderRadius: 6}} /> : null}
      {x1 > r ? <div style={{position: 'absolute', left: r, top, width: x1 - r, height: hh, background: rgba('#0b0c10', 0.72 * mask * showR), borderRadius: 6}} /> : null}
      {edge(l, showL, -1)}
      {edge(r, showR, 1)}
    </div>
  );
};

/** A gauge (HTML): a steel test piece with a jaw that a letter either passes or sticks in. */
export const Gauge: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; o?: number; c?: string; glow?: number}> = ({x, y, w = 190, h = 70, label = 'Char.isAlpha', o = 1, c = C.slate, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(180deg, #4a5263, #2f3542)', border: `2.5px solid ${glow > 0 ? mix(C.slate, C.green, glow) : C.slate}`, boxShadow: glow > 0 ? `0 0 ${18 * glow}px ${rgba(C.green, 0.5 * glow)}` : '0 6px 14px rgba(0,0,0,0.4)'}} />
    {/* the jaw, a notch at the left end */}
    <div style={{position: 'absolute', left: -2, top: h * 0.3, width: 18, height: h * 0.4, background: C.bg, borderRadius: '0 6px 6px 0', border: `2px solid ${C.slate}`, borderLeft: 'none'}} />
    {w > 150 ? <div style={{position: 'absolute', left: 20, right: 6, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(Math.min(26, h * 0.4), 700, C.blue, true)}}>{label}</div> : null}
  </div>
);

// ---------------------------------------------------------------- the rewrite ladder (recurring 3)
export type Rung = {t: React.ReactNode; at: K; c?: string};
/** Expressions stacked with ⇒ between them; each rung sets in on its key, the newest bright. */
export const Ladder: React.FC<{x: number; y: number; rungs: Rung[]; s?: number; gap?: number; w?: number}> = ({x, y, rungs, s = 36, gap = 1.75, w = 900}) => {
  const S = useS();
  let last = -1;
  rungs.forEach((r, i) => { if (S.on(r.at)) last = i; });
  return (
    <>
      {rungs.map((r, i) => (
        <In key={i} at={r.at} x={x} y={y + i * s * gap} w={w} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: s * 0.5, fontFamily: MONO, fontSize: s, color: r.c || C.text, whiteSpace: 'pre', opacity: i === last ? 1 : 0.62}}>
            <span style={{color: C.dim, width: s * 1.1, textAlign: 'center', fontFamily: FONT}}>{i ? '⇒' : ''}</span>
            <span>{r.t}</span>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- print-shop pieces (illustrations)
const WOOD = C.orange;

/** The platen press with one feed slot (local SVG group, origin at the press's top-left; about 420 × 330).
    close: 0 open … 1 platen shut. sheetIn / sheetOut: 0..1 progress of the sheets. plateOff: nameplate lifted away (0..1). */
export const Press: React.FC<{x: number; y: number; k?: number; name?: string; type?: string; slot?: number; close?: number; inV?: string; inP?: number; outV?: string; outP?: number; plateOff?: number; screws?: number; blank?: string; blankO?: number; o?: number; nameC?: string}> =
  ({x, y, k = 1, name = 'add1', type = 'Nat → Nat', slot = 0, close = 0, inV, inP = 0, outV, outP = 0, plateOff = 0, screws = 0, blank, blankO = 0, o = 1, nameC = C.blue}) => {
    const ang = -26 * (1 - close);
    const sheet = (sx: number, sy: number, v: string, op: number) => (
      <g opacity={op}>
        <rect x={sx - 34} y={sy - 44} width={68} height={88} rx={4} fill={rgba(C.text, 0.92)} stroke={rgba('#000', 0.3)} strokeWidth={2} />
        <text x={sx} y={sy + 16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={44} fill="#20232b">{v}</text>
      </g>
    );
    return (
      <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
        {/* frame */}
        <rect x={40} y={70} width={340} height={230} rx={22} fill={rgba(WOOD, 0.16)} stroke={rgba(WOOD, 0.8)} strokeWidth={4} />
        <rect x={20} y={292} width={380} height={26} rx={8} fill={rgba(WOOD, 0.3)} stroke={rgba(WOOD, 0.8)} strokeWidth={3} />
        {/* the bed (fixed, right) and the platen (hinged at its foot, swings shut) */}
        <rect x={238} y={110} width={28} height={160} rx={6} fill="#3a404d" stroke={C.slate} strokeWidth={3} />
        <g transform={`rotate(${ang} 200 270)`}>
          <rect x={186} y={110} width={26} height={160} rx={6} fill="#4a5263" stroke={C.slate} strokeWidth={3} />
        </g>
        {/* the feed slot (left) */}
        <rect x={56} y={172} width={110} height={36} rx={10} fill="#0b0c10" stroke={slot > 0 ? mix(C.slate, C.gold, slot) : C.slate} strokeWidth={3 + 2 * slot} />
        {slot > 0 ? <rect x={50} y={166} width={122} height={48} rx={14} fill="none" stroke={rgba(C.gold, 0.45 * slot)} strokeWidth={8} /> : null}
        <text x={111} y={240} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>feed</text>
        {/* delivery (right) */}
        <path d="M300,250 h70 l14,-12" fill="none" stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
        {/* nameplate on top, with four screws */}
        <g transform={`translate(0,${-120 * plateOff}) rotate(${-10 * plateOff} 210 40)`} opacity={1 - plateOff}>
          <rect x={90} y={14} width={240} height={56} rx={10} fill={rgba(nameC, 0.22)} stroke={nameC} strokeWidth={3} />
          <text x={210} y={53} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={nameC}>{name}</text>
        </g>
        {[[100, 24], [320, 24], [100, 60], [320, 60]].map(([sx, sy], i) => (
          <g key={i} transform={`translate(${sx},${sy - 40 * screws * (1 - plateOff * 0)}) rotate(${screws * 720})`} opacity={1 - clamp01(screws * 1.2)}>
            <circle r={6} fill="#c8cfdc" /><line x1={-5} y1={0} x2={5} y2={0} stroke="#3a404d" strokeWidth={2} />
          </g>
        ))}
        {blank ? (
          <g opacity={blankO}>
            <rect x={56} y={14} width={308} height={56} rx={10} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} />
            <text x={210} y={52} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.text}>{blank}</text>
          </g>
        ) : null}
        {/* type plate under the base */}
        <text x={210} y={360} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.teal}>{type}</text>
        {inV && inP > 0 ? sheet(lerp(-60, 210, clamp01(inP)), lerp(190, 190, inP), inV, clamp01(inP * 3) * (1 - clamp01((inP - 0.92) * 12))) : null}
        {outV && outP > 0 ? sheet(lerp(230, 440, clamp01(outP)), 200, outV, clamp01(outP * 4)) : null}
      </g>
    );
  };

/** A compositor's case (HTML): a wooden tray, a brass label holder carrying a card, compartments under it. */
export type Cell = {v?: React.ReactNode; tag?: string; o?: number; vo?: number; cord?: boolean; lift?: number};
export const Case: React.FC<{x: number; y: number; w: number; h?: number; card: string; cardC?: string; cells: Cell[]; o?: number; lift?: number; glow?: number; s?: number}> = ({x, y, w, h = 150, card, cardC = C.violet, cells, o = 1, lift = 0, glow = 0, s = 34}) => (
  <div style={{position: 'absolute', left: x, top: y - lift, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(WOOD, 0.14), border: `3px solid ${glow > 0 ? mix(rgba(WOOD, 0.85), cardC, glow) : rgba(WOOD, 0.85)}`, boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${rgba(cardC, 0.5 * glow)}` : '0 12px 30px rgba(0,0,0,0.4)'}} />
    {/* label holder */}
    <div style={{position: 'absolute', left: '50%', top: -24, transform: 'translateX(-50%)', padding: '4px 16px', borderRadius: 8, background: '#2a2530', border: `3px solid #c9a96a`, ...txt(Math.round(s * 0.8), 700, cardC, true)}}>{card}</div>
    <div style={{position: 'absolute', left: 14, right: 14, top: 30, bottom: 14, display: 'flex', gap: 12}}>
      {cells.map((c, i) => (
        <div key={i} style={{flex: 1, position: 'relative', borderRadius: 8, background: rgba('#0b0c10', 0.55), border: `2px solid ${rgba(WOOD, 0.5)}`, opacity: c.o ?? 1}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: c.vo ?? 1, transform: `translateY(${-(c.lift ?? 0) * 60}px)`}}>
            {typeof c.v === 'string' ? <span style={txt(s, 700, C.gold, true)}>{c.v}</span> : c.v}
          </div>
          {c.tag ? <div style={{position: 'absolute', left: 8, bottom: 2, ...txt(26, 700, C.dim, true), opacity: c.vo ?? 1}}>{c.tag}</div> : null}
        </div>
      ))}
    </div>
  </div>
);

/** A block of type with page cord wound round it (local SVG; centre x, y). turns may be fractional (winding / unwinding). */
export const CordBlock: React.FC<{x: number; y: number; turns: number; label?: string; tags?: number; o?: number; glow?: number; w?: number; h?: number; inner?: string; sealed?: boolean; shake?: number}> = ({x, y, turns, label, tags = 0, o = 1, glow = 0, w = 120, h = 120, inner = 'n', sealed, shake = 0}) => {
  const n = Math.ceil(turns - 1e-6);
  const sx = Math.sin(shake * Math.PI * 6) * 8 * (1 - shake);
  return (
    <g opacity={o} transform={`translate(${x + sx},${y})`}>
      {glow > 0 ? <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={22} fill={rgba(C.gold, 0.18 * glow)} /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={sealed ? '#2a2f3a' : rgba(C.gold, 0.22)} stroke={sealed ? C.slate : C.gold} strokeWidth={4} />
      <text x={0} y={sealed ? 10 : 20} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={sealed ? 26 : 56} fill={sealed ? C.text : C.gold}>{inner}</text>
      {Array.from({length: n}, (_, i) => {
        const part = clamp01(turns - i);
        const yy = -h / 2 + (h / (n + 1)) * (i + 1) - 18 + i * 4;
        const len = (w + 24) * part;
        return (
          <g key={i}>
            <path d={`M${-w / 2 - 12},${yy + 22} L${-w / 2 - 12 + len},${yy - 6}`} stroke={C.violet} strokeWidth={9} strokeLinecap="round" />
            {part > 0.98 ? <path d={`M${w / 2 + 12},${yy - 6} q16,14 0,28`} fill="none" stroke={rgba(C.violet, 0.6)} strokeWidth={6} strokeLinecap="round" /> : null}
            {i < tags ? <text x={w / 2 + 40} y={yy + 18} fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.violet}>Nat.succ</text> : null}
          </g>
        );
      })}
      {label ? <text x={0} y={h / 2 + 46} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>{label}</text> : null}
    </g>
  );
};
