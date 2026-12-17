// This video's recurring elements: the trigger stamp, the facts ledge, the cell row (and its bar form),
// the Z3 machine with its budget bar, instance cards, and a code panel whose geometry is known so that
// a term in it can be lit gold, underlined or pointed at. Everything takes keys for useS().
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {paintRust, Mark, Z3} from './verus';

type K = string | number;
export type Mode = 'e' | 's' | 'p' | '';
const MODE: Record<string, string> = {e: M.ex, s: M.sp, p: M.pf};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** Opacity for something that fades in on one key and (optionally) out on another. */
export const useFade = () => {
  const S = useS();
  return (a: K, b?: K, dur = 12) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined ? 1 : 1 - S.lin(b, dur));
};
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25});

// ---------------------------------------------------------------- code panel with known geometry
export type Span = {a: number; b: number; at: K; out?: K; c?: string; solid?: boolean};
export type Under = {a: number; b: number; at: K; out?: K; c?: string; wave?: boolean};
export type PL = {
  t: string; m?: Mode; at?: K; out?: K; dim?: K; undim?: K; tw?: boolean; c?: string;
  gold?: Span[]; u?: Under[]; ok?: K; bad?: K; vout?: K; strike?: K; o?: number; dx?: number; row?: number;
};
export const geo = (s: number, title?: boolean) => {
  const lh = Math.round(s * 1.5), cw = s * 0.6, padL = s * 2.2, padT = s * 0.5 + (title ? s * 1.5 : 0);
  return {lh, cw, padL, padT};
};
/** Top-left of column `col` of line `ln` (1-based) in a PCode panel at (x, y). */
export const pcXY = (x: number, y: number, s: number, ln: number, col: number, title?: boolean) => {
  const g = geo(s, title);
  return {x: x + g.padL + col * g.cw, y: y + g.padT + (ln - 1) * g.lh, lh: g.lh, cw: g.cw};
};
/** Height of a PCode panel of n lines. */
export const pcH = (s: number, n: number, title?: boolean) => {
  const g = geo(s, title);
  return g.padT + n * g.lh + s * 0.5;
};

/**
 * The code panel. Lines keep fixed slots (they fade in and out, they never close up), so any column of
 * any line can be found with pcXY. gold: spans lit as solver-visible terms. u: underlines (red carets,
 * or squiggles). ok/bad: a verdict mark in the gutter. tw: the line types itself in from `at`.
 */
export const PCode: React.FC<{x: number; y: number; w: number; s?: number; lines: PL[]; at?: K; out?: K; title?: string; o?: number; border?: string; bg?: string; h?: number; style?: React.CSSProperties}> =
  ({x, y, w, s = 26, lines, at = 0, out, title, o = 1, border = C.line, bg = '#111318', h, style}) => {
    const S = useS();
    const g = geo(s, !!title);
    const show = S.on(at) ? S.ease(at, 14) : 0;
    const gone = out === undefined ? 0 : S.lin(out, 10);
    if (show <= 0 || gone >= 1) return null;
    const H = h ?? pcH(s, lines.length, !!title);
    return (
      <div style={{position: 'absolute', left: x, top: y + (1 - show) * 30, width: w, height: H, opacity: show * (1 - gone) * o, ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: bg, border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
        {title ? <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: s * 1.5 - 2, ...txt(s * 0.7, 700, C.dim, true), lineHeight: `${s * 1.5 - 2}px`, paddingLeft: s * 0.8, borderBottom: `1px solid ${C.line}`, background: C.panel, borderRadius: '16px 16px 0 0'}}>{title}</div> : null}
        {lines.map((ln, i) => {
          if (ln.at !== undefined && !S.on(ln.at)) return null;
          const fin = ln.at === undefined ? 1 : S.lin(ln.at, ln.tw ? 1 : 10);
          const fout = ln.out === undefined ? 0 : S.lin(ln.out, 10);
          if (fout >= 1) return null;
          const dm = (ln.dim === undefined ? 1 : 1 - 0.62 * S.lin(ln.dim, 10) * (ln.undim === undefined ? 1 : 1 - S.lin(ln.undim, 10)));
          const top = g.padT + (ln.row ?? i) * g.lh;
          const n = ln.tw && ln.at !== undefined ? Math.round(ln.t.length * S.lin(ln.at, Math.max(10, ln.t.length * 0.9))) : ln.t.length;
          const vis = ln.t.slice(0, n);
          const left = g.padL + (ln.dx || 0);
          return (
            <div key={i} style={{position: 'absolute', left: 0, top, width: '100%', height: g.lh, opacity: fin * (1 - fout) * dm * (ln.o ?? 1)}}>
              {ln.m ? <div style={{position: 'absolute', left: s * 0.32, top: g.lh * 0.12, width: s * 0.22, height: g.lh * 0.76, borderRadius: 3, background: MODE[ln.m]}} /> : null}
              <div style={{position: 'absolute', left, top: 0, fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: ln.c || C.text}}>
                {ln.c ? vis : paintRust(vis || ' ', i)}
              </div>
              {(ln.gold || []).map((sp, j) => {
                if (!S.on(sp.at)) return null;
                const p = S.lin(sp.at, 8) * (sp.out === undefined ? 1 : 1 - S.lin(sp.out, 8));
                if (p <= 0 || sp.a >= n) return null;
                const col = sp.c || C.gold;
                return (
                  <div key={'g' + j} style={{position: 'absolute', left: left + sp.a * g.cw - 3, top: g.lh * 0.08, height: g.lh * 0.84, padding: '0 3px', borderRadius: 6, background: sp.solid ? col : '#111318', boxShadow: `0 0 0 2px ${rgba(col, 0.75 * p)}, 0 0 18px ${rgba(col, 0.35 * p)}`, opacity: p}}>
                    <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${g.lh * 0.84}px`, whiteSpace: 'pre', color: sp.solid ? C.bg : col, fontWeight: 700}}>{ln.t.slice(sp.a, Math.min(sp.b, n))}</div>
                  </div>
                );
              })}
              {(ln.u || []).map((u, j) => {
                if (!S.on(u.at) || (u.out !== undefined && S.on(u.out))) return null;
                const p = S.ease(u.at, 10);
                const x0 = left + u.a * g.cw, ww = (u.b - u.a) * g.cw * p, col = u.c || M.bad;
                return u.wave
                  ? <svg key={'u' + j} style={{position: 'absolute', left: x0, top: g.lh * 0.84, overflow: 'visible'}} width={Math.max(1, ww)} height={8}><path d={`M0,4 ${Array.from({length: Math.ceil(ww / 8)}, (_, q) => `Q${q * 8 + 2},${q % 2 ? 8 : 0} ${q * 8 + 4},4 T${q * 8 + 8},4`).join(' ')}`} fill="none" stroke={col} strokeWidth={2.5} /></svg>
                  : <div key={'u' + j} style={{position: 'absolute', left: x0, top: g.lh * 0.88, width: ww, height: 4, borderRadius: 2, background: col}} />;
              })}
              {ln.strike !== undefined && S.on(ln.strike) ? <div style={{position: 'absolute', left: left - 6, top: g.lh * 0.5 - 2, width: (ln.t.length * g.cw + 12) * S.ease(ln.strike, 12), height: 4, borderRadius: 2, background: M.bad}} /> : null}
              {ln.ok !== undefined && S.on(ln.ok) && !(ln.vout !== undefined && S.on(ln.vout)) ? <Mark x={s * 0.62} y={(g.lh - s * 1.05) / 2} s={s * 1.05} kind="ok" at={ln.ok} /> : null}
              {ln.bad !== undefined && S.on(ln.bad) && !(ln.vout !== undefined && S.on(ln.vout)) ? <Mark x={s * 0.62} y={(g.lh - s * 1.05) / 2} s={s * 1.05} kind="bad" at={ln.bad} /> : null}
            </div>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- the trigger stamp
/** Renders a stamp face: '?' becomes a slot (or the value given for it). */
const Face: React.FC<{t: string; s: number; val?: string | null; slotGlow?: number}> = ({t, s, val, slotGlow = 0}) => {
  const parts = t.split('?');
  return (
    <span style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.gold, whiteSpace: 'pre'}}>
      {parts.map((p, i) => (
        <React.Fragment key={i}>
          {p}
          {i < parts.length - 1 ? (
            <span style={{display: 'inline-block', minWidth: s * 0.9, textAlign: 'center', margin: `0 ${s * 0.08}px`, borderRadius: s * 0.2, border: `2px dashed ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.12 + 0.4 * slotGlow), color: val ? C.bg : C.gold, lineHeight: 1.1, boxShadow: slotGlow ? `0 0 ${20 * slotGlow}px ${C.gold}` : undefined, ...(val ? {background: C.gold} : {})}}>{val || '?'}</span>
          ) : null}
        </React.Fragment>
      ))}
    </span>
  );
};
/**
 * The trigger stamp, drawn with its face's bottom-centre at (x, y): a knob, a neck, a block and a gold
 * face. faces: one or more faces side by side under one handle. vals: what each face's slot shows.
 */
export const Stamp: React.FC<{x: number; y: number; faces: string[]; s?: number; o?: number; vals?: (string | null)[]; rot?: number; scale?: number; slotGlow?: number; ink?: number; dim?: boolean}> =
  ({x, y, faces, s = 30, o = 1, vals = [], rot = 0, scale = 1, slotGlow = 0, ink = 0, dim}) => {
    if (o <= 0) return null;
    const col = dim ? C.slate : C.gold;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translate(-50%, -100%) rotate(${rot}deg) scale(${scale})`, transformOrigin: '50% 100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{width: s * 1.5, height: s * 1.1, borderRadius: '50% 50% 40% 40%', background: `linear-gradient(180deg, ${rgba(col, 0.95)}, ${rgba(col, 0.6)})`, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}} />
        <div style={{width: s * 0.6, height: s * 0.9, background: rgba(col, 0.55), borderLeft: `2px solid ${rgba(col, 0.9)}`, borderRight: `2px solid ${rgba(col, 0.9)}`}} />
        <div style={{display: 'flex', gap: s * 0.5, alignItems: 'flex-end', padding: `${s * 0.25}px ${s * 0.35}px 0`, borderRadius: `${s * 0.3}px ${s * 0.3}px 0 0`, background: `linear-gradient(180deg, #5a4524, #3a2d18)`, border: `2px solid ${rgba(col, 0.6)}`, borderBottom: 'none'}}>
          {faces.map((f, i) => (
            <div key={i} style={{padding: `${s * 0.22}px ${s * 0.4}px`, borderRadius: s * 0.18, background: '#1a1408', border: `3px solid ${col}`, boxShadow: ink ? `0 ${6 * ink}px ${22 * ink}px ${rgba(C.gold, 0.6 * ink)}` : '0 4px 10px rgba(0,0,0,0.5)'}}>
              <Face t={f} s={s} val={vals[i]} slotGlow={slotGlow} />
            </div>
          ))}
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- facts ledge and cards
/** The facts ledge: an open shelf (a board with a lip and two brackets). Cards stand on y. */
export const Ledge: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 40, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 14, borderRadius: 4, background: 'linear-gradient(180deg, #4a5060, #343947)', boxShadow: '0 8px 16px rgba(0,0,0,0.5)', borderTop: `2px solid ${rgba(C.slate, 0.8)}`}} />
    {[0.12, 0.88].map(f => <div key={f} style={{position: 'absolute', left: w * f - 6, top: 14, width: 12, height: 26, background: '#2c3039', clipPath: 'polygon(0 0, 100% 0, 100% 100%)'}} />)}
  </div>
);
/** An instance card (one fact, on one line). circ: column ranges circled (the variable's value). */
export const Inst: React.FC<{x: number; y: number; t: string; s?: number; o?: number; circ?: [number, number][]; c?: string; rot?: number; scale?: number; anchor?: 'tl' | 'bc'; glow?: string; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, t, s = 24, o = 1, circ = [], c = C.line, rot = 0, scale = 1, anchor = 'tl', glow, style, children}) => {
    if (o <= 0) return null;
    const cw = s * 0.6;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `${anchor === 'bc' ? 'translate(-50%, -100%) ' : ''}rotate(${rot}deg) scale(${scale})`, transformOrigin: anchor === 'bc' ? '50% 100%' : '0 0', padding: `${s * 0.45}px ${s * 0.7}px`, borderRadius: 10, background: 'linear-gradient(180deg, #2b303b, #22262f)', border: `2px solid ${c}`, boxShadow: glow ? `0 0 24px ${rgba(glow, 0.5)}, 0 10px 24px rgba(0,0,0,0.5)` : '0 10px 24px rgba(0,0,0,0.5)', whiteSpace: 'nowrap', ...style}}>
        <div style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: 1.3, whiteSpace: 'pre', color: C.text}}>
          {paintRust(t, 'i')}
          {circ.map(([a, b], i) => <div key={i} style={{position: 'absolute', left: a * cw - 6, top: -4, width: (b - a) * cw + 12, height: s * 1.3 + 8, borderRadius: 999, border: `2.5px solid ${C.text}`}} />)}
        </div>
        {children}
      </div>
    );
  };

// ---------------------------------------------------------------- cell row and bars
export type CellSt = {bg?: string; bd?: string; o?: number; txt?: React.ReactNode; tc?: string; lift?: number; label?: string; lc?: string; dash?: boolean};
/** The cell row: n cells s[0] … from (x, y), each cw wide. cell(i) styles one cell. */
export const Cells: React.FC<{x: number; y: number; n: number; cw?: number; h?: number; gap?: number; name?: string; first?: number; cell?: (i: number) => CellSt; o?: number; ls?: number}> =
  ({x, y, n, cw = 96, h = 72, gap = 8, name = 's', first = 0, cell = () => ({}), o = 1, ls = 22}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {Array.from({length: n}, (_, k) => {
        const i = k + first;
        const st = cell(i);
        if (st.o === 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: k * (cw + gap), top: -(st.lift || 0), width: cw, height: h, opacity: st.o ?? 1}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: st.bg || C.panel2, border: `2.5px ${st.dash ? 'dashed' : 'solid'} ${st.bd || C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, st.tc || C.text, true)}}>{st.txt}</div>
            <div style={{position: 'absolute', left: -20, right: -20, top: h + 6, textAlign: 'center', ...txt(ls, 500, st.lc || C.dim, true)}}>{st.label ?? `${name}[${i}]`}</div>
          </div>
        );
      })}
    </div>
  );
/** The cell row as bars: heights are values; bottoms on baseY. */
export const Bars: React.FC<{x: number; y: number; vals: number[]; bw?: number; gap?: number; k?: number; name?: string; bar?: (i: number) => {c?: string; o?: number; dx?: number; label?: string; h?: number}; o?: number; labels?: boolean; vlab?: boolean}> =
  ({x, y, vals, bw = 70, gap = 18, k = 4, name = 'v', bar = () => ({}), o = 1, labels = true, vlab = true}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {vals.map((v, i) => {
        const b = bar(i);
        const hh = b.h ?? v * k;
        return (
          <div key={i} style={{position: 'absolute', left: i * (bw + gap) + (b.dx || 0), top: -hh, width: bw, height: hh, opacity: b.o ?? 1}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: '8px 8px 2px 2px', background: `linear-gradient(180deg, ${rgba(b.c || C.blue, 0.75)}, ${rgba(b.c || C.blue, 0.35)})`, border: `2px solid ${rgba(b.c || C.blue, 0.9)}`}} />
            {vlab ? <div style={{position: 'absolute', left: -10, right: -10, top: -32, textAlign: 'center', ...txt(22, 700, C.text, true)}}>{v}</div> : null}
            {labels ? <div style={{position: 'absolute', left: -20, right: -20, top: hh + 8, textAlign: 'center', ...txt(22, 500, C.dim, true)}}>{b.label ?? `${name}[${i}]`}</div> : null}
          </div>
        );
      })}
    </div>
  );

// ---------------------------------------------------------------- the Z3 machine with its budget
/** The Z3 machine with a budget bar under it (budget 0..1) and an optional "?" badge (amber or red). */
export const Machine: React.FC<{x: number; y: number; s?: number; at?: K; out?: K; budget?: number; q?: string | null; busy?: [K, K]; o?: number; blinkSlow?: boolean}> =
  ({x, y, s = 1, at = 0, out, budget, q, busy, o = 1, blinkSlow}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const p = S.lin(at, 10) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
    if (p <= 0) return null;
    const W = 260 * s;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: p, pointerEvents: 'none'}}>
        <Z3 x={x} y={y} s={s} busy={busy} />
        {blinkSlow ? <div style={{position: 'absolute', left: x + W / 2 - 9 * s, top: y + 14 * s + 200 * s * 0.86 - 18 * s, width: 18 * s, height: 18 * s, borderRadius: 99, background: Math.floor(S.f / 20) % 2 ? C.amber : '#262a33', boxShadow: Math.floor(S.f / 20) % 2 ? `0 0 ${14 * s}px ${C.amber}` : undefined}} /> : null}
        {budget !== undefined ? (
          <div style={{position: 'absolute', left: x, top: y + 228 * s, width: W}}>
            <div style={{...txt(20 * Math.max(1, s), 700, C.slate), letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4}}>budget</div>
            <div style={{width: W, height: 16 * s, borderRadius: 8, background: '#262a33', border: `2px solid ${C.slate}`, overflow: 'hidden'}}>
              <div style={{width: `${clamp01(budget) * 100}%`, height: '100%', background: budget < 0.15 ? C.red : C.slate}} />
            </div>
          </div>
        ) : null}
        {q ? (
          <div style={{position: 'absolute', left: x + W - 30 * s, top: y - 10 * s, width: 64 * s, height: 64 * s, borderRadius: 99, background: rgba(q, 0.18), border: `4px solid ${q}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44 * s, 800, q)}}>?</div>
        ) : null}
      </div>
    );
  };

// ---------------------------------------------------------------- small pieces
/** A caption: plain text placed absolutely that fades in on a key (and out on another). */
export const Cap: React.FC<{x: number; y: number; at: K; out?: K; s?: number; c?: string; w?: number; center?: boolean; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at, out, s = 28, c = C.text, w, center, mono, wt = 600, style, children}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const p = S.lin(at, 12) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: center && w ? x - w / 2 : x, top: y + (1 - S.ease(at, 14)) * 16, width: w, opacity: p, textAlign: center ? 'center' : undefined, ...txt(s, wt, c, mono), ...style}}>{children}</div>;
  };
/** A gold "?" badge. */
export const QBadge: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 60, o = 1, c = C.gold}) => o > 0 ? (
  <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: 99, background: rgba(c, 0.16), border: `3px solid ${c}`, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s * 0.66, 800, c)}}>?</div>
) : null;
/** A round token with a label (a value, or a witness). */
export const Token: React.FC<{x: number; y: number; t: React.ReactNode; s?: number; c?: string; o?: number; r?: number; fill?: boolean}> = ({x, y, t, s = 30, c = C.text, o = 1, r = 40, fill}) => o > 0 ? (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: 99, opacity: o, background: fill ? c : '#22262f', border: `3px solid ${c}`, boxShadow: '0 8px 18px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 700, fill ? C.bg : c, true)}}>{t}</div>
) : null;
/** The results line, placed, fading in on a key. */
export const ResLine: React.FC<{x: number; y: number; at: K; out?: K; v: number; e: number; s?: number}> = ({x, y, at, out, v, e, s = 24}) => {
  const S = useS();
  if (!S.on(at) || (out !== undefined && S.on(out))) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 10), fontFamily: MONO, fontSize: s, whiteSpace: 'pre'}}>
      <span style={{color: C.dim}}>verification results:: </span>
      <span style={{color: e ? M.bad : M.ok, fontWeight: 700}}>{v} verified, {e} errors</span>
    </div>
  );
};
/** Interpolates a value across a list of [key, value] stops (keys in order). */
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
export {interpolate, CL};

// ---------------------------------------------------------------- a line built from moving pieces
export type Seg = {t: string; col: number; o?: number; c?: string; dy?: number};
/** One code line drawn as separately placed pieces, so a piece can slide along the line or fade. */
export const SegLine: React.FC<{x: number; y: number; s?: number; segs: Seg[]; lh?: number}> = ({x, y, s = 26, segs, lh}) => {
  const cw = s * 0.6, L = lh ?? Math.round(s * 1.5);
  return (
    <>
      {segs.map((g, i) => (g.o ?? 1) > 0 ? (
        <div key={i} style={{position: 'absolute', left: x + g.col * cw, top: y + (g.dy || 0), opacity: g.o ?? 1, fontFamily: MONO, fontSize: s, lineHeight: `${L}px`, whiteSpace: 'pre', color: g.c || C.text, fontWeight: g.c === C.gold ? 700 : undefined}}>
          {g.c ? g.t : paintRust(g.t, 'sg' + i)}
        </div>
      ) : null)}
    </>
  );
};
/** A dashed empty slot (where a card would come out). */
export const Slot: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string}> = ({x, y, w, h, o = 1, c = C.dim}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 10, border: `2.5px dashed ${c}`}} />
) : null;
