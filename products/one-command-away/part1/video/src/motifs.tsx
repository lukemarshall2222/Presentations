// One Command Away: this video's recurring pieces and camp-world devices. The shared Rust cards
// (RustCard, TerminalCard, CompilerMessage) live in rustkit.tsx, unchanged; Shell below is the same
// terminal card for slides that type more than one command, and TomlCard is the code card's TOML mode.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {R, monoStack} from './palette';
import {ADV, LH} from './rustkit';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const MS = monoStack(MONO);
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MS : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** A label that fades up on a key, and can dim or leave on others. */
export const Lab: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; dim?: K; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; mono?: boolean; wt?: number; wrap?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, dim, c = C.dim, s = 30, w, center, right, mono, wt = 600, wrap, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.ease(at, 12, d);
    const o = p * (out === undefined ? 1 : 1 - S.lin(out, 8)) * (dim === undefined ? 1 : 1 - 0.65 * S.lin(dim, 10));
    return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : right ? 'right' : undefined, ...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', opacity: o, transform: `translateY(${(1 - p) * 12}px)`, ...style}}>{children}</div>;
  };

/** Inline mono in a role colour. */
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MS, color: c}}>{t}</span>;

/** A tick (or cross) that pops on a key. */
export const Tick: React.FC<{x: number; y: number; at: K; d?: number; s?: number; color?: string; cross?: boolean; label?: React.ReactNode; lc?: string}> = ({x, y, at, d = 0, s = 44, color, cross, label, lc}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d, {damping: 12, stiffness: 160});
  const c = color ?? (cross ? C.red : C.green);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 12, opacity: Math.min(1, p * 1.5)}}>
      <div style={{fontFamily: FONT, fontSize: s, fontWeight: 900, color: c, lineHeight: 1, transform: `scale(${0.4 + 0.6 * p})`}}>{cross ? '✗' : '✓'}</div>
      {label ? <div style={txt(s * 0.68, 700, lc ?? c)}>{label}</div> : null}
    </div>
  );
};

/** A soft card (question, aside, verdict) placed absolutely, springing in on a key. */
export const Panel: React.FC<{x: number; y: number; w: number; h?: number; at?: K; d?: number; out?: K; dim?: K; c?: string; head?: React.ReactNode; pad?: string; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, at = 0, d = 0, out, dim, c = C.slate, head, pad = '20px 28px', style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.sp(at, d);
    const o = Math.min(1, p * 1.6) * (out === undefined ? 1 : 1 - S.lin(out, 8)) * (dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 10));
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: pad, borderRadius: 20, background: rgba(c, 0.09), border: `2.5px solid ${rgba(c, 0.75)}`,
        opacity: o, transform: `translateY(${(1 - p) * 26}px)`, ...style}}>
        {head ? <div style={{...txt(24, 800, c), letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 10}}>{head}</div> : null}
        {children}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ Shell
// The terminal card (same look and geometry as rustkit's TerminalCard), for slides that type several
// commands. A row is a command (typed after a green "$ ") or an output line (printed); each on its own key.
export type SRow = {t: string; at: K; d?: number; cmd?: boolean; c?: string; dur?: number; out?: K};
const TAB_H = 46, PAD_X = 32, PAD_Y = 22;
const CARGO = /^(\s*)(Compiling|Finished|Running|Checking|Creating)(\b.*)$/;
export const Shell: React.FC<{x: number; y: number; w?: number; s?: number; at?: K; d?: number; out?: K; dim?: K; title?: string; rows: SRow[]; n?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s = 28, at = 0, d = 0, out, dim, title = 'Terminal', rows, n, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const sp = S.sp(at, d);
    const o = Math.min(1, sp * 1.6) * (out === undefined ? 1 : 1 - S.lin(out, 8)) * (dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 10));
    const N = n ?? rows.length;
    const H = TAB_H + 2 * PAD_Y + N * s * LH;
    const W = w ?? Math.round(Math.max(...rows.map(r => r.t.length + (r.cmd ? 2 : 0))) * s * ADV + 2 * PAD_X + 8);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: o, transform: `translateY(${(1 - sp) * 30}px)`, ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: TAB_H, borderBottom: `1px solid ${rgba(C.slate, 0.2)}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18}}>
          {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.75)}} />)}
          <div style={{marginLeft: 14, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>{title}</div>
        </div>
        {rows.map((r, i) => {
          if (!S.on(r.at, r.d ?? 0)) return null;
          const ro = r.out === undefined ? 1 : 1 - S.lin(r.out, 8);
          const base: React.CSSProperties = {position: 'absolute', left: PAD_X, top: TAB_H + PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: MS, fontSize: s, whiteSpace: 'pre', color: r.c ?? R.termText};
          if (r.cmd) {
            const dur = r.dur ?? Math.max(8, r.t.length * 1.6);
            const k = Math.floor(r.t.length * S.lin(r.at, dur, r.d ?? 0));
            return <div key={i} style={{...base, opacity: ro}}><span style={{color: C.green}}>$ </span>{r.t.slice(0, k)}{k < r.t.length ? <span style={{background: rgba(C.text, 0.8)}}> </span> : null}</div>;
          }
          const p = S.lin(r.at, 6, r.d ?? 0);
          const m = CARGO.exec(r.t);
          return <div key={i} style={{...base, opacity: p * ro}}>{m ? <>{m[1]}<span style={{color: C.green, fontWeight: 700}}>{m[2]}</span>{m[3]}</> : r.t}</div>;
        })}
        {children}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ TomlCard
/** TOML, coloured as the code card's TOML mode: [headings] teal, keys warm white, = dim, values gold, comments dim. */
export function paintToml(line: string): React.ReactNode {
  if (/^\s*#/.test(line)) return <span style={{color: R.comment, fontStyle: 'italic'}}>{line}</span>;
  let m = /^(\s*)(\[\[?[^\]]+\]\]?)(.*)$/.exec(line);
  if (m) return <>{m[1]}<span style={{color: C.teal, fontWeight: 700}}>{m[2]}</span>{m[3]}</>;
  m = /^(\s*)([A-Za-z_][\w-]*)(\s*)(=)(\s*)(.*)$/.exec(line);
  if (m) return <>{m[1]}<span style={{color: C.text}}>{m[2]}</span>{m[3]}<span style={{color: C.dim}}>{m[4]}</span>{m[5]}<span style={{color: C.gold}}>{m[6]}</span></>;
  return <span style={{color: C.text}}>{line}</span>;
}
export const TomlCard: React.FC<{code: string; x: number; y: number; w?: number; s?: number; at?: K; d?: number; out?: K; title?: string; extra?: number; hl?: {line: number; at: K; color?: string; out?: K}[]; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({code, x, y, w, s = 30, at = 0, d = 0, out, title, extra = 0, hl = [], style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const L = code.replace(/^\n/, '').split('\n');
    const sp = S.sp(at, d);
    const o = Math.min(1, sp * 1.6) * (out === undefined ? 1 : 1 - S.lin(out, 8));
    const W = w ?? Math.round(Math.max(...L.map(l => l.length)) * s * ADV + 2 * PAD_X + 8);
    const head = title ? TAB_H : 0;
    const H = head + 2 * PAD_Y + (L.length + extra) * s * LH;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: o, transform: `translateY(${(1 - sp) * 30}px)`, ...style}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.teal, 0.45)}`, borderTop: `5px solid ${C.teal}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
        {title ? <div style={{position: 'absolute', left: PAD_X, top: 10, fontFamily: MS, fontSize: 22, color: C.dim}}>{title}</div> : null}
        {hl.map((h, k) => S.on(h.at) ? <div key={k} style={{position: 'absolute', left: 10, top: head + PAD_Y + h.line * s * LH, width: (W - 20) * S.ease(h.at, 10), height: s * LH, background: rgba(h.color ?? C.gold, 0.16), borderLeft: `5px solid ${h.color ?? C.gold}`, borderRadius: 6, opacity: h.out === undefined ? 1 : 1 - S.lin(h.out, 10)}} /> : null)}
        {L.map((l, i) => <div key={i} style={{position: 'absolute', left: PAD_X, top: head + PAD_Y + i * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: MS, fontSize: s, whiteSpace: 'pre'}}>{paintToml(l)}</div>)}
        {children}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ Folder view
// Recurring element 5: a small file tree in a slate frame. Folders slate with a trailing /, source files
// orange, the executable gold, Cargo.toml / Cargo.lock teal. Rows slide open as items arrive.
export type FKind = 'dir' | 'file' | 'exe' | 'toml' | 'dim';
export const kindC = (k: FKind) => k === 'dir' ? C.slate : k === 'file' ? C.orange : k === 'exe' ? C.gold : k === 'toml' ? C.teal : C.dim;
export const Icon: React.FC<{k: FKind; s?: number}> = ({k, s = 28}) => {
  const c = kindC(k);
  if (k === 'dir') return <svg width={s * 1.1} height={s * 0.9} viewBox="0 0 44 36" style={{flexShrink: 0}}><path d="M2 6 h14 l4 5 h22 v22 h-40z" fill={rgba(c, 0.18)} stroke={c} strokeWidth={3} strokeLinejoin="round" /></svg>;
  if (k === 'exe') return <svg width={s * 0.9} height={s * 0.9} viewBox="0 0 36 36" style={{flexShrink: 0}}><rect x={4} y={4} width={28} height={28} rx={6} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} /><path d="M13 11 l11 7 l-11 7z" fill={c} /></svg>;
  return <svg width={s * 0.8} height={s * 0.95} viewBox="0 0 32 38" style={{flexShrink: 0}}><path d="M3 2 h18 l8 8 v26 h-26z" fill={rgba(c, 0.15)} stroke={c} strokeWidth={3} strokeLinejoin="round" /><path d="M21 2 v8 h8" fill="none" stroke={c} strokeWidth={3} /></svg>;
};
export type FItem = {n: string; k: FKind; dep?: number; at?: K; d?: number; out?: K; dim?: K; hl?: K; hlOut?: K; tag?: React.ReactNode; tagAt?: K; name?: React.ReactNode};
export const FolderView: React.FC<{x: number; y: number; w: number; h?: number; title?: string; items: FItem[]; s?: number; at?: K; d?: number; dim?: K; out?: K; dashed?: boolean; rowH?: number; children?: React.ReactNode}> =
  ({x, y, w, h, title, items, s = 30, at = 0, d = 0, dim, out, dashed, rowH, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const sp = S.sp(at, d);
    const o = Math.min(1, sp * 1.6) * (dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 10)) * (out === undefined ? 1 : 1 - S.lin(out, 8));
    const RH = rowH ?? s * 1.75;
    const top0 = title ? 64 : 22;
    let acc = 0;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `translateY(${(1 - sp) * 24}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(C.slate, 0.06), border: `2.5px ${dashed ? 'dashed' : 'solid'} ${rgba(C.slate, 0.6)}`}} />
        {title ? <div style={{position: 'absolute', left: 24, top: 16, ...txt(24, 700, C.slate, true)}}>{title}</div> : null}
        {items.map((it, i) => {
          const a = it.at ?? 0;
          const vis = S.on(a, it.d ?? 0) ? S.ease(a, 14, it.d ?? 0) : 0;
          const gone = it.out === undefined ? 0 : S.ease(it.out, 12);
          const room = vis * (1 - gone);
          const top = top0 + acc;
          acc += room * RH;
          if (room <= 0.001) return null;
          const dm = it.dim === undefined ? 1 : 1 - 0.62 * S.lin(it.dim, 10);
          const hl = it.hl !== undefined && S.on(it.hl) ? S.ease(it.hl, 10) * (it.hlOut === undefined ? 1 : 1 - S.lin(it.hlOut, 10)) : 0;
          const c = kindC(it.k);
          return (
            <div key={i} style={{position: 'absolute', left: 24 + (it.dep ?? 0) * s * 1.3, top, height: RH, display: 'flex', alignItems: 'center', gap: 12, opacity: room * dm, transform: `translateX(${(1 - vis) * -20}px)`}}>
              <div style={{position: 'absolute', left: -10, right: -14, top: 4, bottom: 4, borderRadius: 10, background: rgba(c, 0.2 * hl), border: `2px solid ${rgba(c, 0.8 * hl)}`}} />
              <Icon k={it.k} s={s} />
              <span style={{...txt(s, it.k === 'dim' ? 500 : 700, it.k === 'dim' ? C.dim : c, true), position: 'relative'}}>{it.name ?? it.n}</span>
              {it.tag && (it.tagAt === undefined || S.on(it.tagAt)) ? <span style={{...txt(s * 0.8, 600, C.dim), marginLeft: 8, opacity: it.tagAt === undefined ? 1 : S.lin(it.tagAt, 10)}}>{it.tag}</span> : null}
            </div>
          );
        })}
        {children}
      </div>
    );
  };

// ------------------------------------------------------------------------------------------ Kit list
// The camp kit list (S1-1, its thumbnail in S1-4, and packed again in S4-4): a sheet of paper with
// tick boxes; each line writes in and ticks on its key.
export const PAPER = '#e6dec8', INK = '#2a2620', INK2 = '#5d564a', TICK = '#1f8a52';
export type KRow = {a: React.ReactNode; b?: React.ReactNode; at: K; ind?: boolean; head?: boolean; ac?: string};
export const KitList: React.FC<{w: number; head?: React.ReactNode; rows: KRow[]; s?: number; rowH?: number; reveal?: number}> = ({w, head, rows, s = 34, rowH, reveal = 1}) => {
  const S = useS();
  const RH = rowH ?? s * 2.05;
  const top0 = head ? s * 2.6 : s * 0.8;
  const H = top0 + rows.length * RH + s * 0.6;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: H * reveal, overflow: 'hidden', borderRadius: 10, background: PAPER, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
      {/* ruled lines and a margin rule */}
      {rows.map((_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: top0 + (i + 1) * RH - 2, height: 2, background: 'rgba(80,110,150,0.22)'}} />)}
      <div style={{position: 'absolute', top: 0, bottom: 0, left: s * 2.6, width: 2, background: 'rgba(190,80,70,0.35)'}} />
      {head ? <div style={{position: 'absolute', left: s * 3.2, top: s * 0.7, ...txt(s * 0.82, 800, INK2), letterSpacing: 3, textTransform: 'uppercase'}}>{head}</div> : null}
      {rows.map((r, i) => {
        const on = S.on(r.at);
        const p = on ? S.ease(r.at, 14) : 0;
        const tk = S.on(r.at, 8) ? S.ease(r.at, 10, 8) : 0;
        const top = top0 + i * RH;
        const ind = r.ind ? s * 1.6 : 0;
        return (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top, height: RH}}>
            {!r.head ? (
              <svg style={{position: 'absolute', left: s * 0.7 + ind * 0.0, top: (RH - s * 1.1) / 2}} width={s * 1.2} height={s * 1.2} viewBox="0 0 40 40">
                <rect x={4} y={6} width={30} height={30} rx={4} fill="none" stroke={INK} strokeWidth={3} />
                {tk > 0 ? <path d="M9 21 l8 8 l18 -24" fill="none" stroke={TICK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="44" strokeDashoffset={44 * (1 - tk)} /> : null}
              </svg>
            ) : null}
            <div style={{position: 'absolute', left: s * 3.2 + ind, top: 0, height: RH, display: 'flex', alignItems: 'center', gap: s * 0.6, clipPath: `inset(0 ${100 - p * 100}% 0 0)`}}>
              <span style={{...txt(r.head ? s * 1.05 : s, 800, r.ac ?? INK, true)}}>{r.a}</span>
              {r.b ? <span style={{...txt(s * 0.86, 600, INK2), fontStyle: 'italic'}}>{r.b}</span> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export const kitH = (rows: number, s = 34, head = true, rowH?: number) => (head ? s * 2.6 : s * 0.8) + rows * (rowH ?? s * 2.05) + s * 0.6;

// ------------------------------------------------------------------------------------------ Guy line
// S0-1 and S4-4: a tent's guy line, taut between two corners, pegged down at points along it.
export const Peg: React.FC<{x: number; y: number; p: number; c?: string; glow?: number}> = ({x, y, p, c = C.slate, glow = 0}) => (
  <g opacity={Math.min(1, 0.35 + p)}>
    {glow > 0 ? <circle cx={x} cy={y + 8} r={30} fill={rgba(C.gold, 0.35 * glow)} /> : null}
    <path d={`M${x - 14},${y - 4 + (1 - p) * -26} h28 l-14,${38} z`} fill={rgba(c, 0.35 + 0.5 * p)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <line x1={x - 22} y1={y + 34} x2={x + 22} y2={y + 34} stroke={rgba(C.slate, 0.5)} strokeWidth={3} strokeLinecap="round" />
  </g>
);
