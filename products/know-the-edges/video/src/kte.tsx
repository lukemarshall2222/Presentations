// This video's own pieces: the *all goals proved* card with its asterisk and footnotes (recurring through the
// limits), the command rail along the bottom (one shell line that gains its flags slide by slide), file icons,
// terminal cards, ticks and crosses, and the real listings and messages (Creusot commit 4e12205).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In} from './kit';
import {Pane, Txt, Note} from './pat';
type K = string | number;

// ---------------------------------------------------------------- marks
export const Tick: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block', flex: 'none'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M15 27 L23 35 L38 18" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{size?: number; c?: string}> = ({size = 48, c = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{display: 'block', flex: 'none'}}><circle cx={26} cy={26} r={22} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} /><path d="M17 17 L35 35 M35 17 L17 35" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" /></svg>
);
export const Verdict: React.FC<{ok: boolean; text: string; s?: number}> = ({ok, text, s = 28}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, color: C.text}}>
    {ok ? <Tick size={s * 1.6} /> : <Cross size={s * 1.6} />}
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: ok ? C.green : C.red, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

// ---------------------------------------------------------------- the proved card and its footnotes
export const FOOTNOTES = [
  'capacity overflow, out of memory: not ruled out',
  'valid only for the target it was built for',
  'use the stand-in vec!',
];
/** The green *all goals proved* card. star: asterisk opacity. Footnotes: fully shown up to `full`, and the
    next one unfolding with progress `p` (0..1). w is the card width; everything scales from it. */
export const ProvedCard: React.FC<{x: number; y: number; w?: number; star?: number; full?: number; p?: number; o?: number}> = ({x, y, w = 680, star = 0, full = 0, p = 0, o = 1}) => {
  const k = w / 680;
  const notes = FOOTNOTES.slice(0, Math.min(3, full + (p > 0 ? 1 : 0)));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, color: C.text}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22 * k, padding: `${24 * k}px ${32 * k}px`, borderRadius: 22 * k, background: `linear-gradient(180deg, ${rgba(C.green, 0.2)}, ${rgba(C.green, 0.08)})`, border: `${Math.max(2, 3 * k)}px solid ${rgba(C.green, 0.85)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
        <Tick size={70 * k} />
        <div style={{fontFamily: FONT, fontSize: 52 * k, fontWeight: 800, color: C.text, whiteSpace: 'nowrap', lineHeight: 1.1}}>
          all goals proved
          <span style={{color: C.gold, opacity: star, fontSize: 60 * k, marginLeft: 4 * k, display: 'inline-block', transform: `scale(${0.4 + 0.6 * star}) translateY(${-12 * k}px)`}}>*</span>
        </div>
      </div>
      {notes.map((t, i) => {
        const q = i < full ? 1 : p;
        return (
          <div key={i} style={{overflow: 'hidden', height: 44 * k * q, opacity: q, marginTop: i === 0 ? 14 * k : 0}}>
            <div style={{fontFamily: FONT, fontSize: 27 * k, fontWeight: 600, color: C.text, lineHeight: `${44 * k}px`, whiteSpace: 'nowrap', transform: `translateY(${(1 - q) * -20 * k}px)`}}>
              <span style={{color: C.gold, fontWeight: 800, marginRight: 10 * k}}>{['¹', '²', '³'][i]}</span>{t}
            </div>
          </div>
        );
      })}
    </div>
  );
};
/** The card small in the top-right corner, as the limits pile up. */
export const CornerCard: React.FC<{full: number; at?: K; d?: number; enter?: K}> = ({full, at, d = 0, enter}) => {
  const S = useS();
  const p = at === undefined ? 0 : S.on(at, d) ? S.ease(at, 22, d) : 0;
  const o = enter === undefined ? 1 : S.lin(enter, 14);
  if (o <= 0) return null;
  return <ProvedCard x={1350} y={96} w={470} star={1} full={full} p={p} o={o} />;
};

// ---------------------------------------------------------------- the command rail
export const G = {run: C.blue, sel: C.gold, ide: C.teal, cargo: C.slate, sub: '#d6a8e8'};
export type RailItem = {t: string; c: string; at?: K; d?: number; out?: K; lit?: K; gap?: number; sub?: React.ReactNode};
export const RAIL_Y = 958;
/** One shell line along the bottom: `$ cargo creusot` and the flags taught so far, each snapping on at its cue.
    subs: subcommand chips in a short row above it. headAt: when the rail itself appears. */
export const Rail: React.FC<{items: RailItem[]; subs?: RailItem[]; headAt?: K}> = ({items, subs = [], headAt}) => {
  const S = useS();
  const ho = headAt === undefined ? 1 : S.lin(headAt, 12);
  if (ho <= 0) return null;
  const chip = (it: RailItem, i: number, size: number) => {
    if (it.at !== undefined && !S.on(it.at, it.d || 0)) return null;
    const s = it.at === undefined ? 1 : S.sp(it.at, it.d || 0, {damping: 13, stiffness: 160});
    const oo = it.out === undefined ? 1 : 1 - S.lin(it.out, 8);
    if (oo <= 0) return null;
    const lit = it.lit !== undefined && S.on(it.lit) ? S.lin(it.lit, 10) : 0;
    return (
      <div key={i} style={{position: 'relative', marginLeft: it.gap || 0, opacity: Math.min(1, s * 1.5) * oo, transform: `translateY(${(1 - s) * -34}px)`}}>
        <div style={{fontFamily: MONO, fontSize: size, fontWeight: 700, color: it.c, padding: `${size * 0.2}px ${size * 0.45}px`, borderRadius: 8, background: rgba(it.c, 0.13 + 0.25 * lit), border: `2px solid ${rgba(it.c, 0.55 + 0.45 * lit)}`, whiteSpace: 'nowrap', boxShadow: lit ? `0 0 ${18 * lit}px ${rgba(it.c, 0.6)}` : undefined}}>{it.t}</div>
        {it.sub ? <div style={{position: 'absolute', left: 0, top: -size * 1.9, whiteSpace: 'nowrap'}}>{it.sub}</div> : null}
      </div>
    );
  };
  return (
    <>
      {subs.length ? (
        <div style={{position: 'absolute', left: 100, top: RAIL_Y - 62, display: 'flex', alignItems: 'center', gap: 10, opacity: ho, color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', marginRight: 6}}>subcommands</div>
          {subs.map((it, i) => chip(it, i, 20))}
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 80, top: RAIL_Y - 10, width: 1760, height: 64, borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, opacity: ho, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 104, top: RAIL_Y, height: 44, display: 'flex', alignItems: 'center', gap: 9, opacity: ho, color: C.text}}>
        <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.green, marginRight: 2}}>$</div>
        <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, marginRight: 6, whiteSpace: 'nowrap'}}>cargo creusot</div>
        {items.map((it, i) => chip(it, i, 21))}
      </div>
    </>
  );
};
/** The rail's settled contents after each slide (each slide adds its own on top). */
export const R = {
  only: {t: '--only=coma|prove', c: G.run} as RailItem,
  erasure: {t: '--erasure-check', c: G.run} as RailItem,
  pattern: {t: '<PATTERN>', c: G.sel} as RailItem,
  pkg: {t: '-p <PACKAGE>', c: G.sel} as RailItem,
  i: {t: '-i', c: G.ide} as RailItem,
  replay: {t: '--replay', c: G.ide} as RailItem,
  j: {t: '-j N', c: G.ide} as RailItem,
  cargo: {t: '-- -Zbuild-std', c: G.cargo, gap: 26} as RailItem,
};

// ---------------------------------------------------------------- files and folders
/** A file icon: a page with a folded corner and its name beside it. */
export const File: React.FC<{x: number; y: number; name: string; c?: string; o?: number; s?: number; dashed?: boolean; dim?: boolean; children?: React.ReactNode}> = ({x, y, name, c = C.blue, o = 1, s = 24, dashed, dim, children}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: s * 0.5, opacity: o, color: C.text}}>
    <svg width={s * 1.15} height={s * 1.45} viewBox="0 0 23 29" style={{flex: 'none'}}>
      <path d="M2 2 H15 L21 8 V27 H2 Z" fill={rgba(c, dim ? 0.06 : 0.16)} stroke={rgba(c, dim ? 0.45 : 0.95)} strokeWidth={2} strokeDasharray={dashed ? '3 3' : undefined} strokeLinejoin="round" />
      <path d="M15 2 V8 H21" fill="none" stroke={rgba(c, dim ? 0.45 : 0.95)} strokeWidth={2} strokeLinejoin="round" />
    </svg>
    <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: dim ? C.dim : C.text, whiteSpace: 'nowrap'}}>{name}</div>
    {children}
  </div>
);
/** A folder icon with its name. */
export const Folder: React.FC<{x: number; y: number; name: string; c?: string; o?: number; s?: number}> = ({x, y, name, c = C.gold, o = 1, s = 24}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: s * 0.5, opacity: o, color: C.text}}>
    <svg width={s * 1.5} height={s * 1.2} viewBox="0 0 30 24" style={{flex: 'none'}}>
      <path d="M2 5 V21 H28 V7 H13 L10 3 H2 Z" fill={rgba(c, 0.18)} stroke={c} strokeWidth={2} strokeLinejoin="round" />
    </svg>
    <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{name}</div>
  </div>
);

// ---------------------------------------------------------------- terminal cards
/** A terminal pane with coloured output lines and an optional source note under it. */
export const Term: React.FC<{x: number; y: number; w: number; lines: (string | {t: string; c?: string; at?: K; w?: number})[]; file?: string; at?: K; d?: number; s?: number; out?: K; title?: string; border?: string}> = ({x, y, w, lines, file, at = 0, d = 0, s = 22, out, title = 'cargo creusot', border}) => {
  const h = Math.round(s * 1.5) + lines.length * s * 1.45 + s * 0.9 + 6;
  return (
    <>
      <Pane x={x} y={y} w={w} title={title} term at={at} d={d} s={s} out={out} border={border || C.line}>
        <Txt s={s} lines={lines} />
      </Pane>
      {file ? <In at={at} d={d + 6} out={out} x={x + 4} y={y + h + 10} from="fade"><div style={{fontFamily: MONO, fontSize: 19, color: C.dim, whiteSpace: 'nowrap'}}>{file}</div></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- real listings (commit 4e12205)
/** creusot-std/src/std/vec.rs: Vec::push's contract (inside extern_spec!). A blank line is opened above the
    ensures for the empty requires slot. */
export const PUSH = [
  {t: '#[check(terminates)] // can OOM'},
  {t: ''},
  {t: '#[ensures((^self)@ == self@.snoc(v))]', spec: true},
  {t: 'fn push(&mut self, v: T);'},
];
/** creusot-std/src/std/vec.rs: from_elem's spec (what vec![elem; n] expands to). */
export const FROM_ELEM = [
  {t: '#[ensures(result@.len() == n@)]', spec: true},
  {t: '#[ensures(forall<i> 0 <= i && i < n@ ==>', spec: true},
  {t: '    result[i] == elem || T::clone.postcondition((&elem,), result[i]))]', spec: true},
  {t: 'fn from_elem<T: Clone>(elem: T, n: usize) -> Vec<T>;'},
];
/** tests/should_succeed/100doors.rs, lines 16 and 19. */
export const DOORS_USE = 'use creusot_std::prelude::{vec, *};';
export const DOORS_VEC = 'let mut door_open: Vec<bool> = vec![false; 100];';
/** cargo-creusot/src/main.rs: the dangling-file warning (warn_if_dangling) and clean --dry-run (clean). */
export const DANGLING = ['Warning: found dangling files and directories:', '  verif/demo/foo', "Run 'cargo creusot clean' to remove them"];
export const DRY = ['The following files and directories will be removed:', '  verif/demo/foo'];
/** cargo-creusot/src/main.rs: check_contracts_version, Ordering::Greater. Version numbers are placeholders. */
export const VERSION_ERR = (std: string, cr: string) => [
  'creusot-std is out of date.',
  `    creusot-std ${std}`,
  `    creusot     ${cr}`,
  'Possible fixes: run `cargo creusot init` or downgrade Creusot.',
];

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (p: number) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, p))));
