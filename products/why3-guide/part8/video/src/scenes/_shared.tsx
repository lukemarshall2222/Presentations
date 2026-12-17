// Part-local helpers for Prove Once, Clone Many (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, rgba, useS} from '../kit';
import {W, Code, GoalChip, Illus, type Status} from '../series';
export {W, Code, GoalChip, Fx, Illus, Verdict, type Status} from '../series';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** The three declared symbols of Exp keep these colours on every slide. */
export const SYM = {t: '#7f9fe6', one: '#e3c890', mul: '#f2876a'};

/** Positioned text that fades (or springs) in on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; it?: boolean; wt?: number; from?: any; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, it, wt = 600, from = 'fade', o = 1, style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.25,
        whiteSpace: w ? undefined : 'nowrap', opacity: o, ...style}}>{children}</div>
    </In>
  );

/** Plain positioned text, no animation. */
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w = 700, mono, o = 1, center, width, style, children}) => (
    <div style={{position: 'absolute', left: center ? x - (width || 600) / 2 : x, top: y, width: center ? width || 600 : width, textAlign: center ? 'center' : undefined, opacity: o, color: c,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, ...style}}>{children}</div>
  );

/** Inline mono span. */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: MONO, color: c}}>{children}</span>;

/** Header strip height above a code card (title and provenance tag at 24 px). */
export const HEAD = 46;
/** A Code card with its title and tag in a 24 px header strip. */
export const CodeBox: React.FC<{x: number; y: number; w?: number; code: string; lang?: any; size?: number; title?: string; tag?: string; hl?: number[]; hlColor?: string; dimOthers?: boolean; show?: number; o?: number; com?: number[]; style?: React.CSSProperties}> =
  ({x, y, w, code: code0, com = [], lang = 'whyml', size = 28, title, tag, hl, hlColor, dimOthers, show, o = 1, style}) => {
    // `com` lists 1-based lines that belong to a comment spanning several lines: Code colours line by line, so they are drawn on top
    const src = code0.split('\n');
    const code = src.map((l, i) => (com.includes(i + 1) ? ' '.repeat(l.length) : l)).join('\n');
    const head = title || tag ? HEAD : 0;
    return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, color: C.text, ...style}}>
      {title || tag ? (
        <div style={{height: HEAD, boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, padding: '0 24px', background: '#121a34',
          border: `2px solid ${W.codeEdge}`, borderBottom: 'none', borderRadius: '16px 16px 0 0', fontFamily: FONT, fontSize: 24, color: C.dim}}>
          <span style={{fontFamily: MONO, color: C.slate}}>{title}</span><span style={{fontStyle: 'italic'}}>{tag}</span>
        </div>
      ) : null}
      <Code code={code} lang={lang} size={size} hl={hl} hlColor={hlColor} dimOthers={dimOthers} show={show}
        style={title || tag ? {borderRadius: '0 0 16px 16px'} : undefined} />
      {com.map(n => <div key={n} style={{position: 'absolute', left: 28, top: head + 20 + (n - 1) * size * 1.38, fontFamily: MONO, fontSize: size, lineHeight: 1.38, whiteSpace: 'pre', color: W.comment, fontStyle: 'italic'}}>{src[n - 1]}</div>)}
    </div>
    );
  };
/** Top of line i (0-based) inside a CodeBox placed at y. */
export const lineY = (y: number, size: number, i: number, head = true) => y + (head ? HEAD : 0) + 2 + 18 + i * size * 1.38;
/** Left of column c inside a CodeBox placed at x (JetBrains Mono advance is 0.6 em). */
export const colX = (x: number, size: number, c: number) => x + 2 + 26 + c * size * 0.6;

/** A goal chip placed on the board, popping in on a cue and optionally flipping status on another. */
export const ChipAt: React.FC<{x: number; y: number; name?: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K; word?: boolean}> =
  ({x, y, name = '', status, from, flip, at = 0, d = 0, size = 28, out, word}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}>
      <GoalChip name={name} status={status} from={from} at={flip} size={size} word={word} />
    </In>
  );

/** A strike-through line drawn across a block over `p` (0..1). */
export const Strike: React.FC<{p: number; c?: string}> = ({p, c = C.red}) => (
  <div style={{position: 'absolute', left: -6, top: '50%', height: 4, width: `calc(${p * 100}% + 12px)`, background: c, borderRadius: 2}} />
);

/** The provenance badge followed by a plain note (the badge is upper-cased, so variables and code go in the note). */
export const IllusNote: React.FC<{x: number; y: number; at: K; d?: number; children: React.ReactNode}> = ({x, y, at, d = 0, children}) => (
  <>
    <Illus x={x} y={y} at={at} d={d} />
    <Lb x={x + 232} y={y + 3} at={at} d={d} s={25} c={C.dim} it>{children}</Lb>
  </>
);

/** Headline at the top left (the kit's H, at a size that leaves room). */
export {H} from '../kit';

// ---------------------------------------------------------------- source code shown on screen (copied exactly)
export const EXP_HEAD = `module Exp
  use int.Int
  use int.ComputerDivision
  type t
  val constant one : t
  val function mul t t : t
  axiom one_neutral: forall x. mul one x = x = mul x one
  axiom mul_assoc: forall x y z. mul x (mul y z) = mul (mul x y) z`;
export const EXP_FN = `  let rec function exp (x: t) (n: int) : t
    requires { n >= 0 }
    variant  { n }
  = if n = 0 then one else mul x (exp x (n - 1))`;
export const EXP_ADD = `  let rec lemma exp_add (x: t) (n m: int)
    requires { 0 <= n /\\ 0 <= m }
    variant  { n }
    ensures  { exp x (n + m) = mul (exp x n) (exp x m) }
  = if n > 0 then exp_add x (n - 1) m`;
export const EXP_MUL = `  let rec lemma exp_mul (x: t) (n m: int)
    requires { 0 <= n /\\ 0 <= m }
    variant  { m }
    ensures  { exp x (n * m) = exp (exp x n) m }
  = if m > 0 then exp_mul x n (m - 1)`;
export const FE_HEAD = `  let fast_exp (x: t) (n: int) : t
    requires { n >= 0 }
    ensures  { result = exp x n }
  = let ref p = x in
    let ref q = n in
    let ref r = one in`;
export const FE_LOOP = `    while q > 0 do
      invariant { 0 <= q }
      invariant { mul r (exp p q) = exp x n }
      variant   { q }
      if mod q 2 = 1 then r <- mul r p;
      p <- mul p p;
      q <- div q 2
    done;
    r
end`;
export const CLONE_INT = `module ExponentiationBySquaring
  use int.Int
  clone Exp with type t = int, val one = one, val mul = (*)
end`;
export const CLONE_ADD = `module Multiplication
  use int.Int
  clone Exp with type t = int, val one = zero, val mul = (+)
  goal G: exp 2 3 = 6
end`;
export const CLONE_SLIP = `clone Exp with type t = int, val one = one, val mul = (+)`;
export const MOD_A = `module A
  use int.Int
  predicate pos (n : int) =
    n >= 0
  function abs (n : int) =
    if pos n then n else -n
  type 'a list =
    | Nil
    | Cons 'a (list 'a)
  type r = { a : int; b : string; }
end`;
export const MOD_B1 = `module B
  use int.Int
  (* logical functions and predicates must be syntactically equal. *)
  predicate pos (n : int) =
    n >= 0
  (* The substitution of pos is taken into account when checking
   * that the definitions are identical. *)
  function abs (n : int) =
    if pos n then n else -n`;
export const MOD_B2 = `  (* For algebraic types, same definition means same constructors
   * in the same order. *)
  type 'a list =
    | Nil
    | Cons 'a (list 'a)
  (* Similarly records' fields must be in the exact same order. *)
  type r = { a : int; b : string; }
  clone A with
   predicate pos,
   function abs,
   type list,
   type r`;
export const SET = `module Set
  use set.Fset
  type t = abstract { contents : fset int }
  meta coercion function contents
  val empty () : t
    ensures { result = empty }
  val add (x : int) (s : t) : t
    ensures { result = add x s }
  val mem (x : int) (s : t) : bool
    ensures { result <-> mem x s }
end`;
export const LS_HEAD = `module ListSet : Set
  use int.Int
  use set.Fset
  use list.List
  use list.Mem
  use list.SortedInt
  type elt = int
  type t = { ghost contents : fset elt; list : list elt }
  invariant { forall x. Fset.mem x contents <-> mem x list }
  invariant { sorted list }
  by { contents = empty; list = Nil }
  meta coercion function contents`;
export const LS_ADD = `  let empty () =
    { contents = empty; list = Nil }
  let rec add_list x ys
    requires { sorted ys }
    variant { ys }
    ensures { forall y. mem y result <-> mem y ys \\/ y = x }
    ensures { sorted result }
  = ...
  let add x s
    ensures { result = add x s }
  =
    { contents = add x s.contents; list = add_list x s.list }`;
export const LS_MEM = `  let rec mem_list x ys
    requires { sorted ys }
    variant { ys }
    ensures { result <-> mem x ys }
  = ...
  let mem x s =
    mem_list x s.list
end`;
export const MAIN_MOD = `module Main
  use ListSet
  let main () =
    let s = empty () in
    let s = add 1 s in
    let s = add 2 s in
    let s = add 3 s in
    let b1 = mem 3 s in
    let b2 = mem 4 s in
    assert { b1 = true /\\ b2 = false };
    (b1, b2)
end`;

// ---------------------------------------------------------------- the paint-by-numbers canvas (recurring: S0101, S0201, S0207, S0403)
const REG = {
  t: {d: 'M20,20 L232,20 L252,150 L212,280 L20,280 Z', cx: 118, cy: 150, n: 1},
  one: {d: 'M232,20 L460,20 L460,128 L252,150 Z', cx: 352, cy: 76, n: 2},
  mul: {d: 'M252,150 L460,128 L460,280 L212,280 Z', cx: 345, cy: 212, n: 3},
} as const;
export type Sym = keyof typeof REG;
/** Three regions numbered and outlined in the symbols' colours. paint[k] 0..1 fills a region and shows its label. */
export const PaintCanvas: React.FC<{x: number; y: number; scale?: number; paint?: Partial<Record<Sym, number>>; labels?: Partial<Record<Sym, string>>; draw?: Partial<Record<Sym, number>>; o?: number}> =
  ({x, y, scale = 1, paint = {}, labels = {}, draw = {}, o = 1}) => (
    <div style={{position: 'absolute', left: x, top: y, width: 480 * scale, height: 300 * scale, opacity: o, color: C.text}}>
      <svg width={480 * scale} height={300 * scale} viewBox="0 0 480 300" style={{overflow: 'visible'}}>
        <rect x={6} y={6} width={468} height={288} rx={10} fill="#efe9dc" opacity={0.08} stroke={C.line} strokeWidth={3} />
        {(Object.keys(REG) as Sym[]).map(k => {
          const r = REG[k];
          const dr = draw[k] ?? 1, p = paint[k] ?? 0;
          if (dr <= 0) return null;
          return (
            <g key={k} opacity={dr}>
              <path d={r.d} fill={SYM[k]} fillOpacity={0.62 * p} stroke={SYM[k]} strokeWidth={4} strokeLinejoin="round" />
              {p < 1 ? <g opacity={1 - p}>
                <circle cx={r.cx} cy={r.cy - 22} r={20} fill="none" stroke={SYM[k]} strokeWidth={3} />
                <text x={r.cx} y={r.cy - 13} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={SYM[k]}>{r.n}</text>
                <text x={r.cx} y={r.cy + 30} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={SYM[k]}>{k}</text>
              </g> : null}
              {p > 0 && labels[k] ? <text x={r.cx} y={r.cy + 16} textAnchor="middle" fontFamily={MONO} fontSize={48} fontWeight={700} fill={C.text} opacity={p}>{labels[k]}</text> : null}
            </g>
          );
        })}
      </svg>
    </div>
  );

// ---------------------------------------------------------------- the floor of tiles (S0001 with `tile`; still callbacks S0002, S0501)
export const TILE = 150;      // tile pitch, including the gap
export const TILE_IN = 128;   // the visible square
export const FLOOR_C = {x: 960, y: 585};
/** The plain square tile: a thin green border, no lettering (symmetric, so tile's mirroring can't show). */
export const TileSq: React.FC<{x: number; y: number; size?: number; o?: number; glow?: number}> = ({x, y, size = TILE_IN, o = 1, glow = 0}) => (
  <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, boxSizing: 'border-box', borderRadius: 14, opacity: o,
    border: `4px solid ${W.proved}`, background: `linear-gradient(135deg, ${rgba(W.proved, 0.2 + glow * 0.2)}, ${rgba(C.panel2, 0.9)})`, color: C.text}} />
);
/** A floor drawn plainly (no effect), cols × rows tiles centred on FLOOR_C. */
export const PlainFloor: React.FC<{o?: number}> = ({o = 1}) => {
  const cells: React.ReactNode[] = [];
  for (let i = -7; i <= 7; i++) for (let j = -3; j <= 3; j++) cells.push(<TileSq key={`${i},${j}`} x={FLOOR_C.x + i * TILE} y={FLOOR_C.y + j * TILE} />);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, color: C.text}}>{cells}</div>;
};
/** Centre of floor tile (i, j). */
export const tileAt = (i: number, j: number) => ({x: FLOOR_C.x + i * TILE, y: FLOOR_C.y + j * TILE});
