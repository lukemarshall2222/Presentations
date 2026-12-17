// This video's pieces: the term renderer (mono cells, so any character can be found), the type badge with its
// shaped socket and plug, the context shelf and its tags, binding wires, the three cards and their rule cards,
// the Trouble Card, flags with poles, crates, captions and small marks. Everything takes keys for useS().
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, CL, interpolate} from './kit';

type K = string | number;
export {interpolate, CL};

/** Mono stack: JetBrains Mono, then Menlo for the arrows and turnstiles the web subsets lack. */
export const MF = `${MONO}, Menlo, monospace`;
export const CW = 0.6; // a mono cell, in em
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MF : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25});

/** Opacity for something that fades in on one key and (optionally) out on another. */
export const useFade = () => {
  const S = useS();
  return (a: K, b?: K, dur = 12) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined ? 1 : 1 - S.lin(b, dur));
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
/** A short horizontal shake (a jam), in px, starting at a key. */
export const useShake = () => {
  const S = useS();
  return (k: K, amp = 14, dur = 16) => {
    if (!S.on(k)) return 0;
    const t = S.f - S.at(k);
    if (t > dur) return 0;
    return Math.sin(t * 1.9) * amp * (1 - t / dur);
  };
};

// ---------------------------------------------------------------- terms
const TYVAR = new Set(['α', 'β', 'γ', 'δ', 'A', 'B', 'C', 'D', 'E', 'F']);
export type Cell = {ch: string; c: string; it?: boolean; sub?: boolean};
/** Colours a term, judgement or type by the video's code: binders blue, types lilac (type variables italic),
    the β of →β / ↠β / =β and the α of =α as plain subscripts, everything else paper. */
export const paint = (t: string, o: {ty?: boolean; base?: string; gold?: boolean} = {}): Cell[] => {
  const base = o.base ?? C.paper;
  const chars = Array.from(t);
  const out: Cell[] = [];
  let ty = !!o.ty, tyD = 0, depth = 0, bind = false;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i], prev = chars[i - 1];
    if (o.gold) { out.push({ch, c: C.gold, it: false}); continue; }
    if (ch === '(') depth++;
    if (ch === ')') { depth--; if (ty && !o.ty && depth < tyD) ty = false; }
    if (!o.ty && ty && (ch === ',' || ch === '⊢' || ch === '=' || ch === '⇒' || (ch === ' ' && chars[i + 1] === ' '))) ty = false;
    if (ch === 'λ') { bind = true; out.push({ch, c: C.blue}); continue; }
    if (ch === ':' && prev === ' ' && chars[i + 1] !== '=' && !o.ty) { ty = true; tyD = depth; const wasB = bind; bind = false; out.push({ch, c: wasB ? C.lilac : C.lilac}); continue; }
    if (ch === '.' && (bind || ty) && !o.ty) { bind = false; ty = false; out.push({ch, c: C.blue}); continue; }
    if (bind) { out.push({ch, c: C.blue}); continue; }
    if (!ty && (ch === 'β' || ch === 'α') && (prev === '→' || prev === '↠' || prev === '=')) { out.push({ch, c: base, sub: true}); continue; }
    if (ty) { out.push({ch, c: C.lilac, it: TYVAR.has(ch)}); continue; }
    out.push({ch, c: base});
  }
  return out;
};
export const len = (t: string) => Array.from(t).length;
/** Width in px of a term at size s. */
export const tw = (t: string, s: number) => len(t) * CW * s;
/** Index of the nth (0-based) occurrence of sub in t, in characters. */
export const ix = (t: string, sub: string, nth = 0) => {
  let from = 0, i = -1;
  for (let k = 0; k <= nth; k++) { i = t.indexOf(sub, from); if (i < 0) return -1; from = i + 1; }
  return len(t.slice(0, i));
};
/** Centre x (px, from the term's left edge) of character i. */
export const chx = (i: number, s: number) => (i + 0.5) * CW * s;

export type TmProps = {
  t: string; s?: number; x?: number; y?: number; anchor?: 'l' | 'c' | 'r'; ty?: boolean; gold?: boolean; base?: string; c?: string;
  hl?: [number, number, string][]; ul?: [number, number, string][]; show?: number; o?: number; w?: number; style?: React.CSSProperties;
  hide?: [number, number][]; strike?: number;
};
/** A term in mono cells. With x/y it is placed absolutely (anchor l/c/r); without, it is inline. */
export const Tm: React.FC<TmProps> = ({t, s = 40, x, y, anchor = 'l', ty, gold, base, c, hl = [], ul = [], show, o = 1, w = 500, style, hide = [], strike}) => {
  const cells = paint(t, {ty, gold, base});
  const n = cells.length;
  const W = n * CW * s;
  const abs = x !== undefined && y !== undefined;
  const left = abs ? (anchor === 'c' ? x! - W / 2 : anchor === 'r' ? x! - W : x!) : undefined;
  const vis = show === undefined ? n : Math.floor(show);
  return (
    <div style={{position: abs ? 'absolute' : 'relative', left, top: abs ? y : undefined, display: abs ? 'block' : 'inline-block', whiteSpace: 'pre', fontFamily: MF, fontSize: s, fontWeight: w, lineHeight: 1.2, height: s * 1.2, width: W, opacity: o, color: C.paper, ...style}}>
      {cells.map((cl, i) => {
        let col = c ?? cl.c;
        for (const [a, b, cc] of hl) if (i >= a && i < b) col = cc;
        const hidden = i >= vis || hide.some(([a, b]) => i >= a && i < b);
        return (
          <span key={i} style={{display: 'inline-block', width: CW * s, textAlign: 'center', color: col, fontStyle: cl.it ? 'italic' : 'normal', opacity: hidden ? 0 : 1,
            fontSize: cl.sub ? s * 0.62 : s, verticalAlign: cl.sub ? `-${s * 0.18}px` : undefined}}>{cl.ch}</span>
        );
      })}
      {ul.map(([a, b, cc], k) => <div key={'u' + k} style={{position: 'absolute', left: a * CW * s, width: (b - a) * CW * s, top: s * 1.18, height: Math.max(3, s * 0.08), borderRadius: 3, background: cc}} />)}
      {strike !== undefined && strike > 0 ? <div style={{position: 'absolute', left: -6, width: (W + 12) * strike, top: s * 0.62, height: 4, background: C.red, borderRadius: 2}} /> : null}
    </div>
  );
};

// ---------------------------------------------------------------- shapes, badges, sockets
export type Shape = 'circle' | 'tri' | 'sq' | 'dia' | 'round';
const SH: Record<string, Shape> = {'α': 'circle', 'β': 'tri', 'γ': 'sq', 'δ': 'dia'};
/** Split a type at its top-level arrow: [domain, codomain] or null for an atom. */
export const splitArrow = (t: string): [string, string] | null => {
  let d = 0;
  const ch = Array.from(t);
  for (let i = 0; i < ch.length; i++) {
    if (ch[i] === '(') d++;
    else if (ch[i] === ')') d--;
    else if (ch[i] === '→' && d === 0) return [ch.slice(0, i).join('').trim(), ch.slice(i + 1).join('').trim()];
  }
  return null;
};
export const shapeOf = (t: string): Shape => {
  const tt = t.trim();
  if (splitArrow(tt) || tt.startsWith('(')) return 'round';
  return SH[tt] ?? 'round';
};
/** One atom shape, filled (a plug) or hollow (a socket). */
export const ShapeG: React.FC<{k: Shape; x: number; y: number; r: number; fill?: string; stroke?: string; sw?: number; o?: number}> = ({k, x, y, r, fill = 'none', stroke = C.lilac, sw = 3, o = 1}) => {
  const p = {fill, stroke, strokeWidth: sw, opacity: o};
  if (k === 'circle') return <circle cx={x} cy={y} r={r} {...p} />;
  if (k === 'tri') return <polygon points={`${x},${y - r} ${x + r * 0.95},${y + r * 0.75} ${x - r * 0.95},${y + r * 0.75}`} {...p} strokeLinejoin="round" />;
  if (k === 'sq') return <rect x={x - r * 0.85} y={y - r * 0.85} width={r * 1.7} height={r * 1.7} rx={3} {...p} />;
  if (k === 'dia') return <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} {...p} strokeLinejoin="round" />;
  return <rect x={x - r * 0.75} y={y - r * 0.85} width={r * 1.5} height={r * 1.7} rx={r * 0.5} {...p} />;
};
/** An inline shape glyph (svg) of a given pixel size. */
export const ShapeI: React.FC<{k: Shape; s?: number; fill?: string; stroke?: string; style?: React.CSSProperties}> = ({k, s = 30, fill = 'none', stroke = C.lilac, style}) => (
  <svg width={s} height={s} style={{display: 'inline-block', verticalAlign: 'middle', overflow: 'visible', ...style}}><ShapeG k={k} x={s / 2} y={s / 2} r={s * 0.4} fill={fill} stroke={stroke} /></svg>
);

/** Badge width in px for a type at size s (with or without a socket / plug glyph). */
export const badgeW = (t: string, s = 30, end = false) => tw(t, s) + s * 1.1 + (end ? s * 1.15 : 0);
/** The type badge: a lilac pill holding a type. sock: a hollow socket on its left edge shaped like its domain;
    plug: a filled plug on its left edge shaped like the type. glow lights the socket. */
export const Badge: React.FC<{t: string; s?: number; sock?: boolean; plug?: boolean; c?: string; glow?: number; gold?: boolean; o?: number; style?: React.CSSProperties; x?: number; y?: number; anchor?: 'l' | 'c'; crack?: number; empty?: boolean}> =
  ({t, s = 30, sock, plug, c, glow = 0, gold, o = 1, style, x, y, anchor = 'l', crack = 0, empty}) => {
    const col = c ?? (gold ? C.gold : C.lilac);
    const sp = splitArrow(t);
    const k = sock ? (sp ? shapeOf(sp[0]) : 'round') : shapeOf(t);
    const end = !!(sock || plug);
    const W = badgeW(t, s, end), H = s * 1.55;
    const abs = x !== undefined && y !== undefined;
    return (
      <div style={{position: abs ? 'absolute' : 'relative', left: abs ? (anchor === 'c' ? x! - W / 2 : x) : undefined, top: abs ? y! - H / 2 : undefined, display: 'inline-flex', alignItems: 'center',
        width: W, height: H, boxSizing: 'border-box', borderRadius: H / 2, border: `2.5px ${empty ? 'dashed' : 'solid'} ${col}`, background: empty ? 'transparent' : rgba(col, 0.15 + 0.25 * glow),
        boxShadow: glow > 0 ? `0 0 ${26 * glow}px ${rgba(col, 0.8 * glow)}` : undefined, opacity: o, paddingLeft: end ? s * 0.25 : s * 0.55, ...style}}>
        {end ? <ShapeI k={k} s={s * 0.95} fill={plug ? col : rgba('#0b0d11', 0.9)} stroke={col} style={{marginRight: s * 0.2}} /> : null}
        {empty ? null : <Tm t={t} s={s} ty={!gold} gold={gold} c={c && !gold ? c : undefined} w={700} />}
        {crack > 0 ? (
          <svg width={W} height={H + 20} style={{position: 'absolute', left: -2.5, top: -12, overflow: 'visible'}}>
            <polyline points={`${W * 0.48},0 ${W * 0.55},${H * 0.3} ${W * 0.44},${H * 0.55} ${W * 0.56},${H * 0.8} ${W * 0.5},${H + 20}`} fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round"
              strokeDasharray={`${H * 2} ${H * 2}`} strokeDashoffset={H * 2 * (1 - crack)} />
          </svg>
        ) : null}
      </div>
    );
  };

// ---------------------------------------------------------------- context shelf
/** Width of a declaration tag. */
export const tagW = (t: string, s = 28) => tw(t, s) + s * 1.2;
/** A declaration tag (slate), placed by its top-left corner. */
export const DTag: React.FC<{t: string; x: number; y: number; s?: number; o?: number; glow?: number; c?: string; style?: React.CSSProperties; gold?: boolean}> = ({t, x, y, s = 28, o = 1, glow = 0, c = C.slate, style, gold}) => (
  <div style={{position: 'absolute', left: x, top: y, width: tagW(t, s), height: s * 1.7, boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${c}`, background: rgba(c, 0.13 + 0.2 * glow),
    boxShadow: glow > 0 ? `0 0 ${22 * glow}px ${rgba(c, 0.8 * glow)}` : '0 8px 18px rgba(0,0,0,0.35)', opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}>
    <div style={{position: 'absolute', left: -9, top: s * 0.85 - 6, width: 12, height: 12, borderRadius: 6, border: `2.5px solid ${c}`, background: C.bg}} />
    <Tm t={t} s={s} gold={gold} />
  </div>
);
/** The rail of the context shelf: a slate bar with a Γ at its left end. */
export const Rail: React.FC<{x: number; y: number; w: number; o?: number; label?: string}> = ({x, y, w, o = 1, label = 'Γ'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 0, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 7, borderRadius: 4, background: rgba(C.slate, 0.55)}} />
    <div style={{position: 'absolute', left: 0, top: -10, width: 7, height: 24, borderRadius: 3, background: C.slate}} />
    <div style={{position: 'absolute', left: w - 7, top: -10, width: 7, height: 24, borderRadius: 3, background: C.slate}} />
    {label ? <div style={{position: 'absolute', left: -46, top: -22, ...txt(36, 700, C.slate, true)}}>{label}</div> : null}
  </div>
);

// ---------------------------------------------------------------- wires and svg helpers
/** A binding wire: an arc from (x1,y1) to (x2,y2) that draws itself with p (0..1). */
export const Wire: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; c?: string; bend?: number; w?: number; dash?: boolean; o?: number; dot?: boolean}> = ({x1, y1, x2, y2, p = 1, c = C.blue, bend = -60, w = 3, dash, o = 1, dot = true}) => {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend;
  const L = Math.hypot(x2 - x1, y2 - y1) + Math.abs(bend) * 1.2 + 10;
  return (
    <g opacity={o}>
      <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 2} ${w * 2.4}` : `${L} ${L}`} strokeDashoffset={dash ? 0 : L * (1 - p)} opacity={dash ? p : 1} />
      {dot ? <circle cx={x1} cy={y1} r={w + 2} fill={c} /> : null}
      {dot && p >= 1 ? <circle cx={x2} cy={y2} r={w + 2} fill={c} /> : null}
    </g>
  );
};
/** A dashed path whose dashes run along it (a current), direction 1 or -1. */
export const Current: React.FC<{d: string; c: string; o?: number; dir?: number; w?: number}> = ({d, c, o = 1, dir = 1, w = 5}) => {
  const S = useS();
  if (o <= 0) return null;
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray="14 18" strokeDashoffset={-dir * S.f * 3} opacity={o} />;
};

// ---------------------------------------------------------------- captions and marks
export const Cap: React.FC<{x: number; y: number; at: K; out?: K; s?: number; c?: string; w?: number; center?: boolean; mono?: boolean; wt?: number; it?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at, out, s = 28, c = C.text, w, center, mono, wt = 600, it, style, children}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const p = S.lin(at, 12) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    return <div style={{position: 'absolute', left: center && w ? x - w / 2 : x, top: y + (1 - S.ease(at, 14)) * 14, width: w, opacity: p, textAlign: center ? 'center' : undefined, fontStyle: it ? 'italic' : undefined, whiteSpace: w ? undefined : 'nowrap', ...txt(s, wt, c, mono), ...style}}>{children}</div>;
  };
/** A small verdict mark: ✓ (green) or ✗ (red), springing in at a key. */
export const Mark: React.FC<{x: number; y: number; at: K; ok?: boolean; s?: number; out?: K}> = ({x, y, at, ok = true, s = 44, out}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 0, {damping: 11});
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const c = ok ? C.green : C.red;
  return (
    <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s / 2, background: rgba(c, 0.18), border: `3px solid ${c}`, transform: `scale(${p})`, opacity: o,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MF, fontSize: s * 0.6, fontWeight: 800, color: c}}>{ok ? '✓' : '✗'}</div>
  );
};

// ---------------------------------------------------------------- the three cards and their rules
export type Kind = 'var' | 'app' | 'abs';
export const KIND: Record<Kind, {c: string; name: string; t: string; rule: string}> = {
  var: {c: C.paper, name: 'variable', t: 'x', rule: '(var)'},
  app: {c: C.amber, name: 'application', t: 'MN', rule: '(appl)'},
  abs: {c: C.blue, name: 'abstraction', t: 'λx. M', rule: '(abst)'},
};
/** One of the three cards: a kind of term, coloured by its rule. */
export const KindCard: React.FC<{k: Kind; x: number; y: number; w?: number; h?: number; s?: number; glow?: number; o?: number; children?: React.ReactNode; slotGlow?: number}> = ({k, x, y, w = 300, h = 170, s = 1, glow = 0, o = 1, children, slotGlow = 0}) => {
  const K = KIND[k];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 20, padding: '14px 20px',
      background: `linear-gradient(180deg, ${rgba(K.c, 0.2 + 0.2 * glow)}, ${rgba(K.c, 0.07)})`, border: `3px solid ${rgba(K.c, 0.6 + 0.4 * glow)}`, borderTop: `8px solid ${K.c}`,
      boxShadow: glow > 0 ? `0 0 ${36 * glow}px ${rgba(K.c, 0.55 * glow)}` : '0 16px 36px rgba(0,0,0,0.45)'}}>
      <div style={txt(26 * s, 700, K.c)}>{K.name}</div>
      <div style={{marginTop: 10 * s, display: 'flex', alignItems: 'center'}}>
        <Tm t={K.t} s={46 * s} w={700} />
        {k === 'abs' && slotGlow > 0 ? <span style={{marginLeft: 10, padding: '2px 10px', borderRadius: 10, border: `2.5px solid ${C.lilac}`, background: rgba(C.lilac, 0.25 * slotGlow), boxShadow: `0 0 ${20 * slotGlow}px ${rgba(C.lilac, 0.7 * slotGlow)}`, ...txt(30 * s, 700, C.lilac, true), opacity: slotGlow}}>: T</span> : null}
      </div>
      {children}
    </div>
  );
};

/** A rule card: premisses over a bar, a conclusion under it, the rule's name at the left. Each part has its own key. */
export const RuleCard: React.FC<{k: Kind; x: number; y: number; w?: number; s?: number; prem?: string[]; concl: string; side?: string; atP?: K[]; atB?: K; atC?: K; at?: K; o?: number; lit?: number; hide?: boolean}> =
  ({k, x, y, w = 560, s = 26, prem = [], concl, side, atP = [], atB, atC, at = 0, o = 1, lit = 0}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const K = KIND[k];
    const show = S.ease(at, 14);
    const f = (key?: K) => key === undefined ? 1 : (S.on(key) ? S.ease(key, 12) : 0);
    const ph = s * 1.6;
    return (
      <div style={{position: 'absolute', left: x, top: y + (1 - show) * -30, width: w, opacity: show * o, boxSizing: 'border-box', borderRadius: 16, padding: '12px 16px',
        background: rgba(K.c, 0.07 + 0.12 * lit), border: `2.5px solid ${rgba(K.c, 0.55 + 0.45 * lit)}`, boxShadow: lit > 0 ? `0 0 ${30 * lit}px ${rgba(K.c, 0.5 * lit)}` : undefined}}>
        <div style={txt(24, 700, K.c, true)}>{K.rule}</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: s * 1.6, minHeight: ph, marginTop: 4}}>
          {prem.map((p, i) => <div key={i} style={{opacity: f(atP[i])}}><Tm t={p} s={s} /></div>)}
        </div>
        {prem.length ? <div style={{height: 3, background: K.c, margin: '4px 0', transformOrigin: 'left', transform: `scaleX(${f(atB)})`}} /> : null}
        <div style={{display: 'flex', justifyContent: 'center', opacity: f(atC)}}><Tm t={concl} s={s} /></div>
        {side ? <div style={{textAlign: 'center', marginTop: 4, opacity: f(atC), ...txt(24, 500, C.dim)}}>{side}</div> : null}
      </div>
    );
  };

// ---------------------------------------------------------------- the Trouble Card
export const TROUBLES = ['self-application', 'runs forever', 'a fixed point for everything'];
/** The Trouble Card: red, top left. items: when each line arrives; strikes: when each is struck; weak: the
    "too weak" tag, and weakFull when it reads in full. */
export const Trouble: React.FC<{x?: number; y?: number; sc?: number; at?: K; items?: (K | undefined)[]; strikes?: (K | undefined)[]; weak?: K; weakFull?: K; o?: number; pulse?: K; w?: number}> =
  ({x = 100, y = 240, sc = 1, at = 0, items = [], strikes = [], weak, weakFull, o = 1, pulse, w = 470}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const show = S.ease(at, 16);
    const pl = pulse !== undefined && S.on(pulse) ? Math.sin(Math.min(1, S.lin(pulse, 20)) * Math.PI) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, transformOrigin: 'top left', transform: `scale(${sc}) translateX(${(1 - show) * -60}px)`, opacity: show * o}}>
        <div style={{width: w, boxSizing: 'border-box', borderRadius: 18, padding: '14px 22px 16px', background: `linear-gradient(180deg, ${rgba(C.red, 0.2)}, ${rgba(C.red, 0.08)})`, border: `3px solid ${C.red}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
          <div style={{...txt(24, 800, C.red), letterSpacing: 2, textTransform: 'uppercase'}}>Trouble</div>
          <div style={{minHeight: 3 * 40}}>
            {TROUBLES.map((t, i) => {
              const k = items[i];
              const io = k === undefined ? 1 : S.on(k) ? S.ease(k, 12) : 0;
              const sk = strikes[i];
              const st = sk === undefined ? 0 : S.on(sk) ? S.ease(sk, 12) : 0;
              return (
                <div key={i} style={{position: 'relative', marginTop: 8, opacity: io, transform: `translateX(${(1 - io) * 40}px)`, ...txt(28, 600, st > 0.5 ? rgba(C.text, 0.55) : C.text), whiteSpace: 'nowrap'}}>
                  <span style={{color: C.red, marginRight: 10}}>•</span>{t}
                  {st > 0 ? <div style={{position: 'absolute', left: 22, top: 19, height: 4, width: (txt(28).fontSize as number) * 0.5 * t.length * st, background: C.red, borderRadius: 2}} /> : null}
                </div>
              );
            })}
          </div>
        </div>
        {weak !== undefined && S.on(weak) ? (
          <div style={{marginLeft: 60, marginTop: -2, opacity: S.ease(weak, 12), transform: `rotate(${-3 + 3 * S.sp(weak, 0, {damping: 8})}deg) scale(${1 + 0.12 * pl})`, transformOrigin: 'top left', display: 'inline-block'}}>
            <div style={{width: 3, height: 22, background: C.red, marginLeft: 30}} />
            <div style={{padding: '8px 18px', borderRadius: 10, background: rgba(C.red, 0.2), border: `2.5px solid ${C.red}`, maxWidth: w - 90, ...txt(26, 700, C.red)}}>
              too weak{weakFull !== undefined && S.on(weakFull) ? <span style={{opacity: S.lin(weakFull, 12), color: C.text, fontWeight: 500}}>: can't express most computable functions</span> : null}
            </div>
          </div>
        ) : null}
      </div>
    );
  };

// ---------------------------------------------------------------- flags
export type FlagT = {t: string; row: number; end: number; d: number; at?: K; pat?: K; o?: number; hoist?: number; gold?: boolean};
export type FLine = {t: string; row: number; d: number; at?: K; o?: number; c?: string; glow?: number; gold?: boolean; hl?: [number, number, string][]; dy?: number};
/** Flag notation: each flag at a row and depth, its pole down to row `end` (exclusive); lines indented by depth.
    hoist (0..1) raises a flag up its pole from the bottom. */
export const Flags: React.FC<{x: number; y: number; s?: number; lh?: number; ind?: number; flags: FlagT[]; lines: FLine[]; o?: number; poleC?: string}> =
  ({x, y, s = 30, lh = 66, ind = 46, flags, lines, o = 1, poleC = C.slate}) => {
    const S = useS();
    const f = (k?: K) => k === undefined ? 1 : S.on(k) ? S.ease(k, 14) : 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
        {flags.map((fl, i) => {
          const fo = f(fl.at) * (fl.o ?? 1);
          if (fo <= 0) return null;
          const px = fl.d * ind;
          const top = fl.row * lh;
          const poleH = (fl.end - fl.row) * lh - 10;
          const hoist = fl.hoist ?? 1;
          const fw = tw(fl.t, s) + 34;
          const fc = fl.gold ? C.gold : C.slate;
          return (
            <div key={'f' + i} style={{position: 'absolute', left: px, top, opacity: fo}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: poleH, background: rgba(poleC, 0.8), borderRadius: 2, transformOrigin: 'top', transform: `scaleY(${f(fl.pat ?? fl.at)})`}} />
              <div style={{position: 'absolute', left: 0, top: poleH - 3, width: 16, height: 5, background: rgba(poleC, 0.8), borderRadius: 2, opacity: f(fl.pat ?? fl.at) >= 1 ? 1 : 0}} />
              <div style={{position: 'absolute', left: 5, top: 2 + (1 - hoist) * (poleH - lh * 0.8), height: s * 1.55, width: fw, background: rgba(fc, 0.2), border: `2.5px solid ${fc}`, borderLeft: 'none',
                clipPath: `polygon(0 0, 100% 0, calc(100% - 16px) 50%, 100% 100%, 0 100%)`, display: 'flex', alignItems: 'center', paddingLeft: 12, boxSizing: 'border-box'}}>
                <Tm t={fl.t} s={s} gold={fl.gold} />
              </div>
            </div>
          );
        })}
        {lines.map((ln, i) => {
          const lo = f(ln.at) * (ln.o ?? 1);
          if (lo <= 0) return null;
          const gl = ln.glow ?? 0;
          return (
            <div key={'l' + i} style={{position: 'absolute', left: ln.d * ind + 22, top: ln.row * lh + 6 + (ln.dy ?? 0), opacity: lo, padding: '0 8px', borderRadius: 8, background: gl > 0 ? rgba(ln.c ?? C.blue, 0.22 * gl) : undefined}}>
              <Tm t={ln.t} s={s} gold={ln.gold} hl={ln.hl} c={ln.c && !gl ? ln.c : undefined} />
            </div>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- crates
/** An open slatted shipping crate, stencilled. */
export const Crate: React.FC<{x: number; y: number; w?: number; h?: number; label?: React.ReactNode; c?: string; o?: number; rot?: number; style?: React.CSSProperties; s?: number; children?: React.ReactNode}> = ({x, y, w = 200, h = 150, label, c = '#b08a5a', o = 1, rot = 0, style, s = 34, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%', ...style}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={2} y={2} width={w - 4} height={h - 4} rx={6} fill={rgba(c, 0.12)} stroke={c} strokeWidth={4} />
      {[0.33, 0.66].map(k => <line key={k} x1={4} y1={h * k} x2={w - 4} y2={h * k} stroke={rgba(c, 0.55)} strokeWidth={3} />)}
      <line x1={w * 0.12} y1={4} x2={w * 0.12} y2={h - 4} stroke={rgba(c, 0.45)} strokeWidth={6} />
      <line x1={w * 0.88} y1={4} x2={w * 0.88} y2={h - 4} stroke={rgba(c, 0.45)} strokeWidth={6} />
    </svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {label !== undefined ? (typeof label === 'string' ? <Tm t={label} s={s} w={700} /> : label) : null}
    </div>
    {children}
  </div>
);

/** A small rounded panel placed absolutely (for frames, plates and boxes). */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; dash?: boolean; fill?: number; r?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, c = C.line, o = 1, dash, fill = 0, r = 16, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: r, border: `3px ${dash ? 'dashed' : 'solid'} ${c}`, background: fill ? rgba(c, fill) : undefined, opacity: o, ...style}}>{children}</div>
);

/** A label in small caps (for frame names, column heads). */
export const Lab: React.FC<{x: number; y: number; c?: string; o?: number; s?: number; children?: React.ReactNode; center?: boolean; w?: number; keep?: boolean}> = ({x, y, c = C.dim, o = 1, s = 24, children, center, w, keep}) => (
  <div style={{position: 'absolute', left: center && w ? x - w / 2 : x, top: y, width: w, textAlign: center ? 'center' : undefined, opacity: o, ...txt(s, 700, c), letterSpacing: 2, textTransform: keep ? 'none' : 'uppercase', whiteSpace: 'nowrap'}}>{children}</div>
);

/** An arrow type as an adapter: a socket shaped like the domain on its left face, a plug shaped like the
    codomain on its right, the type along its body. Placed by its left-centre. */
export const adW = (t: string, s = 34) => tw(t, s) + s * 3.2;
export const Adapter: React.FC<{x: number; y: number; t: string; s?: number; o?: number; glow?: number; c?: string; gold?: boolean; style?: React.CSSProperties; anchor?: 'l' | 'c'}> = ({x, y, t, s = 34, o = 1, glow = 0, c = C.lilac, gold, style, anchor = 'l'}) => {
  const sp = splitArrow(t);
  const dk = sp ? shapeOf(sp[0]) : 'round', ck = sp ? shapeOf(sp[1]) : shapeOf(t);
  const W = adW(t, s), H = s * 1.9;
  const col = gold ? C.gold : c;
  return (
    <div style={{position: 'absolute', left: anchor === 'c' ? x - W / 2 : x, top: y - H / 2, width: W, height: H, opacity: o, ...style}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W - s * 0.9, height: H, boxSizing: 'border-box', borderRadius: s * 0.4, background: `linear-gradient(${rgba(col, 0.16 + 0.2 * glow)}, ${rgba(col, 0.16 + 0.2 * glow)}), ${C.bg}`, border: `3px solid ${col}`,
        boxShadow: glow > 0 ? `0 0 ${26 * glow}px ${rgba(col, 0.7 * glow)}` : '0 10px 24px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', paddingLeft: s * 1.35}}>
        <Tm t={t} s={s} ty={!gold} gold={gold} w={700} />
      </div>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <ShapeG k={dk} x={s * 0.7} y={H / 2} r={s * 0.42} fill={'#0b0d11'} stroke={col} />
        <rect x={W - s * 0.95} y={H / 2 - s * 0.12} width={s * 0.3} height={s * 0.24} fill={col} />
        <ShapeG k={ck} x={W - s * 0.42} y={H / 2} r={s * 0.38} fill={col} stroke={col} />
      </svg>
    </div>
  );
};

export {M, rgba};
