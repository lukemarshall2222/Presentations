// Send, Wait, Time Out: recurring elements (outline header R1–R5) and shared helpers.
//   W                  the observatory world's palette (outline "Palette"), layered on the series ground
//   ez/lin/sp/win      cue-guarded progress helpers
//   Title, Lab, M, Illus, Caps   beat headline, labels, inline mono, the *illustration* / *model* tag, caption rows
//   Code               series code pane: Rust inks, dim "..." lines, optional highlight, scroll and line reveal
//   Console     (R3)   the console strip: run command in muted grey, output in green, Err(…) in red
//   TaskCard    (R4)   mint software task, orange hardware task, steel-blue init; optional await/woken tag
//   canister line (R1) LG geometry, Wire, Cradle, Canister, Launcher, Desk; canFly() for a canister's path
//   TimeRule    (R2)   a millisecond ruler with the amber "now" needle
//   (R5, the countdown ring, is the kit's Ring)
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';

export type K = string | number;
type SS = ReturnType<typeof useS>;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** eased progress 0..1 from a cue (0 before it) */
export const ez = (S: SS, k: K, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const lin = (S: SS, k: K, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
export const sp = (S: SS, k: K, d = 0, cfg?: {damping?: number; stiffness?: number; mass?: number}) => (S.on(k, d) ? S.sp(k, d, cfg) : 0);
/** 0 before k, 1 from k, back to 0 after j */
export const win = (S: SS, k: K, j: K, fade = 10, dk = 0, dj = 0) => lin(S, k, fade, dk) * (1 - lin(S, j, fade, dj));

// ================================================================ palette of the world (outline "Palette")
export const W = {
  night: '#11161e', brass: '#c8a25a', brassD: '#8a6c34', brassL: '#e6c88a', wire: '#8c96a3', ink: '#e9eef4',
  mint: '#5fd1b5', orange: '#ff8a3d', steel: '#7aa2d6', amber: '#f0b54a', red: '#ff5a5a', green: '#6fd18a',
  wood: '#6b4a2e', woodD: '#4a321f', paper: '#e8dfc8', paperD: '#c9bd9e', glass: '#9fc3d6',
};
export const KIND = {sw: W.mint, hw: W.orange, init: W.steel} as const;

// ================================================================ text
/** Beat headline: smaller than the kit's H, so the canister line can run along the top. */
export const Title: React.FC<{children?: React.ReactNode; o?: number}> = ({children, o = 1}) => {
  const S = useS();
  const p = S.ease(0, 18, 2);
  return (
    <div style={{position: 'absolute', left: 100, top: 104, display: 'flex', alignItems: 'center', gap: 18, opacity: o * Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * -24}px)`}}>
      <div style={{width: 8, height: 44, borderRadius: 4, background: C.amber}} />
      <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text}}>{children}</div>
    </div>
  );
};
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w, center, right, o = 1, mono, wt = 600, style, children}) => (
    o <= 0 ? null :
    <div style={{position: 'absolute', left: center && w === undefined ? x - 500 : right && w === undefined ? x - 1000 : x, top: y, width: w ?? (center ? 1000 : right ? 1000 : undefined), textAlign: center ? 'center' : right ? 'right' : undefined,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'pre', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );
/** inline mono run */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.fn, children}) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, fontWeight: 600}}>{children}</span>;
/** the tag on anything drawn for the video rather than taken from the source ("illustration", "model") */
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 18, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 9px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.6)}}>{t}</div>
);
/** A caption: a soft card with an amber marker, used for the beat's on-screen phrases. */
export const Cap: React.FC<{x: number; y: number; w: number; o?: number; s?: number; c?: string; children?: React.ReactNode}> = ({x, y, w, o = 1, s = 28, c = C.amber, children}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - o) * 14}px)`, boxSizing: 'border-box', display: 'flex', gap: 14, alignItems: 'flex-start', padding: '10px 18px', borderRadius: 12, background: rgba(C.panel, 0.92), border: `1.5px solid ${C.line}`}}>
    <div style={{width: 10, height: 10, borderRadius: 5, background: c, marginTop: s * 0.42, flexShrink: 0}} />
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.28}}>{children}</div>
  </div>
);

// ================================================================ code pane (series standard)
const RKW = /^(fn|let|mut|async|await|const|use|mod|struct|while|if|else|match|for|in|as|return|move|self|pub|impl|loop|static|crate|super|where|type|enum|true|false|Ok|Err|Some|None)$/;
/** One Rust line in the series inks: keywords red, types and attributes violet, strings light blue,
    comments grey, numbers blue, macros and functions orange. */
export const paintRust = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let k = 0;
  const push = (t: string, c?: string, it?: boolean) => out.push(<span key={k++} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  // split off a trailing comment (not inside a string)
  let ci = -1, inStr = false;
  for (let i = 0; i < ln.length - 1; i++) {
    if (ln[i] === '"' && ln[i - 1] !== '\\') inStr = !inStr;
    if (!inStr && ln[i] === '/' && ln[i + 1] === '/') { ci = i; break; }
  }
  const code = ci >= 0 ? ln.slice(0, ci) : ln, com = ci >= 0 ? ln.slice(ci) : '';
  const t0 = code.trimStart();
  if (t0.startsWith('#[') || t0.startsWith('#![')) {
    push(code, C.ty);
  } else {
    const re = /("(?:[^"\\]|\\.)*"|'static\b|\b\d[\d_]*\b|[A-Za-z_]\w*!|[A-Za-z_]\w*|\s+|.)/g;
    let m: RegExpExecArray | null;
    let prevFn = false;
    while ((m = re.exec(code))) {
      const t = m[0];
      const next = code.slice(m.index + t.length);
      if (t.startsWith('"')) push(t, C.str);
      else if (t === "'static") push(t, C.kw);
      else if (/^\d/.test(t)) push(t, C.num);
      else if (/^[A-Za-z_]\w*!$/.test(t)) push(t, C.fn);
      else if (/^[A-Za-z_]/.test(t)) {
        if (RKW.test(t) && !(t === 'Ok' || t === 'Err' || t === 'Some' || t === 'None')) push(t, C.kw);
        else if (prevFn || /^\s*\(/.test(next)) push(t, C.fn);
        else if (/^[A-Z]/.test(t)) push(t, C.ty);
        else push(t);
        prevFn = t === 'fn';
        continue;
      } else push(t);
      if (!/^\s+$/.test(t)) prevFn = false;
    }
  }
  if (com) push(com, C.com, true);
  return out;
};
export type HL = {at: K; a: number; b: number; c?: string; until?: K};
/** A code card on the panel ground. hl lights lines a..b (1-based) from a cue; show(i) gives line i's reveal (0..1);
    scroll shifts the text up by that many lines; "..." lines print as a dim ellipsis. */
export const Code: React.FC<{x: number; y: number; w: number; h?: number; s?: number; code: string; hl?: HL[]; o?: number; show?: (i: number) => number; scroll?: number; title?: string; strike?: number[]; style?: React.CSSProperties}> =
  ({x, y, w, h, s = 24, code, hl = [], o = 1, show, scroll = 0, title, style}) => {
    const S = useS();
    const lines = code.split('\n');
    let cur: HL | null = null;
    hl.forEach(hh => { if (S.on(hh.at) && !(hh.until !== undefined && S.on(hh.until))) cur = hh; });
    const ch = cur as HL | null;
    const p = ch ? S.lin(ch.at, 8) : 0;
    if (o <= 0) return null;
    const lh = s * 1.42;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 12, background: C.panel, border: `1.5px solid ${C.line}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', overflow: 'hidden', ...style}}>
        {title ? <div style={{fontFamily: MONO, fontSize: 17, fontWeight: 600, color: C.dim, padding: '6px 16px', borderBottom: `1px solid ${C.line}`, background: C.panel2}}>{title}</div> : null}
        <div style={{position: 'relative', overflow: 'hidden', height: h ? h - (title ? 34 : 0) - 3 : undefined}}>
        <div style={{padding: `${s * 0.5}px 0`, transform: `translateY(${-scroll * lh}px)`}}>
          {lines.map((ln, i) => {
            const inHL = ch && i + 1 >= ch.a && i + 1 <= ch.b;
            const hc = (ch && ch.c) || C.amber;
            const frac = show ? clamp01(show(i)) : 1;
            const dots = ln.trim() === '...';
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: dots ? rgba(C.dim, 0.6) : C.text, opacity: frac * (ch ? (inHL ? 1 : 1 - 0.45 * p) : 1), padding: `0 ${s * 0.8}px`, borderLeft: `5px solid ${inHL ? rgba(hc, p) : 'transparent'}`, background: inHL ? rgba(hc, 0.1 * p) : undefined}}>
                {dots ? ln.replace('...', '…') : paintRust(ln || ' ')}
              </div>
            );
          })}
        </div>
        </div>
      </div>
    );
  };

// ================================================================ R3: the console strip
/** Run command first in muted grey, then output lines in green (Err(…) in red). n = how many output lines show;
    a fractional part fades the next line in. */
export const Console: React.FC<{x: number; y: number; w: number; lines: string[]; n?: number; s?: number; o?: number; h?: number; dimTo?: number}> = ({x, y, w, lines, n, s = 24, o = 1, h, dimTo}) => {
  if (o <= 0) return null;
  const [cmd, ...out] = lines;
  const shown = n === undefined ? out.length : n;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 10, background: C.console, border: `1.5px solid ${rgba(C.line, 0.8)}`, padding: `${s * 0.45}px ${s * 0.8}px`, overflow: 'hidden'}}>
      <div style={{fontFamily: MONO, fontSize: s * 0.86, lineHeight: 1.5, color: C.dim, whiteSpace: 'pre'}}>{cmd}</div>
      {out.map((l, i) => {
        const a = clamp01(shown - i);
        const m = /^(.*?)(Err\(.*\))$/.exec(l);
        return (
          <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: C.green, opacity: a * (dimTo !== undefined && i < dimTo ? 0.45 : 1), transform: `translateX(${(1 - a) * -10}px)`}}>
            {m ? <>{m[1]}<span style={{color: C.red}}>{m[2]}</span></> : l}
          </div>
        );
      })}
    </div>
  );
};

// ================================================================ R4: task cards
export const TaskCard: React.FC<{x: number; y: number; name: string; kind?: 'sw' | 'hw' | 'init'; w?: number; o?: number; dim?: number; tag?: string; tagC?: string; tagO?: number; s?: number; tick?: number; style?: React.CSSProperties}> =
  ({x, y, name, kind = 'sw', w, o = 1, dim = 0, tag, tagC = C.amber, tagO = 1, s = 24, tick = 0, style}) => {
    if (o <= 0) return null;
    const c = KIND[kind];
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * (1 - 0.6 * dim), ...style}}>
        <div style={{position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 10, boxSizing: 'border-box', width: w, padding: `${s * 0.3}px ${s * 0.7}px`, borderRadius: 14, background: rgba(c, 0.16), border: `2.5px solid ${c}`, fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', justifyContent: w ? 'center' : undefined}}>
          <div style={{width: s * 0.42, height: s * 0.42, borderRadius: s, background: c, flexShrink: 0}} />
          {name}
          {tick > 0 ? <span style={{color: W.green, opacity: tick, marginLeft: 4}}>✓</span> : null}
          {tag && tagO > 0 ? <div style={{position: 'absolute', right: -10, top: -18, opacity: tagO, fontFamily: MONO, fontSize: s * 0.62, fontWeight: 700, color: C.bg, background: tagC, borderRadius: 7, padding: '1px 8px'}}>{tag}</div> : null}
        </div>
      </div>
    );
  };

// ================================================================ R1: the canister line
/** Wire from (x0,y0) to (x1,y1), rising left to right; cap cradles between t0 and t1 (cradle 0 nearest the desk). */
/** Scale of the canister line's parts (cradles, canisters, launchers, desk) around their anchors. */
export const Z = 1.3;
export type LG = {x0: number; y0: number; x1: number; y1: number; cap: number; t0?: number; t1?: number};
export const wpt = (g: LG, t: number): [number, number] => [lerp(g.x0, g.x1, t), lerp(g.y0, g.y1, t)];
export const cradleT = (g: LG, i: number) => {
  const a = g.t0 ?? 0.2, b = g.t1 ?? 0.82;
  return g.cap === 1 ? (a + b) / 2 : b - ((b - a) * i) / (g.cap - 1);
};
export const cradlePt = (g: LG, i: number) => wpt(g, cradleT(g, i));
/** Where a canister is: u 0..0.3 runs from the launcher mouth (lx,ly) up to the wire's start, then along the wire to t. */
export const canFly = (g: LG, lx: number, ly: number, t: number, u: number): [number, number] => {
  if (u <= 0.3) { const k = u / 0.3; return [lerp(lx, g.x0, k), lerp(ly, g.y0, k)]; }
  const k = (u - 0.3) / 0.7;
  return wpt(g, t * k);
};
export const Wire: React.FC<{g: LG; p?: number; o?: number}> = ({g, p = 1, o = 1}) => {
  const [ex, ey] = wpt(g, p);
  return (
    <g opacity={o}>
      <line x1={g.x0} y1={g.y0} x2={ex} y2={ey} stroke={W.wire} strokeWidth={3} strokeLinecap="round" />
      <circle cx={g.x0} cy={g.y0} r={6} fill={W.brassD} stroke={W.brass} strokeWidth={2} />
    </g>
  );
};
/** A cradle hanging under the wire at (x,y): two hangers and a shallow brass tray. */
export const Cradle: React.FC<{x: number; y: number; n?: number | string; o?: number; drop?: number; c?: string}> = ({x, y, n, o = 1, drop = 1, c = W.brass}) => {
  if (o <= 0) return null;
  const dy = (1 - drop) * -40;
  return (
    <g opacity={o} transform={`translate(${x},${y + dy}) scale(${Z})`}>
      <line x1={-20} y1={0} x2={-24} y2={30} stroke={rgba(c, 0.8)} strokeWidth={2} />
      <line x1={20} y1={0} x2={24} y2={30} stroke={rgba(c, 0.8)} strokeWidth={2} />
      <circle cx={-20} cy={0} r={4} fill={W.wire} /><circle cx={20} cy={0} r={4} fill={W.wire} />
      <path d="M -34 30 Q 0 52 34 30" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
      {n !== undefined ? <text x={0} y={78} textAnchor="middle" fill={rgba(W.ink, 0.55)} fontFamily={MONO} fontSize={18} fontWeight={700}>{n}</text> : null}
    </g>
  );
};
/** A brass canister with its value engraved; (x,y) is the wire point it hangs from. */
export const Canister: React.FC<{x: number; y: number; v: string | number; o?: number; s?: number; stamp?: string; stampO?: number; ghost?: boolean; glowC?: string}> = ({x, y, v, o = 1, s = 1, stamp, stampO = 1, ghost}) => {
  if (o <= 0) return null;
  return (
    <g opacity={o * (ghost ? 0.4 : 1)} transform={`translate(${x},${y + 34 * Z}) scale(${s * Z})`}>
      <rect x={-32} y={-15} width={64} height={30} rx={14} fill={W.brass} stroke={W.brassD} strokeWidth={2.5} />
      <rect x={-32} y={-15} width={64} height={9} rx={4} fill={rgba('#ffffff', 0.22)} />
      <line x1={-20} y1={-15} x2={-20} y2={15} stroke={W.brassD} strokeWidth={2} />
      <line x1={20} y1={-15} x2={20} y2={15} stroke={W.brassD} strokeWidth={2} />
      <text x={0} y={8} textAnchor="middle" fill="#3a2a10" fontFamily={MONO} fontSize={21} fontWeight={800}>{v}</text>
      {stamp && stampO > 0 ? <g opacity={stampO}><rect x={-80} y={22} width={160} height={30} rx={6} fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={2} />
        <text x={0} y={44} textAnchor="middle" fill={C.red} fontFamily={MONO} fontSize={19} fontWeight={700}>{stamp}</text></g> : null}
    </g>
  );
};
/** A launcher: brass mount at (x,y) with a feeder up to the wire, a pull cord (pull 0..1 drawn down), a collar
    that locks the cord (lock 0..1), a letter slot marked "try" (slot 0..1), and an optional blanking plate. */
export const Launcher: React.FC<{g: LG; x: number; y: number; label?: string; o?: number; pull?: number; lock?: number; slot?: number; slotShut?: number; cord?: boolean; blank?: number; mount?: number; feeder?: boolean}> =
  ({g, x, y, label, o = 1, pull = 0, lock = 0, slot = 0, slotShut = 0, cord = true, blank = 0, mount = 1, feeder = true}) => {
    if (o <= 0) return null;
    const cy = y + 40 + pull * 26;
    return (
      <g opacity={o}>
        {feeder ? <path d={`M ${x} ${y - 46 * Z} Q ${x} ${g.y0 + 10} ${g.x0} ${g.y0}`} fill="none" stroke={rgba(W.wire, 0.75)} strokeWidth={2.5} strokeDasharray="2 6" strokeLinecap="round" /> : null}
        <g transform={`translate(${x},${y}) scale(${Z}) translate(${-x},${-y})`}>
        {/* base plate (the mount) */}
        <rect x={x - 40} y={y - 22} width={80} height={14} rx={4} fill={W.woodD} stroke={rgba(W.brass, 0.5)} strokeWidth={1.5} />
        {mount > 0 ? (
          <g opacity={mount}>
            <rect x={x - 30} y={y - 46} width={60} height={34} rx={8} fill={W.brassD} stroke={W.brass} strokeWidth={2.5} />
            <rect x={x - 30} y={y - 46} width={60} height={9} rx={4} fill={rgba('#ffffff', 0.18)} />
            <circle cx={x} cy={y - 29} r={8} fill={W.night} stroke={W.brass} strokeWidth={2} />
          </g>
        ) : null}
        {cord && mount > 0 ? (
          <g opacity={mount}>
            <line x1={x + 18} y1={y - 12} x2={x + 18} y2={cy} stroke={W.paperD} strokeWidth={3} />
            <rect x={x + 6} y={cy} width={24} height={9} rx={4} fill={W.wood} stroke={W.brass} strokeWidth={1.5} />
            {lock > 0 ? <g opacity={lock}><rect x={x + 9} y={y - 2 - (1 - lock) * 12} width={18} height={14} rx={3} fill={W.brass} stroke={W.brassD} strokeWidth={2} />
              <line x1={x + 9} y1={y + 5 - (1 - lock) * 12} x2={x + 27} y2={y + 5 - (1 - lock) * 12} stroke={W.brassD} strokeWidth={1.5} /></g> : null}
          </g>
        ) : null}
        {slot > 0 && mount > 0 ? (
          <g opacity={slot * mount}>
            <rect x={x - 36} y={y - 4} width={34} height={20} rx={3} fill={W.night} stroke={W.brass} strokeWidth={2} />
            <rect x={x - 32} y={y + 4} width={26} height={4 + 6 * (1 - slotShut)} fill={slotShut > 0.5 ? W.brassD : '#000'} />
            <text x={x - 19} y={y + 36} textAnchor="middle" fill={W.brassL} fontFamily={MONO} fontSize={15} fontWeight={700}>try</text>
          </g>
        ) : null}
        {blank > 0 ? (
          <g opacity={blank}>
            <circle cx={x} cy={y - 29} r={34} fill={W.brass} stroke={W.brassD} strokeWidth={3} />
            {[0, 1, 2, 3].map(i => { const a = (i * Math.PI) / 2 + Math.PI / 4 + blank * Math.PI * 3; return (
              <g key={i}><circle cx={x + 23 * Math.cos((i * Math.PI) / 2 + Math.PI / 4)} cy={y - 29 + 23 * Math.sin((i * Math.PI) / 2 + Math.PI / 4)} r={4.5} fill={W.brassD} />
                <line x1={x + 23 * Math.cos((i * Math.PI) / 2 + Math.PI / 4) - 4 * Math.cos(a)} y1={y - 29 + 23 * Math.sin((i * Math.PI) / 2 + Math.PI / 4) - 4 * Math.sin(a)} x2={x + 23 * Math.cos((i * Math.PI) / 2 + Math.PI / 4) + 4 * Math.cos(a)} y2={y - 29 + 23 * Math.sin((i * Math.PI) / 2 + Math.PI / 4) + 4 * Math.sin(a)} stroke={W.brassL} strokeWidth={1.5} /></g>
            ); })}
          </g>
        ) : null}
        {label ? <text x={x - (cord ? 8 : 0)} y={y + 30} textAnchor="end" fill={W.brassL} fontFamily={MONO} fontSize={17} fontWeight={700} opacity={slot > 0 ? 0 : 1} transform={`translate(${-14},${-8})`}>{label}</text> : null}
        </g>
      </g>
    );
  };
/** The receiving desk at the wire's right end, with its catch-arm (arm 0 = up, 1 = down over the wire). */
export const Desk: React.FC<{g: LG; o?: number; arm?: number; label?: string; noArm?: boolean; empty?: boolean}> = ({g, o = 1, arm = 0, label, noArm, empty}) => {
  if (o <= 0) return null;
  const x = g.x1, y = g.y1;
  const ang = -70 + 70 * arm;
  return (
    <g opacity={o} transform={`translate(${x},${y}) scale(${Z}) translate(${-x},${-y})`}>
      {empty ? (
        <rect x={x - 6} y={y + 40} width={150} height={70} rx={6} fill="none" stroke={rgba(W.wire, 0.5)} strokeWidth={2} strokeDasharray="6 6" />
      ) : (
        <>
          <rect x={x - 6} y={y + 52} width={160} height={18} rx={4} fill={W.wood} stroke={W.brass} strokeWidth={1.5} />
          <rect x={x + 6} y={y + 70} width={12} height={46} fill={W.woodD} /><rect x={x + 130} y={y + 70} width={12} height={46} fill={W.woodD} />
          <rect x={x + 26} y={y + 24} width={54} height={28} rx={4} fill={W.paper} opacity={0.9} />
        </>
      )}
      <line x1={x} y1={y} x2={x} y2={y + 52} stroke={W.wire} strokeWidth={3} />
      {noArm ? null : (
        <g transform={`translate(${x},${y - 6}) rotate(${ang})`}>
          <line x1={0} y1={0} x2={-62} y2={0} stroke={W.brass} strokeWidth={5} strokeLinecap="round" />
          <path d="M -62 0 l -10 16 l 14 0" fill="none" stroke={W.brass} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      <circle cx={x} cy={y - 6} r={7} fill={W.brassD} stroke={W.brass} strokeWidth={2} />
      {label ? <text x={x + 74} y={y + 142} textAnchor="middle" fill={W.brassL} fontFamily={MONO} fontSize={18} fontWeight={700}>{label}</text> : null}
    </g>
  );
};

// ================================================================ R2: the time rule
export type TR = {x: number; y: number; w: number; t0: number; t1: number};
export const trX = (r: TR, v: number) => r.x + ((v - r.t0) / (r.t1 - r.t0)) * r.w;
/** A millisecond ruler: minor ticks every `minor`, labelled every `major`; the amber needle at `now` (if given). */
export const TimeRule: React.FC<{r: TR; minor?: number; major?: number; now?: number; nowO?: number; p?: number; unit?: string; o?: number; fmt?: (v: number) => string; label?: boolean}> =
  ({r, minor = 100, major = 1000, now, nowO = 1, p = 1, unit = 'ms', o = 1, fmt = v => String(v), label = true}) => {
    if (o <= 0) return null;
    const ticks: number[] = [];
    for (let v = Math.ceil(r.t0 / minor) * minor; v <= r.t1 + 1e-9; v += minor) ticks.push(+v.toFixed(6));
    const xe = r.x + r.w * p;
    return (
      <g opacity={o}>
        <rect x={r.x - 14} y={r.y - 4} width={r.w * p + 28} height={30} rx={6} fill={rgba(W.night, 0.9)} stroke={rgba(W.brass, 0.55)} strokeWidth={1.5} />
        {ticks.map(v => { const tx = trX(r, v); if (tx > xe + 0.5) return null; const big = Math.abs(v / major - Math.round(v / major)) < 1e-9; return (
          <g key={v}>
            <line x1={tx} y1={r.y - 4} x2={tx} y2={r.y + (big ? 20 : 9)} stroke={big ? W.brassL : rgba(W.brass, 0.6)} strokeWidth={big ? 2.5 : 1.5} />
            {big && label ? <text x={tx} y={r.y + 52} textAnchor="middle" fill={rgba(W.ink, 0.75)} fontFamily={MONO} fontSize={20} fontWeight={600}>{fmt(v)}</text> : null}
          </g>
        ); })}
        {unit && p >= 1 ? <text x={r.x + r.w + 26} y={r.y + 18} fill={rgba(W.ink, 0.6)} fontFamily={MONO} fontSize={19}>{unit}</text> : null}
        {now !== undefined && nowO > 0 ? (
          <g opacity={nowO} transform={`translate(${trX(r, now)},0)`}>
            <line x1={0} y1={r.y - 46} x2={0} y2={r.y + 28} stroke={W.amber} strokeWidth={3} />
            <path d={`M -9 ${r.y - 54} L 9 ${r.y - 54} L 0 ${r.y - 42} Z`} fill={W.amber} />
            <text x={0} y={r.y - 62} textAnchor="middle" fill={W.amber} fontFamily={FONT} fontSize={18} fontWeight={800} letterSpacing={1.5}>NOW</text>
          </g>
        ) : null}
      </g>
    );
  };

/** Full-frame SVG layer. */
export const Svg: React.FC<{children?: React.ReactNode; style?: React.CSSProperties; w?: number; h?: number}> = ({children, style, w = 1920, h = 1080}) => (
  <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
