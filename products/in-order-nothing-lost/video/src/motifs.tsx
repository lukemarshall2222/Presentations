// In Order, Nothing Lost: this video's recurring elements and library-world devices.
// The shelf (volumes by height, the gold hat over n, the bookend, the empty slot), the contract card
// (a catalogue card with ruled rails), call slips for the provers, tally cards, the catalogue drawer,
// the photograph, the returns trolley, the trail of n, the bridge. Positions are in the 1920×1080 frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {paintRust} from './creusot';
type K = string | number;
type SS = ReturnType<typeof useS>;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * clamp01(p)));
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** A value that moves from step to step: init, then each [key, value] eased over dur frames. */
export const track = (S: SS, init: number, steps: [K, number][], dur = 12) => {
  let v = init;
  for (const [k, to] of steps) v = lerp(v, to, S.ease(k, dur));
  return v;
};

/** Paint at a position with a fade on a key: absolute text. */
export const Txt: React.FC<{x: number; y: number; at?: K; out?: K; s?: number; w?: number; c?: string; mono?: boolean; italic?: boolean; center?: boolean; width?: number; o?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, at, out, s = 30, w = 600, c = C.text, mono, italic, center, width, o = 1, children, style}) => {
    const S = useS();
    if (at !== undefined && !S.on(at)) return null;
    const op = (at === undefined ? 1 : S.lin(at, 10)) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
    if (op <= 0) return null;
    return <div style={{position: 'absolute', left: center && width ? x - width / 2 : x, top: y, width, textAlign: center ? 'center' : undefined, opacity: op, ...txt(s, w, c, mono), fontStyle: italic ? 'italic' : undefined, whiteSpace: width ? 'normal' : 'nowrap', ...style}}>{children}</div>;
  };

/** Inline mono. */
export const mo = (t: React.ReactNode, c?: string) => <span style={{fontFamily: MONO, fontStyle: 'normal', fontSize: '0.9em', color: c}}>{t}</span>;

// ---------------------------------------------------------------- the shelf
export const PAPER = '#c9c2b4';
export const WOOD = '#6e573f';
/** Height of a volume of value v. */
export const hv = (v: number, k = 36) => (v <= 0 ? 30 : 56 + k * v);

export type VolP = {x: number; y: number; w?: number; v: number; h?: number; c?: string; glow?: number; o?: number; lift?: number; num?: boolean; dashed?: boolean; label?: React.ReactNode; fill?: string; k?: number; tilt?: number; fs?: number};
/** One volume standing on a baseline y, left edge x. */
export const Vol: React.FC<VolP> = ({x, y, w = 84, v, h, c, glow = 0, o = 1, lift = 0, num = true, dashed, label, fill, k = 36, tilt = 0, fs}) => {
  const hh = h ?? hv(v, k);
  const edge = c ?? rgba(PAPER, dashed ? 0.6 : 0.85);
  return (
    <div style={{position: 'absolute', left: x, top: y - hh - lift, width: w, height: hh, opacity: o, transform: tilt ? `rotate(${tilt}deg)` : undefined, transformOrigin: tilt > 0 ? 'bottom left' : 'bottom right'}}>
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: '9px 9px 3px 3px', background: dashed ? 'transparent' : fill ?? rgba(PAPER, 0.3), border: `${dashed ? 2.5 : 3}px ${dashed ? 'dashed' : 'solid'} ${edge}`, boxShadow: glow > 0 ? `0 0 ${26 * glow}px ${rgba(c ?? C.gold, 0.7 * glow)}` : undefined}} />
      {!dashed && hh > 60 ? <div style={{position: 'absolute', left: 8, right: 8, bottom: 14, height: 3, borderRadius: 2, background: rgba(PAPER, 0.45)}} /> : null}
      {num ? <div style={{position: 'absolute', left: 0, right: 0, top: hh > 60 ? 10 : hh / 2 - (fs ?? 30) * 0.62, textAlign: 'center', ...txt(fs ?? Math.min(36, w * 0.44), 700, dashed ? C.dim : C.text, true)}}>{label ?? v}</div> : null}
    </div>
  );
};

export type Item = {v: number; s?: number; lift?: number; c?: string; glow?: number; o?: number; num?: boolean; dashed?: boolean; label?: React.ReactNode; fill?: string};
/** The shelf: volumes on a plank. items carry a slot position s (fractional while moving). */
export const Shelf: React.FC<{
  x: number; y: number; items: Item[]; w?: number; gap?: number; slots?: number; hat?: number; hatO?: number; hatTag?: boolean; bookend?: number; bookO?: number;
  empty?: number; emptyO?: number; o?: number; k?: number; plank?: boolean; hatY?: number;
}> = ({x, y, items, w = 84, gap = 22, slots, hat, hatO = 1, hatTag, bookend, bookO = 1, empty, emptyO = 1, o = 1, k = 36, plank = true, hatY}) => {
  const n = slots ?? items.length + (empty !== undefined ? 1 : 0);
  const sx = (i: number) => x + gap + i * (w + gap);
  const pw = n * (w + gap) + gap;
  const maxH = Math.max(...items.map(it => hv(it.v, k)), 100);
  const hy = hatY ?? y - maxH - 96;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {empty !== undefined && emptyO > 0 ? <div style={{position: 'absolute', left: sx(empty), top: y - 110, width: w, height: 110, boxSizing: 'border-box', border: `2.5px dashed ${rgba(C.dim, 0.7)}`, borderRadius: '9px 9px 3px 3px', opacity: emptyO}} /> : null}
      {items.map((it, i) => <Vol key={i} x={sx(it.s ?? i)} y={y} w={w} v={it.v} k={k} lift={it.lift} c={it.c} glow={it.glow} o={it.o} num={it.num} dashed={it.dashed} label={it.label} fill={it.fill} />)}
      {plank ? <div style={{position: 'absolute', left: x, top: y, width: pw, height: 14, borderRadius: 4, background: `linear-gradient(180deg, #8a6f52, ${WOOD})`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}} /> : null}
      {bookend !== undefined && bookO > 0 ? <Bookend x={sx(bookend) - gap / 2} y={y} h={Math.min(maxH * 0.72, 150)} o={bookO} /> : null}
      {hat !== undefined && hatO > 0 ? <Hat x={sx(hat) + w / 2} y={hy - bell(hat % 1) * 34} o={hatO} tag={hatTag} /> : null}
    </div>
  );
};
export const slotX = (x: number, i: number, w = 84, gap = 22) => x + gap + i * (w + gap);

/** The gold pointed hat (the voice's gnome) marking n: centred on x, brim at y + 70. */
export const Hat: React.FC<{x: number; y: number; o?: number; tag?: boolean; s?: number}> = ({x, y, o = 1, tag, s = 1}) => (
  <div style={{position: 'absolute', left: x - 40 * s, top: y, width: 80 * s, height: 90 * s, opacity: o}}>
    <svg width={80 * s} height={90 * s} viewBox="0 0 80 90" style={{overflow: 'visible'}}>
      <path d="M40,4 L64,66 L16,66 Z" fill={C.gold} stroke="#b9822e" strokeWidth={2.5} strokeLinejoin="round" />
      <ellipse cx={40} cy={68} rx={34} ry={8} fill="#e0a748" />
      <circle cx={40} cy={5} r={6} fill="#fff1d6" />
      {tag ? <g><line x1={60} y1={66} x2={74} y2={84} stroke={C.gold} strokeWidth={2.5} /><rect x={66} y={82} width={34} height={30} rx={6} fill={C.bg} stroke={C.gold} strokeWidth={2.5} /><text x={83} y={104} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={22}>n</text></g> : null}
    </svg>
  </div>
);

/** The bookend at n: everything before it is the sorted prefix. x is the boundary. */
export const Bookend: React.FC<{x: number; y: number; h?: number; o?: number}> = ({x, y, h = 130, o = 1}) => (
  <div style={{position: 'absolute', left: x - 9, top: y - h, width: 18, height: h, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 18, height: h, borderRadius: '8px 8px 0 0', background: `linear-gradient(90deg, #d79a3c, ${C.gold} 45%, #b9822e)`, boxShadow: `0 0 14px ${rgba(C.gold, 0.45)}`}} />
    <div style={{position: 'absolute', left: -14, top: h - 8, width: 46, height: 8, borderRadius: 3, background: '#b9822e'}} />
  </div>
);

/** Swaps run in order: each {k, a, b} trades the volumes in slots a and b with an arc. Returns slot and lift per volume id. */
export const runSwaps = (S: SS, n: number, swaps: {k: K; a: number; b: number}[], dur = 18, arc = 150) => {
  const arr = Array.from({length: n}, (_, i) => i);
  const pos = arr.map(i => i), lift = arr.map(() => 0);
  for (const sw of swaps) {
    const p = S.ease(sw.k, dur);
    if (p <= 0) break;
    const i1 = arr[sw.a], i2 = arr[sw.b];
    pos[i1] = lerp(sw.a, sw.b, p); pos[i2] = lerp(sw.b, sw.a, p);
    lift[i1] = bell(p) * arc; lift[i2] = bell(p) * arc * 0.18;
    if (p >= 1) { arr[sw.a] = i2; arr[sw.b] = i1; lift[i1] = 0; lift[i2] = 0; }
  }
  return {pos, lift, arr};
};

/** paintRust, but an attribute split over lines (`#[ensures(…` with no closing bracket) keeps its `#[` and lilac name. */
export const paint = (ln: string, key: React.Key): React.ReactNode[] => {
  const m = /^(\s*)#\[([A-Za-z_]+)(.*)$/.exec(ln);
  if (m && !ln.trimEnd().endsWith(']')) return [m[1], <span key={`${key}-h`} style={{color: C.dim}}>#[</span>, <span key={`${key}-n`} style={{color: C.violet, fontWeight: 700}}>{m[2]}</span>, ...paintRust(m[3], `${key}-r`)];
  return paintRust(ln, key);
};

/** The provers: a slate box labelled provers (the kit's box label is too wide for the word). */
export const ProverBox: React.FC<{x: number; y: number; at?: K; w?: number; h?: number}> = ({x, y, at = 0, w = 280, h = 190}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`, borderRadius: 20, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`, boxShadow: '0 20px 50px rgba(0,0,0,0.55)'}}>
      <div style={{position: 'absolute', left: w * 0.3, top: -16, width: w * 0.4, height: 16, borderRadius: '8px 8px 0 0', background: '#0b0c10', border: `2px solid ${C.slate}`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.26, textAlign: 'center', ...txt(46, 700, '#e9ecf2', true), letterSpacing: 2}}>provers</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: h * 0.14, display: 'flex', justifyContent: 'center', gap: 14}}>{[0, 1, 2].map(i => <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: '#262a33'}} />)}</div>
    </div>
  );
};

// ---------------------------------------------------------------- the contract card
export type Rail = {
  lines?: string[]; node?: React.ReactNode; at?: K; fill?: K; tab?: React.ReactNode; tabAt?: K; loop?: boolean; lit?: K; litC?: string; litOut?: K;
  dim?: K; out?: K; empty?: string; c?: string; s?: number; hlCols?: {line: number; a: number; b: number; at: K; until?: K; c?: string}[];
  strip?: {line: number; a: number; b: number; o: number; c?: string};
};
/** Where the first rail's code text starts (left, top of line 0) for a RailCard at x, y with size s and no title. */
export const railText = (x: number, y: number, s: number) => ({tx: x + 5 + 2.4 * s, ty: y + 5 + 1.1 * s, lh: s * 1.42, cw: s * 0.6});
/** The contract card: a catalogue card with one ruled rail per attribute; rails open empty, fill, light. */
export const RailCard: React.FC<{x: number; y: number; w: number; rails: Rail[]; s?: number; at?: K; o?: number; title?: React.ReactNode; pin?: boolean}> = ({x, y, w, rails, s = 24, at, o = 1, title, pin = true}) => {
  const S = useS();
  if (at !== undefined && !S.on(at)) return null;
  const ap = at === undefined ? 1 : S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, ap * 1.5) * o, transform: `translateY(${(1 - ap) * 30}px)`}}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 12, background: '#ece5d6', padding: `${s * 0.55}px ${s * 0.6}px ${s * 0.75}px`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', border: `3px solid ${C.violet}`, position: 'relative'}}>
        {pin ? <div style={{position: 'absolute', left: '50%', top: -12, width: 22, height: 22, marginLeft: -11, borderRadius: 11, background: C.violet, boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}} /> : null}
        {title ? <div style={{...txt(s * 0.8, 800, '#5d5368'), letterSpacing: 2, textTransform: 'uppercase', marginBottom: s * 0.3}}>{title}</div> : null}
        {rails.map((r, i) => <RailRow key={i} r={r} s={r.s ?? s} />)}
      </div>
    </div>
  );
};

const RailRow: React.FC<{r: Rail; s: number}> = ({r, s}) => {
  const S = useS();
  if (r.at !== undefined && !S.on(r.at)) return null;
  const show = r.at === undefined ? 1 : S.ease(r.at, 12);
  const gone = r.out === undefined ? 0 : S.ease(r.out, 14);
  const vis = show * (1 - gone);
  if (vis <= 0.01) return null;
  const filled = r.fill === undefined || S.on(r.fill);
  const fp = r.fill === undefined ? 1 : S.lin(r.fill, 12);
  const lit = r.lit !== undefined && S.on(r.lit) && !(r.litOut !== undefined && S.on(r.litOut)) ? S.lin(r.lit, 10) : 0;
  const lc = r.litC ?? C.gold;
  const dm = r.dim === undefined ? 1 : 1 - 0.6 * S.lin(r.dim, 10);
  const lh = s * 1.42;
  const nl = filled && r.lines ? r.lines.length : 1;
  const tabOn = r.tab && (r.tabAt === undefined || S.on(r.tabAt));
  return (
    <div style={{display: 'flex', alignItems: 'stretch', gap: s * 0.4, marginTop: s * 0.3 * vis, opacity: vis * dm, maxHeight: r.at === undefined && r.out === undefined ? undefined : (nl * lh + s * 0.6) * vis + 2, overflow: 'visible'}}>
      <div style={{width: s * 0.9, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {r.loop ? <LoopGlyph s={s * 0.85} /> : <div style={{width: s * 0.24, height: '70%', borderRadius: 3, background: r.c ?? C.violet}} />}
      </div>
      <div style={{flex: 1, position: 'relative', borderRadius: 8, background: filled ? '#16181d' : 'transparent', border: filled ? `2px solid ${lit ? lc : rgba(C.violet, 0.5)}` : `2.5px dashed ${rgba('#6a5f78', 0.8)}`, padding: `${s * 0.25}px ${s * 0.5}px`, boxShadow: lit ? `0 0 ${18 * lit}px ${rgba(lc, 0.6 * lit)}` : undefined, minHeight: lh}}>
        {filled ? (
          <div style={{opacity: fp}}>
            {r.node ?? (r.lines || []).map((ln, j) => (
              <div key={j} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text}}>
                {(r.hlCols || []).filter(h => h.line === j && S.on(h.at) && !(h.until !== undefined && S.on(h.until))).map((h, q) => (
                  <div key={q} style={{position: 'absolute', left: h.a * s * 0.6 - 3, width: (h.b - h.a) * s * 0.6 + 6, top: 2, height: lh - 4, borderRadius: 5, background: rgba(h.c ?? C.gold, 0.3 * S.lin(h.at, 8)), border: `2px solid ${rgba(h.c ?? C.gold, 0.8 * S.lin(h.at, 8))}`}} />
                ))}
                {r.strip && r.strip.line === j && r.strip.o > 0 ? <div style={{position: 'absolute', left: r.strip.a * s * 0.6 - 5, width: (r.strip.b - r.strip.a) * s * 0.6 + 10, top: 0, height: lh, borderRadius: 6, background: rgba(r.strip.c ?? C.gold, 0.3 * r.strip.o), border: `2px solid ${rgba(r.strip.c ?? C.gold, 0.9 * r.strip.o)}`}} /> : null}
                <span style={{position: 'relative'}}>{paint(ln, j)}</span>
              </div>
            ))}
          </div>
        ) : <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, color: '#6a5f78'}}>{r.empty ?? '#[…]'}</div>}
      </div>
      {r.tab ? (
        <div style={{width: s * 6.4, display: 'flex', alignItems: 'center'}}>
          {tabOn ? <div style={{opacity: r.tabAt === undefined ? 1 : S.lin(r.tabAt, 10), padding: `${s * 0.15}px ${s * 0.45}px`, borderRadius: '8px 8px 8px 8px', background: rgba(C.violet, 0.22), border: `2px solid ${C.violet}`, ...txt(s * 0.95, 700, '#3b2f63'), whiteSpace: 'nowrap'}}>{r.tab}</div> : null}
        </div>
      ) : null}
    </div>
  );
};

/** The small loop glyph that marks an invariant. */
export const LoopGlyph: React.FC<{s?: number; c?: string}> = ({s = 22, c = C.violet}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{overflow: 'visible'}}>
    <path d="M19,12 A7,7 0 1 1 14.5,5.5" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
    <path d="M12,2 L16.5,5.6 L12,9" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ---------------------------------------------------------------- the prover box and call slips
/** A call slip: a small paper slip with a goal; its corner turns green or red on a key. */
export const Slip: React.FC<{x: number; y: number; t: React.ReactNode; w?: number; s?: number; corner?: {at: K; c: string}; o?: number; mono?: boolean}> = ({x, y, t, w, s = 26, corner, o = 1, mono}) => {
  const S = useS();
  const cp = corner && S.on(corner.at) ? S.sp(corner.at) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
      <div style={{position: 'relative', boxSizing: 'border-box', padding: `${s * 0.3}px ${s * 1.3}px ${s * 0.3}px ${s * 0.6}px`, borderRadius: 6, background: '#ece5d6', boxShadow: '0 8px 18px rgba(0,0,0,0.45)', ...txt(s, 700, '#2a2d35', mono), overflow: 'hidden'}}>
        {t}
        {corner ? <div style={{position: 'absolute', right: 0, top: 0, width: 0, height: 0, borderTop: `${s * 1.3 * cp}px solid ${corner.c}`, borderLeft: `${s * 1.3 * cp}px solid transparent`}} /> : null}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- tally cards
/** A catalogue card for one value, counting copies in and out with tally strokes. */
export const Tally: React.FC<{x: number; y: number; v: React.ReactNode; nin: number; nout: number; edge?: string; o?: number; s?: number; glow?: number}> = ({x, y, v, nin, nout, edge = C.violet, o = 1, s = 1, glow = 0}) => {
  const W = 190 * s, Hh = 158 * s;
  const strokes = (n: number) => (
    <svg width={70 * s} height={50 * s}>
      {Array.from({length: Math.floor(n)}, (_, i) => <line key={i} x1={10 * s + i * 16 * s} y1={8 * s} x2={10 * s + i * 16 * s} y2={44 * s} stroke="#2a2d35" strokeWidth={5 * s} strokeLinecap="round" />)}
      {n % 1 > 0 ? <line x1={10 * s + Math.floor(n) * 16 * s} y1={8 * s} x2={10 * s + Math.floor(n) * 16 * s} y2={8 * s + 36 * s * (n % 1)} stroke="#2a2d35" strokeWidth={5 * s} strokeLinecap="round" /> : null}
    </svg>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, opacity: o, boxSizing: 'border-box', borderRadius: 10, background: '#ece5d6', border: `${4 * s}px solid ${edge}`, boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(edge, 0.6 * glow)}` : '0 10px 24px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 6 * s, textAlign: 'center', ...txt(40 * s, 800, '#2a2d35', true)}}>{v}</div>
      <div style={{position: 'absolute', left: 10 * s, right: 10 * s, top: 58 * s, height: 2, background: '#b8ad98'}} />
      <div style={{position: 'absolute', left: W / 2 - 1, top: 58 * s, width: 2, height: Hh - 66 * s, background: '#b8ad98'}} />
      <div style={{position: 'absolute', left: 14 * s, top: 62 * s, ...txt(24 * s, 700, '#6b5f45')}}>in</div>
      <div style={{position: 'absolute', left: W / 2 + 12 * s, top: 62 * s, ...txt(24 * s, 700, '#6b5f45')}}>out</div>
      <div style={{position: 'absolute', left: 6 * s, top: 92 * s}}>{strokes(nin)}</div>
      <div style={{position: 'absolute', left: W / 2 + 6 * s, top: 92 * s}}>{strokes(nout)}</div>
    </div>
  );
};

// ---------------------------------------------------------------- the catalogue drawer
export type Tab = {t: React.ReactNode; c: string; p: number; loop?: boolean};
/** A long wooden catalogue drawer, open, with tab dividers standing in it. slide 0..1 brings it out from the left. */
export const Drawer: React.FC<{x: number; y: number; w: number; tabs: Tab[]; slide?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, tabs, slide = 1, o = 1, children}) => {
  const Hh = 150;
  const tw = (w - 80) / tabs.length;
  return (
    <div style={{position: 'absolute', left: x - (1 - slide) * (w + x + 40), top: y, width: w, height: Hh + 60, opacity: o}}>
      {/* interior */}
      <div style={{position: 'absolute', left: 0, top: 30, width: w, height: Hh, borderRadius: 10, background: 'linear-gradient(180deg, #2b2219, #3a2d21)', border: '3px solid #8a6f52'}} />
      {children}
      {tabs.map((t, i) => {
        const tx = 40 + i * tw;
        const rise = t.p;
        if (rise <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: tx, top: 60 - 70 * rise, width: tw - 24, height: 110, opacity: Math.min(1, rise * 1.5)}}>
            <div style={{position: 'absolute', left: 20 + i * 8, top: 0, padding: '6px 16px', borderRadius: '10px 10px 0 0', background: '#ece5d6', borderTop: `6px solid ${t.c}`, display: 'flex', alignItems: 'center', gap: 10, ...txt(30, 800, '#2a2d35')}}>
              {t.loop ? <LoopGlyph s={26} c={t.c} /> : null}{t.t}
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 50, height: 60, borderRadius: 6, background: '#ddd4c2', borderTop: `3px solid ${t.c}`}} />
          </div>
        );
      })}
      {/* drawer front */}
      <div style={{position: 'absolute', left: -10, top: Hh + 4, width: w + 20, height: 56, borderRadius: 8, background: `linear-gradient(180deg, #8a6f52, ${WOOD})`, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: w / 2 - 60, top: 14, width: 120, height: 26, borderRadius: 13, border: '4px solid #c9a35f', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: w / 2 - 200, top: 12, width: 70, height: 32, borderRadius: 4, background: '#d9cdb3', border: '3px solid #c9a35f', boxSizing: 'border-box'}} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the photograph
/** The snapshot as a photograph: a teal print of the shelf 3, 1, 2, white border. */
export const PrintImg: React.FC<{w?: number; h?: number; vals?: number[]}> = ({w = 300, h = 220, vals = [3, 1, 2]}) => {
  const vw = w * 0.2, gap = w * 0.06;
  const k = (h - 90) / 3.2;
  const x0 = (w - (vals.length * vw + (vals.length - 1) * gap)) / 2;
  return (
    <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', background: '#e9f3f1', padding: 12, borderRadius: 6, boxShadow: '0 12px 28px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'relative', width: w - 24, height: h - 24, background: '#2a4f4a', overflow: 'hidden'}}>
        {vals.map((v, i) => {
          const hh = 30 + k * v;
          return <div key={i} style={{position: 'absolute', left: x0 - 12 + i * (vw + gap), top: h - 24 - 26 - hh, width: vw, height: hh, borderRadius: '6px 6px 2px 2px', background: '#7fd6c8', border: '2px solid #bff0e8', boxSizing: 'border-box', textAlign: 'center', ...txt(Math.round(vw * 0.48), 800, '#1d3b37', true), paddingTop: 4}}>{v}</div>;
        })}
        <div style={{position: 'absolute', left: 8, right: 8, top: h - 24 - 26, height: 8, background: '#a7e3da'}} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the returns trolley
/** A library returns trolley carrying volumes on its top shelf. x is the left of the cart, y its floor line. */
export const Trolley: React.FC<{x: number; y: number; vals: number[]; o?: number; rot?: number; s?: number; num?: boolean}> = ({x, y, vals, o = 1, rot = 0, s = 1, num = true}) => {
  const W = 340 * s;
  const vw = 64 * s, gap = 18 * s;
  const deck = y - 150 * s;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <div style={{position: 'absolute', left: x, top: deck - 200 * s, width: W, height: 200 * s + 150 * s, transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%'}}>
        {vals.map((v, i) => <Vol key={i} x={30 * s + i * (vw + gap)} y={200 * s} w={vw} v={v} k={30 * s} num={num} fs={28 * s} />)}
        <svg width={W + 80 * s} height={360 * s} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <rect x={0} y={200 * s} width={W} height={14 * s} rx={4} fill="#8a8f9b" />
          <rect x={0} y={280 * s} width={W} height={12 * s} rx={4} fill="#6f7480" />
          <line x1={10 * s} y1={200 * s} x2={10 * s} y2={322 * s} stroke="#8a8f9b" strokeWidth={8 * s} />
          <line x1={W - 10 * s} y1={200 * s} x2={W - 10 * s} y2={322 * s} stroke="#8a8f9b" strokeWidth={8 * s} />
          <path d={`M${W - 10 * s},${210 * s} L${W + 50 * s},${150 * s}`} stroke="#8a8f9b" strokeWidth={8 * s} strokeLinecap="round" />
          <circle cx={40 * s} cy={330 * s} r={18 * s} fill="#2a2d35" stroke="#a3a9b6" strokeWidth={5 * s} />
          <circle cx={W - 40 * s} cy={330 * s} r={18 * s} fill="#2a2d35" stroke="#a3a9b6" strokeWidth={5 * s} />
        </svg>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the trail of n
/** The trail of n plotted pass by pass: values, how many points shown (fractional draws the next segment). */
export const Trail: React.FC<{x: number; y: number; w: number; h: number; vals: number[]; shown: number; c?: string; dash?: boolean; max?: number; segC?: (i: number) => string | undefined; dotR?: number; labels?: boolean; o?: number}> =
  ({x, y, w, h, vals, shown, c = C.gold, dash, max = 3, segC, dotR = 9, labels, o = 1}) => {
    const px = (i: number) => x + (i / (vals.length - 1)) * w;
    const py = (v: number) => y + h - (v / max) * h;
    const n = Math.floor(shown), fr = shown - n;
    const segs: React.ReactNode[] = [];
    for (let i = 0; i + 1 < vals.length && i < n; i++) {
      const f = i + 1 < n ? 1 : fr;
      if (f <= 0) continue;
      const x2 = lerp(px(i), px(i + 1), f), y2 = lerp(py(vals[i]), py(vals[i + 1]), f);
      segs.push(<line key={'s' + i} x1={px(i)} y1={py(vals[i])} x2={x2} y2={y2} stroke={segC?.(i) ?? c} strokeWidth={6} strokeLinecap="round" strokeDasharray={dash ? '14 12' : undefined} />);
    }
    return (
      <g opacity={o}>
        {segs}
        {vals.slice(0, Math.min(vals.length, n + (fr > 0.95 ? 1 : 0)) || (shown > 0 ? 1 : 0)).map((v, i) => (
          <g key={i}>
            <circle cx={px(i)} cy={py(v)} r={dotR} fill={dash ? C.bg : c} stroke={c} strokeWidth={4} />
            {labels ? <text x={px(i)} y={py(v) - 18} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={24}>{v}</text> : null}
          </g>
        ))}
      </g>
    );
  };

/** Plot frame for the trail: axes, n ticks 0..3, a label. */
export const TrailAxes: React.FC<{x: number; y: number; w: number; h: number; o?: number; ylab?: React.ReactNode; xlab?: React.ReactNode; max?: number}> = ({x, y, w, h, o = 1, ylab = 'n', xlab = 'pass', max = 3}) => (
  <g opacity={o}>
    <line x1={x - 20} y1={y + h} x2={x + w + 20} y2={y + h} stroke={C.line} strokeWidth={3} />
    <line x1={x - 20} y1={y - 10} x2={x - 20} y2={y + h} stroke={C.line} strokeWidth={3} />
    {Array.from({length: max + 1}, (_, v) => <g key={v}><line x1={x - 28} y1={y + h - (v / max) * h} x2={x - 20} y2={y + h - (v / max) * h} stroke={C.dim} strokeWidth={3} /><text x={x - 40} y={y + h - (v / max) * h + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
    <text x={x - 80} y={y + h / 2} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28}>{ylab}</text>
    <text x={x + w + 30} y={y + h + 10} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>{xlab}</text>
  </g>
);

// ---------------------------------------------------------------- the bridge
/** A bridge between two points at deck height y: an arch with hangers; p draws it; thin flattens it to a line. */
export const Bridge: React.FC<{x1: number; x2: number; y: number; p?: number; thin?: number; c?: string; rise?: number}> = ({x1, x2, y, p = 1, thin = 0, c = C.violet, rise = 90}) => {
  const L = x2 - x1;
  const r = rise * (1 - thin);
  const hangers = 9;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
      <defs><clipPath id={`br${x1}${y}`}><rect x={x1 - 10} y={y - 20} width={(L + 20) * p} height={rise * 2 + 60} /></clipPath></defs>
      <g clipPath={`url(#br${x1}${y})`}>
        <path d={`M${x1},${y} Q${(x1 + x2) / 2},${y + r * 2} ${x2},${y}`} fill="none" stroke={c} strokeWidth={6 - 2 * thin} opacity={1 - thin} />
        {Array.from({length: hangers}, (_, i) => {
          const t = (i + 1) / (hangers + 1); const hx = x1 + t * L; const hy = y + 2 * r * 2 * t * (1 - t);
          return <line key={i} x1={hx} y1={hy} x2={hx} y2={y} stroke={c} strokeWidth={3} opacity={0.7 * (1 - thin)} />;
        })}
        <rect x={x1} y={y} width={L} height={12 - 7 * thin} rx={4} fill={c} />
      </g>
    </svg>
  );
};

/** The gold question card for a pause beat. */
export const QCard: React.FC<{x: number; y: number; w: number; at: K; children: React.ReactNode; s?: number}> = ({x, y, w, at, children, s = 40}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * -40}px)`}}>
      <div style={{boxSizing: 'border-box', borderRadius: 18, padding: '26px 32px', background: rgba(C.gold, 0.1), border: `3px solid ${C.gold}`, borderLeft: `12px solid ${C.gold}`, ...txt(s, 700, C.text), whiteSpace: 'normal', lineHeight: 1.3}}>{children}</div>
    </div>
  );
};

/** A small lilac ≤ arc between two x positions above y (an SVG path), drawn by p. */
export const LeArc: React.FC<{x1: number; x2: number; y: number; y2?: number; p: number; c?: string; h?: number; label?: boolean; w?: number; o?: number}> = ({x1, x2, y, y2, p, c = C.violet, h, label = true, w = 4, o = 1}) => {
  if (p <= 0) return null;
  const yb = y2 ?? y;
  const hh = h ?? Math.min(120, 30 + Math.abs(x2 - x1) * 0.28);
  const top = Math.min(y, yb);
  const d = `M${x1},${y} Q${(x1 + x2) / 2},${top - hh * 2 + (y + yb) / 2 - top} ${x2},${yb}`;
  const len = Math.abs(x2 - x1) * 1.6 + hh * 2;
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
      {label ? <text x={(x1 + x2) / 2} y={top - hh - 12} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={clamp01(p * 2 - 1)}>≤</text> : null}
    </g>
  );
};

/** The loan slip: a paper slip with a perforated stub, reading the borrow. tear 0..1 tears the slip off the stub. */
export const LoanSlip: React.FC<{x: number; y: number; w?: number; s?: number; tear?: number; o?: number}> = ({x, y, w = 380, s = 1, tear = 0, o = 1}) => {
  const stub = 46 * s;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 96 * s, opacity: o}}>
      {/* on tearing, the stub shrinks to a thin perforated strip along the shelf edge */}
      <div style={{position: 'absolute', left: 0, top: 0, width: lerp(stub, w, Math.min(1, tear * 1.5)), height: lerp(96 * s, 8 * s, tear), opacity: 1 - 0.4 * tear, background: '#e3dccb', borderBottom: tear > 0 ? `2px dashed #9c927e` : undefined, boxSizing: 'border-box', borderRadius: tear > 0 ? 2 : `${6 * s}px 0 0 ${6 * s}px`}} />
      <div style={{position: 'absolute', left: stub, top: 0, width: w - stub, height: 96 * s, transform: `translate(${tear * 70}px, ${tear * tear * 160}px) rotate(${tear * 20}deg)`, transformOrigin: 'left top', opacity: Math.max(0, 1 - tear * 1.6)}}>
        <div style={{position: 'absolute', inset: 0, background: '#ece5d6', borderRadius: `0 ${6 * s}px ${6 * s}px 0`, borderLeft: `3px dashed #9c927e`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}} />
        <div style={{position: 'absolute', left: 16 * s, top: 10 * s, ...txt(26 * s, 700, '#2a2d35', true)}}>v: &amp;mut [usize]</div>
        <div style={{position: 'absolute', left: 16 * s, top: 52 * s, ...txt(24 * s, 600, '#6b5f45'), fontStyle: 'italic'}}>on loan to gnome_sort</div>
      </div>
    </div>
  );
};

/** The fan of ≤ arcs closing by transitivity on the shelf 1, 2, 4, 5 (S3-5; S4-2 calls it back as a thumbnail). */
export const Fan: React.FC<{x: number; y: number; book: number; a45: number; chain: number; fan: number; w?: number; gap?: number}> = ({x, y, book, a45, chain, fan, w = 110, gap = 40}) => {
  const vals = [1, 2, 4, 5];
  const cx = (i: number) => x + gap + i * (w + gap) + w / 2;
  const top = (i: number) => y - hv(vals[i]) - 8;
  return (
    <>
      <Shelf x={x} y={y} w={w} gap={gap} items={vals.map((v, i) => ({v, c: fan > 0.99 ? C.green : undefined, glow: fan > 0.99 ? 0.5 : 0, o: i === 3 ? 1 : 1}))} bookend={book} />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <LeArc x1={cx(2) + 14} y={top(2)} x2={cx(3) - 14} y2={top(3)} p={a45} h={36} />
        <LeArc x1={cx(0) + 14} y={top(0)} x2={cx(1) - 14} y2={top(1)} p={clamp01(chain * 2)} h={30} w={3} o={0.7} />
        <LeArc x1={cx(1) + 14} y={top(1)} x2={cx(2) - 14} y2={top(2)} p={clamp01(chain * 2 - 1)} h={30} w={3} o={0.7} />
        <LeArc x1={cx(1)} y={top(1)} x2={cx(3)} y2={top(3)} p={clamp01(fan * 2)} h={90} label={false} />
        <LeArc x1={cx(0)} y={top(0)} x2={cx(3)} y2={top(3)} p={clamp01(fan * 2 - 1)} h={140} label={false} />
      </svg>
    </>
  );
};

/** A lilac ribbon bookmark (the invariant). */
export const Ribbon: React.FC<{x: number; y: number; s?: number; o?: number; label?: boolean}> = ({x, y, s = 1, o = 1, label}) => (
  <div style={{position: 'absolute', left: x - 17 * s, top: y, opacity: o}}>
    <svg width={34 * s} height={64 * s} style={{overflow: 'visible'}}><path d={`M0,0 L${34 * s},0 L${34 * s},${64 * s} L${17 * s},${48 * s} L0,${64 * s} Z`} fill={C.violet} stroke="#d9ccff" strokeWidth={2} /></svg>
    {label ? <div style={{position: 'absolute', left: 44 * s, top: 12 * s, ...txt(30 * s, 700, C.violet)}}>invariant</div> : null}
  </div>
);
