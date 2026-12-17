// Recurring pieces of Standard Issue's modules parts (Parts 4–5). Part 5 copies this file next to motifs.tsx.
//   FramedStructure   THE BINDING TOWER BOXED AS A FRAMED STRUCTURE (recurring, 4·S1.1 onward): the series' Tower with its
//                     `frame` prop, plates for a structure's bindings (from Session.rows), type/exception rows drawn as
//                     TypePlates in the same slots, and the structure's name engraved into the lintel on a cue.
//   structRows        a structure's rows from the engine, as plates for FramedStructure (bottom plate = first binding)
//   TypePlate         a plate for a non-value row: `type t = int`, `datatype 'a List`, `exception Barf`
//   SigCard           a signature drawn as a card: the same rows with types in place of values, a tab with its name;
//                     rows can be placed at given ys, so they line up with a frame's plates when the card docks beside it
//   ArgBoxes          a type constructor's argument boxes in front of its name, one per parameter: `□ t`, `'a t`, `int t`
//                     (4·S3-1, called back in 4·S3-3)
//   Leg               a name's leg down to the ground it stands on: lands green, or dangles red (4·S4-3, called back in 4·S4-4)
//   ExnToken          an exception as a red disc with a name on each face (4·S2-5)
//   Listing           a code listing (no prompt) that can type itself in, line by line, with per-line highlights
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {Tower, PlateD, towerLayout, paintML, TYC, VALC, CONC, ERRC, KWC, K, Session} from './motifs';

export type Row = {name: string; kind: string; value: string; type: string};
type SS = ReturnType<typeof useS>;

// ================================================================ the framed structure
/** A row's plate id: 'x', 'type t', 'exception Barf' (unique within a structure). */
export const rowId = (r: Row) => (r.kind === 'val' ? r.name : `${r.kind} ${r.name}`);
/** The text a non-value row shows: its specification line (`type t = int`, `exception Barf`). */
export const rowText = (r: Row) => r.type;
/** Plates for a structure's rows, appearing on the given cues (default all at `at`). Non-value rows get a PlateD
    whose text fills the width computation; FramedStructure draws them as TypePlates. */
export const structPlates = (rows: Row[], at: K | ((i: number, r: Row) => K), c?: (r: Row) => string | undefined): PlateD[] =>
  rows.map((r, i) => {
    const a = typeof at === 'function' ? at(i, r) : at;
    if (r.kind === 'val') return {id: rowId(r), name: r.name, value: r.value, type: r.type, at: a as K, c: c?.(r)};
    return {id: rowId(r), name: rowText(r), value: '', type: '', at: a as K, c: c?.(r)};
  });
/** The rows of a bound structure, from the engine (Session.rows gives them in binding order). */
export const structRows = (s: Session, path: string): Row[] => s.rows(path);

type Geo = {x: number; base: number; w?: number};
/** Where a framed structure's plates sit, and its box (the Tower's frame drawing: 72 px a row, lintel 44 px). */
export const frameLayout = (plates: PlateD[], g: Geo) => {
  const w = g.w ?? 420;
  const L = towerLayout(plates, {x: g.x, base: g.base, w});
  const rows = Math.max(1, ...Object.values(L).map(r => r.row + 1));
  const box = {x: g.x - 30, y: g.base - rows * 72 - 70, w: w + 60, h: rows * 72 + 92};
  return {plates: L, box, lintel: {x: box.x, y: box.y, w: box.w, h: 44}};
};

export const TypePlate: React.FC<{text: string; w: number; h?: number; c?: string; dim?: number; s?: number; style?: React.CSSProperties}> = ({text, w, h = 60, c = TYC, dim = 0, s, style}) => {
  const fs = s ?? Math.min(27, (w - 40) / (text.length * 0.6));
  return (
    <div style={{boxSizing: 'border-box', width: w, height: h, borderRadius: 12, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.line, 1)}`, borderLeft: `7px solid ${rgba(c, 0.9)}`, boxShadow: '0 10px 26px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', opacity: 1 - dim, fontWeight: 600, ...style}}>
      {paintSpec(text)}
    </div>
  );
};
/** Colours a specification or declaration line: keywords slate, types blue, the declared name white. */
export const paintSpec = (ln: string): React.ReactNode[] => {
  // keyword, name, then the rest: types after ':' (or '='/'of') in blue
  const m = /^(val|type|datatype|exception|structure|eqtype)(\s+)((?:\('[^)]*\)\s+|'+\w+\s+)?)([\w'.]+)(.*)$/.exec(ln);
  if (!m) return paintML(ln);
  const [, kw, sp, tvs, name, rest] = m;
  return [
    <span key="k" style={{color: KWC, fontWeight: 700}}>{kw}</span>, <span key="s">{sp}</span>,
    tvs ? <span key="t" style={{color: TYC}}>{tvs}</span> : null,
    <span key="n" style={{color: C.text, fontWeight: 700}}>{name}</span>,
    <span key="r" style={{color: TYC, fontWeight: 700}}>{paintRest(rest)}</span>,
  ];
};
const paintRest = (rest: string): React.ReactNode[] => {
  const out: React.ReactNode[] = []; let k = 0;
  for (const part of rest.split(/(\s*:\s*|\s*=\s*|\s+of\s+|\s*\|\s*)/)) {
    if (!part) continue;
    if (/^\s*(:|=|of|\|)\s*$/.test(part)) out.push(<span key={k++} style={{color: C.dim, fontWeight: 500}}>{part}</span>);
    else out.push(<span key={k++}>{part}</span>);
  }
  return out;
};

/** The framed structure: the series' binding tower, boxed, with the name engraved in the lintel on `lintel`.
    `frame` is passed to Tower as a blank so the Tower draws the box; the name is drawn here so it can be engraved. */
export const FramedStructure: React.FC<Geo & {name: string; plates: PlateD[]; at?: K; lintel?: K; nameC?: string; style?: (id: string) => React.CSSProperties | undefined; o?: number}> =
  ({name, plates, at = 0, lintel, x, base, w = 420, nameC = C.text, style, o = 1}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const G = frameLayout(plates, {x, base, w});
    const eng = lintel === undefined ? S.lin(at, 10) : S.sp(lintel, 0, {damping: 13, stiffness: 150});
    const nonVal = plates.filter(p => p.value === '' && p.type === '');
    return (
      <div style={{position: 'absolute', inset: 0, opacity: o}}>
        <Tower plates={plates} at={at} x={x} base={base} w={w} frame={' '} style={id => (nonVal.some(p => p.id === id) ? {opacity: 0} : style?.(id))} />
        {nonVal.map(p => {
          if (!S.on(p.at, p.d || 0)) return null;
          const r = G.plates[p.id];
          const sp = S.sp(p.at, p.d || 0, {damping: 16, stiffness: 140});
          return (
            <div key={p.id} style={{position: 'absolute', left: r.x, top: r.y, opacity: Math.min(1, sp * 1.6), transform: `translateY(${(1 - sp) * -70}px)`, ...(style?.(p.id) || {})}}>
              <TypePlate text={p.name} w={r.w} h={r.h} c={p.c} />
            </div>
          );
        })}
        {eng > 0 ? (
          <div style={{position: 'absolute', left: G.lintel.x, top: G.lintel.y, width: G.lintel.w, height: 44, textAlign: 'center', lineHeight: '44px', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: nameC, letterSpacing: 2,
            opacity: Math.min(1, eng * 1.4), transform: `scale(${1.6 - 0.6 * Math.min(1, eng)})`, textShadow: `0 2px 0 rgba(0,0,0,0.7), 0 -1px 0 ${rgba('#ffffff', 0.25)}`}}>{name}</div>
        ) : null}
      </div>
    );
  };

// ================================================================ the signature card
/** A signature card: a tab with its name, and one row per specification (types blue). Rows sit at `ys` if given
    (row centres, to line up with plates), otherwise stacked `rowH` apart from the top. */
export const SigCard: React.FC<{x: number; y: number; w: number; name?: string; lines: string[]; ys?: number[]; rowH?: number; s?: number; o?: number; c?: string; h?: number;
  rowStyle?: (i: number) => React.CSSProperties | undefined; children?: React.ReactNode}> =
  ({x, y, w, name, lines, ys, rowH = 72, s = 27, o = 1, c = TYC, h, rowStyle, children}) => {
    const top = 48;
    const H = h ?? (ys ? Math.max(...ys) - y + 52 : top + lines.length * rowH + 10);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: H, opacity: o}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px solid ${rgba(c, 0.85)}`, background: rgba(c, 0.07), boxShadow: '0 14px 34px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: 18, top: 8, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: c, letterSpacing: 1}}>
          <span style={{color: KWC}}>sig</span>{name ? <span style={{marginLeft: 12, color: C.text, fontSize: 26}}>{name}</span> : null}
        </div>
        {lines.map((ln, i) => {
          const cy = ys ? ys[i] - y : top + i * rowH + rowH / 2;
          return (
            <div key={i} style={{position: 'absolute', left: 20, top: cy - s * 0.7, height: s * 1.4, lineHeight: `${s * 1.4}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', fontWeight: 600, ...(rowStyle?.(i) || {})}}>{paintSpec(ln)}</div>
          );
        })}
        {children}
      </div>
    );
  };

// ================================================================ argument boxes
/** A type constructor with one box per parameter in front of its name: `□ t`, `('a) t`. fill[i] is the box's content. */
export const ArgBoxes: React.FC<{n: number; name: string; fill?: (string | null)[]; s?: number; c?: string; boxC?: string; pop?: number[]}> = ({n, name, fill = [], s = 34, c = TYC, boxC = C.amber, pop = []}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: s * 0.25, fontFamily: MONO, fontWeight: 700, fontSize: s, whiteSpace: 'pre'}}>
    {Array.from({length: n}, (_, i) => (
      <span key={i} style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: s * 1.15, height: s * 1.3, padding: `0 ${s * 0.18}px`, boxSizing: 'border-box', borderRadius: 8,
        border: `3px solid ${rgba(boxC, 0.9)}`, background: rgba(boxC, 0.1), color: c, transform: `scale(${pop[i] ?? 1})`}}>{fill[i] ?? ''}</span>
    ))}
    <span style={{color: c}}>{name}</span>
  </span>
);

// ================================================================ legs to the ground
/** A leg from a name (x, y) straight down `len` px. Landed: green with a foot. Dangling: red, short of the ground, frayed. */
export const Leg: React.FC<{x: number; y: number; len: number; p: number; land: boolean; c?: string}> = ({x, y, len, p, land, c}) => {
  if (p <= 0) return null;
  const col = c ?? (land ? C.green : ERRC);
  const L = len * Math.min(1, p) * (land ? 1 : 0.62);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <line x1={x} y1={y} x2={x} y2={y + L} stroke={col} strokeWidth={4} strokeLinecap="round" />
      {p >= 1 && land ? <ellipse cx={x} cy={y + L} rx={14} ry={5} fill={col} /> : null}
      {p >= 1 && !land ? <g stroke={col} strokeWidth={3} strokeLinecap="round"><line x1={x} y1={y + L} x2={x - 9} y2={y + L + 14} /><line x1={x} y1={y + L} x2={x + 9} y2={y + L + 14} /><line x1={x} y1={y + L} x2={x} y2={y + L + 16} /></g> : null}
    </svg>
  );
};

// ================================================================ exception token
/** An exception as a red disc. turn: 0 shows `face`, 0.5 shows `back`, 1 shows `face` again. */
export const ExnToken: React.FC<{x: number; y: number; face: string; back?: string; turn?: number; r?: number; o?: number}> = ({x, y, face, back, turn = 0, r = 62, o = 1}) => {
  const ang = turn * 360;
  const showBack = back && Math.cos(ang * Math.PI / 180) < 0;
  return (
    <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: o, perspective: 600}}>
      <div style={{width: '100%', height: '100%', borderRadius: '50%', transform: `rotateY(${ang}deg)`, background: `radial-gradient(circle at 38% 32%, ${rgba(ERRC, 0.95)}, ${rgba('#a3283a', 0.95)})`, border: `4px solid ${rgba('#ffd0d6', 0.8)}`, boxShadow: `0 10px 30px rgba(0,0,0,0.5), 0 0 26px ${rgba(ERRC, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: r * 0.42, color: '#fff', transform: showBack ? 'scaleX(-1)' : undefined}}>{showBack ? back : face}</span>
      </div>
    </div>
  );
};

// ================================================================ listings
/** A code listing without the prompt. Lines type in from `at` at `rate` chars a frame (or appear at once with `typed`).
    hl(i) gives a line's highlight colour; dim(i) dims a line. Returns nothing before `at`. */
export const Listing: React.FC<{x: number; y: number; lines: string[]; at?: K; d?: number; rate?: number; typed?: boolean; s?: number; lh?: number; o?: number; w?: number;
  hl?: (i: number) => string | undefined; dim?: (i: number) => number; lineAt?: (i: number) => K | undefined; paint?: (ln: string, i: number) => React.ReactNode}> =
  ({x, y, lines, at = 0, d = 0, rate = 1.8, typed, s = 30, lh = 1.45, o = 1, w, hl, dim, lineAt, paint}) => {
    const S = useS();
    const t0 = S.at(at, d);
    if (S.f < t0) return null;
    let left = typed ? 1e9 : Math.floor((S.f - t0) * rate);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: MONO, fontSize: s, lineHeight: `${s * lh}px`, whiteSpace: 'pre', opacity: o * interpolate(S.f, [t0, t0 + 6], [0, 1], CL)}}>
        {lines.map((ln, i) => {
          const la = lineAt?.(i);
          let shown: string;
          if (la !== undefined) { const f0 = S.at(la); shown = S.f < f0 ? '' : ln.slice(0, Math.floor((S.f - f0) * rate)); }
          else { shown = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; }
          const h = hl?.(i);
          return (
            <div key={i} style={{opacity: 1 - (dim?.(i) ?? 0), background: h ? rgba(h, 0.16) : undefined, boxShadow: h ? `inset 5px 0 0 ${h}` : undefined, borderRadius: 6, paddingLeft: 10, marginLeft: -10}}>
              {paint ? paint(shown, i) : paintML(shown)}{'​'}
            </div>
          );
        })}
      </div>
    );
  };

/** Frame of the moment a framed structure's lintel is engraved, etc.: a small helper for chained cues. */
export const after = (S: SS, k: K, d: number) => S.at(k, d);
export {CONC, VALC, TYC, ERRC};
