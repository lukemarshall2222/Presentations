// True but Unproved: this video's recurring elements (outline §0, Recurring elements):
// the Z3 machine with its intake and ledge, the cause strip, the side room, the Fibonacci strip,
// plus a code card with per-line extras (background tints, dashed trusted boxes, strikes) used by
// many scenes. The shared kit's Z3 has no ledge or side intake, so Mach is a local version of it.
import React from 'react';
import {interpolate} from 'remotion';
import {C, M, FONT, MONO, rgba, useS, In, CL} from './kit';
import {paintRust, Mark, Padlock} from './verus';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const tx = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});
export const mx = (s: number, c: string = C.text, w = 500): React.CSSProperties => ({fontFamily: MONO, fontSize: s, fontWeight: w, color: c, whiteSpace: 'pre'});
export const PENCIL = '#c3c7cf';

/** An absolutely placed block, colour set (no bare black text). */
export const Abs: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, color: C.text, fontFamily: FONT, ...style}}>{children}</div>
);

/** A text label that fades in on a key (and out on another). */
export const Lbl: React.FC<{x: number; y: number; at?: K; out?: K; s?: number; c?: string; w?: number; mono?: boolean; italic?: boolean; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, out, s = 28, c = C.text, w = 600, mono, italic, center, width, style, children}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const o = S.lin(at, 10) * (out === undefined ? 1 : 1 - S.lin(out, 8));
    if (o <= 0) return null;
    return <div style={{position: 'absolute', left: center && width ? x - width / 2 : x, top: y, width, textAlign: center ? 'center' : undefined, opacity: o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, fontStyle: italic ? 'italic' : undefined, whiteSpace: mono ? 'pre' : undefined, lineHeight: 1.25, ...style}}>{children}</div>;
  };

/** Pencil-grey handwriting for worked-by-hand notes. */
export const Hand: React.FC<{x: number; y: number; at?: K; s?: number; children?: React.ReactNode; c?: string}> = ({x, y, at = 0, s = 32, c = PENCIL, children}) => (
  <Lbl x={x} y={y} at={at} s={s} c={c} w={500} italic>{children}</Lbl>
);

/** A token: a small mono chip, e.g. a fact on the ledge. */
export const Tok: React.FC<{c?: string; s?: number; dash?: boolean; solid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 24, dash, solid, style, children}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: s, fontWeight: 700, color: solid ? C.bg : c, background: solid ? c : rgba(c, 0.16), border: `2px ${dash ? 'dashed' : 'solid'} ${c}`, borderRadius: 8, padding: `${s * 0.18}px ${s * 0.45}px`, whiteSpace: 'pre', lineHeight: 1.2, ...style}}>{children}</span>
);

// ---------------------------------------------------------------- code card with per-line extras
export type L2 = {
  t: string; m?: 'e' | 's' | 'p' | 't' | ''; at?: K; out?: K; c?: string; dim?: K;
  bg?: string; bgAt?: K; bgOut?: K;        // a tinted line background from bgAt
  tr?: boolean; trAt?: K;                  // an orange dashed "trusted" box with a padlock
  strike?: K; strikeC?: string;            // a strike-through drawn on a key
  hl?: boolean;                            // a gold left rule
  pin?: K;                                 // a small pin in the gutter, on a key
  node?: React.ReactNode;                  // anything drawn over the line (line coordinates)
};
const MODEC: Record<string, string> = {e: M.ex, s: M.sp, p: M.pf, t: M.tr};
export const lineTop = (y: number, s: number, i: number) => y + 2 + s * 0.5 + i * s * 1.45;
/** A code card like the kit's CodeCard, with line tints, trusted boxes and strikes. Lines with `at`
    open their height as they arrive, `out` lines close up. lineTop(y, s, i) is line i's top when every
    earlier line is shown. */
export const Code: React.FC<{x: number; y: number; w: number; s?: number; lines: (string | L2)[]; at?: K; d?: number; out?: K; gut?: boolean; border?: string; from?: any; style?: React.CSSProperties; children?: React.ReactNode; op?: number}> =
  ({x, y, w, s = 26, lines, at = 0, d = 0, out, gut = true, border = C.line, from = 'up', style, children, op = 1}) => {
    const S = useS();
    const L = lines.map(l => (typeof l === 'string' ? {t: l} : l)) as L2[];
    const lh = s * 1.45, cw = s * 0.6, padL = gut ? s * 1.1 : s * 0.8;
    return (
      <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: '#111318', border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', position: 'relative', opacity: op, ...style}}>
          <div style={{padding: `${s * 0.5}px 0`, position: 'relative'}}>
            {L.map((ln, i) => {
              const show = ln.at === undefined ? 1 : S.ease(ln.at, 12);
              const gone = ln.out === undefined ? 0 : S.ease(ln.out, 16);
              const hgt = lh * show * (1 - gone);
              if (hgt < 0.5) return null;
              const dm = ln.dim === undefined ? 1 : 1 - 0.6 * S.lin(ln.dim, 10);
              const bgp = ln.bg ? (ln.bgAt === undefined ? 1 : S.lin(ln.bgAt, 10)) * (ln.bgOut === undefined ? 1 : 1 - S.lin(ln.bgOut, 10)) : 0;
              const trp = ln.tr ? (ln.trAt === undefined ? 1 : S.lin(ln.trAt, 10)) : 0;
              const len = ln.t.length, ind = ln.t.length - ln.t.trimStart().length;
              const stp = ln.strike === undefined ? 0 : S.ease(ln.strike, 12);
              return (
                <div key={i} style={{position: 'relative', height: hgt, overflow: 'hidden', opacity: show * (1 - gone) * dm, background: bgp ? rgba(ln.bg!, 0.2 * bgp) : undefined}}>
                  {gut && ln.m ? <div style={{position: 'absolute', left: s * 0.35, top: lh * 0.12, width: s * 0.22, height: lh * 0.76, borderRadius: 3, background: MODEC[ln.m]}} /> : null}
                  {ln.hl ? <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: C.gold}} /> : null}
                  {trp ? <div style={{position: 'absolute', left: padL + ind * cw - 8, top: 3, width: (len - ind) * cw + 16, height: lh - 6, border: `2px dashed ${M.tr}`, borderRadius: 6, background: rgba(M.tr, 0.1), opacity: trp, boxSizing: 'border-box'}} /> : null}
                  <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: ln.c || C.text, paddingLeft: padL}}>
                    {ln.c ? ln.t || ' ' : paintRust(ln.t || ' ', i)}
                  </div>
                  {ln.pin !== undefined && S.on(ln.pin) ? <svg width={22} height={lh} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin(ln.pin, 8)}}><line x1={11} y1={lh * 0.45} x2={11} y2={lh * 0.85} stroke={C.dim} strokeWidth={3} /><circle cx={11} cy={lh * 0.36} r={8} fill={M.bad} /></svg> : null}
                  {ln.node}
                  {stp ? <div style={{position: 'absolute', left: padL + ind * cw - 4, top: lh / 2 - 2, width: ((len - ind) * cw + 8) * stp, height: 4, borderRadius: 2, background: ln.strikeC || M.bad}} /> : null}
                </div>
              );
            })}
          </div>
          {children}
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the Z3 machine, intake and ledge
export type Ledge = {t: string; at?: K; out?: K; c?: string; dash?: boolean; ghost?: boolean; o?: number};
/** The slate Z3 machine (recurring element 1): an intake slot on its left, a narrow ledge on its right
    where proved or assumed facts sit as tokens, stacked upward. */
export const Mach: React.FC<{x: number; y: number; s?: number; at?: K; out?: K; label?: string; busy?: [K, K]; ledge?: Ledge[]; ledgeW?: number; verdict?: {at: K; kind: 'ok' | 'bad' | 'q'; label?: string; out?: K}; glow?: number; from?: any; tokS?: number}> =
  ({x, y, s = 1, at = 0, out, label = 'Z3', busy, ledge = [], ledgeW = 320, verdict, glow = 0, from = 'pop', tokS = 22}) => {
    const S = useS();
    const W = 240 * s, Hh = 180 * s;
    const running = busy ? S.on(busy[0]) && !S.on(busy[1]) : false;
    const blink = running ? Math.floor(S.f / 5) % 3 : -1;
    const ly = Hh * 0.62;
    const shown = ledge.filter(t => (t.at === undefined || S.on(t.at)) && (t.out === undefined || S.lin(t.out, 10) < 1));
    return (
      <In at={at} out={out} x={x} y={y} w={W} h={Hh} from={from}>
        {/* intake slot on the left */}
        <div style={{position: 'absolute', left: -16 * s, top: Hh * 0.28, width: 26 * s, height: Hh * 0.44, borderRadius: 6 * s, background: '#0b0c10', border: `3px solid ${M.z}`, boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(C.gold, 0.8 * glow)}` : undefined}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: Hh, borderRadius: 22 * s, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${M.z}`, boxShadow: '0 20px 50px rgba(0,0,0,0.55)', boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: Hh * 0.18, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 60 * s, color: '#e9ecf2', letterSpacing: 4}}>{label}</div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: Hh * 0.13, display: 'flex', justifyContent: 'center', gap: 16 * s}}>
            {[0, 1, 2].map(i => <div key={i} style={{width: 18 * s, height: 18 * s, borderRadius: 99, background: blink === i ? C.amber : '#262a33', boxShadow: blink === i ? `0 0 ${14 * s}px ${C.amber}` : undefined}} />)}
          </div>
        </div>
        {/* the ledge on the right */}
        {ledgeW > 0 ? <div style={{position: 'absolute', left: W - 4, top: ly, width: ledgeW * s, height: 9 * s, borderRadius: 3, background: M.z, boxShadow: '0 6px 10px rgba(0,0,0,0.5)'}} /> : null}
        <div style={{position: 'absolute', left: W + 10 * s, bottom: Hh - ly + 2, display: 'flex', flexDirection: 'column-reverse', alignItems: 'flex-start', gap: 6}}>
          {shown.map((t, i) => {
            const p = t.at === undefined ? 1 : S.sp(t.at);
            const o = (t.out === undefined ? 1 : 1 - S.lin(t.out, 10)) * (t.o ?? 1);
            return (
              <div key={i} style={{opacity: Math.min(1, p * 1.5) * o, transform: `translateY(${(1 - p) * -30}px)`}}>
                {t.ghost ? <span style={{display: 'inline-block', fontFamily: MONO, fontSize: tokS, color: 'transparent', border: `2px dashed ${rgba(C.dim, 0.8)}`, borderRadius: 8, padding: `${tokS * 0.18}px ${tokS * 0.45}px`, whiteSpace: 'pre', lineHeight: 1.2}}>{t.t}</span>
                  : <Tok c={t.c || C.teal} s={tokS} dash={t.dash}>{t.t}</Tok>}
              </div>
            );
          })}
        </div>
        {verdict && S.on(verdict.at) && (verdict.out === undefined || !S.on(verdict.out)) ? <Mark x={W / 2 - 30 * s} y={Hh + 14 * s} s={60 * s} kind={verdict.kind} at={verdict.at} label={verdict.label} /> : null}
      </In>
    );
  };

// ---------------------------------------------------------------- the cause strip
export const CAUSES = ['wrong claim', 'quantifiers', 'hidden bodies', 'induction', 'collections', 'arithmetic', 'too slow'];
export const STRIP_Y = 962, STRIP_H = 46;
export const stripX = (i: number) => 100 + i * ((1720 - 6 * 12) / 7 + 12);
export const STRIP_W = (1720 - 6 * 12) / 7;
/** The seven usual causes as a thin strip along the bottom (recurring element 2). lit: tiles lit from
    the start; litAt: tiles that light on a key. */
export const Strip: React.FC<{lit?: string[]; litAt?: Record<string, K>; at?: K; o?: number; y?: number}> = ({lit = [], litAt = {}, at, o = 1, y = STRIP_Y}) => {
  const S = useS();
  const a = at === undefined ? 1 : S.lin(at, 12);
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 1920, height: STRIP_H, opacity: a * o}}>
      {CAUSES.map((c, i) => {
        const k = litAt[c];
        const p = lit.includes(c) ? 1 : k !== undefined ? S.lin(k, 10) : 0;
        return (
          <div key={c} style={{position: 'absolute', left: stripX(i), top: 0, width: STRIP_W, height: STRIP_H, boxSizing: 'border-box', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: p ? rgba(C.gold, 0.2 * p) : rgba(C.panel, 0.9), border: `2px solid ${p ? rgba(C.gold, 0.4 + 0.6 * p) : C.line}`,
            fontFamily: FONT, fontSize: 24, fontWeight: 700, color: interpolateC(p)}}>{c}</div>
        );
      })}
    </div>
  );
};
const interpolateC = (p: number) => (p > 0.5 ? C.gold : '#7d8391');

// ---------------------------------------------------------------- the side room
/** The side room (recurring element 3): a sealed room with a door in its left wall and its own machine
    inside, a specialist's separate query. door 0 shut .. 1 open; light 0 .. 1. children are placed in
    room coordinates. */
export const Room: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; at?: K; door?: number; light?: number; draw?: number; mach?: boolean; hum?: number; children?: React.ReactNode; doorRing?: number}> =
  ({x, y, w = 420, h = 320, label = 'nonlinear', at = 0, door = 0, light = 0, draw = 1, mach = true, hum = 0, children, doorRing = 0}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const dy0 = h * 0.36, dh = h * 0.46;
    const per = 2 * (w + h);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
        <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <rect x={0} y={0} width={w} height={h} rx={10} fill={rgba(C.panel, 0.92 * draw)} />
          {light > 0 ? <rect x={6} y={6} width={w - 12} height={h - 12} rx={8} fill={rgba(C.amber, 0.07 * light)} /> : null}
          <path d={`M0,${dy0} V0 H${w} V${h} H0 V${dy0 + dh}`} fill="none" stroke={M.z} strokeWidth={8} strokeLinejoin="round" strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - draw)} />
          {/* the door, hinged at its top */}
          <line x1={0} y1={dy0} x2={-Math.sin(door * 1.2) * dh} y2={dy0 + Math.cos(door * 1.2) * dh} stroke={C.gold} strokeWidth={8} strokeLinecap="round" opacity={draw} />
          {doorRing > 0 ? <rect x={-14} y={dy0 - 10} width={28} height={dh + 20} rx={10} fill="none" stroke={C.gold} strokeWidth={3} opacity={doorRing} /> : null}
          {/* the light */}
          <circle cx={w / 2} cy={20} r={11} fill={light > 0 ? C.amber : '#2a2e37'} stroke={M.z} strokeWidth={2} opacity={draw} />
          {light > 0 ? <circle cx={w / 2} cy={20} r={30} fill={rgba(C.amber, 0.25 * light)} /> : null}
        </svg>
        {mach ? (
          <div style={{position: 'absolute', left: w - 170, top: h - 118, width: 150, height: 98, borderRadius: 14, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${M.z}`, boxSizing: 'border-box', opacity: draw, boxShadow: hum ? `0 0 ${30 * hum}px ${rgba(C.amber, 0.7 * hum)}` : undefined}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#e9ecf2'}}>{label}</div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 12, display: 'flex', justifyContent: 'center', gap: 10}}>
              {[0, 1, 2].map(i => <div key={i} style={{width: 11, height: 11, borderRadius: 99, background: light > 0.5 ? rgba(C.amber, 0.8) : '#262a33'}} />)}
            </div>
          </div>
        ) : null}
        {children}
      </div>
    );
  };

// ---------------------------------------------------------------- the Fibonacci strip
export const FIBS = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
/** The Fibonacci strip (recurring element 4): cells under a lilac `fib` label. cellAt(i) gives each
    cell's arrival key; col(i) overrides a cell's colour. */
export const FibStrip: React.FC<{x: number; y: number; cw?: number; ch?: number; n?: number; at?: K; cellAt?: (i: number) => K | undefined; col?: (i: number) => string | undefined; label?: boolean; ell?: boolean; s?: number; gap?: number}> =
  ({x, y, cw = 84, ch = 64, n = 8, at = 0, cellAt, col, label = true, ell = true, s = 30, gap = 8}) => {
    const S = useS();
    if (!S.on(at)) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 12)}}>
        {label ? <div style={{position: 'absolute', left: -96, top: ch / 2 - 20, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet}}>fib</div> : null}
        {Array.from({length: n}, (_, i) => {
          const k = cellAt ? cellAt(i) : undefined;
          if (k !== undefined && !S.on(k)) return null;
          const p = k === undefined ? 1 : S.sp(k);
          const c = (col && col(i)) || C.violet;
          return (
            <div key={i} style={{position: 'absolute', left: i * (cw + gap), top: 0, width: cw, height: ch, boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c === C.violet ? C.text : c, opacity: Math.min(1, p * 1.5), transform: `scale(${0.6 + 0.4 * p})`}}>{FIBS[i]}</div>
          );
        })}
        {ell ? <div style={{position: 'absolute', left: n * (cw + gap) + 4, top: ch / 2 - 22, fontFamily: MONO, fontSize: 32, color: C.dim}}>…</div> : null}
      </div>
    );
  };
export const fibX = (x: number, i: number, cw = 84, gap = 8) => x + i * (cw + gap) + cw / 2;

// ---------------------------------------------------------------- a set cloud
export const blob = (cx: number, cy: number, rx: number, ry: number, seed = 1) => {
  const n = 10, pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 1 + 0.07 * Math.sin(i * 2.3 + seed) ;
    pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]);
  }
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (i === 0) d += `M${p1[0]},${p1[1]}`;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d + 'Z';
};

/** A horizontal check / cross / question verdict, inline. */
export const V: React.FC<{k: 'ok' | 'bad' | 'q'; s?: number}> = ({k, s = 30}) => (
  <span style={{fontFamily: FONT, fontWeight: 800, fontSize: s, color: k === 'ok' ? M.ok : k === 'bad' ? M.bad : M.q}}>{k === 'ok' ? '✓' : k === 'bad' ? '✗' : '?'}</span>
);

export {Padlock, interpolate, CL};
