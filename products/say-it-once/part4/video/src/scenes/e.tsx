// More conveniences: one colon for two arguments; the leading dot (and a code review page); or-patterns; names in
// or-patterns (Matter.js twin drop); some string (pause).
import React, {useMemo} from 'react';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, paintLean} from '../lean';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {Mono, cardW, cardH, Reply, replyGeom, replyW, NopeG, lerp, smooth, cl01} from '../world';
// @ts-ignore plain JS module
import {bakeTwin, TRAY, TWIN_START} from '../twin.mjs';
import {EQUAL_LONG, EQUAL_SHORT, EQUAL_EVALS, EQUAL_OUT, MIRROR_LONG, MIRROR_SHORT, EMPTY_CHECK, EMPTY_OUT, WEEKDAY, WK1, WK4, WK_EVALS, WK_OUT,
  CONDENSE, STRINGY, GETALPHA, GETALPHA_ERR, STR_DEF, GETSTRING, GETSTRING_R, GETSTRING_OUT} from '../code';

/** An empty code card (LeanCard's look) whose size the scene animates; the text is laid on it as pieces. */
const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number; style?: React.CSSProperties}> = ({x, y, w, h, o = 1, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`,
    boxShadow: '0 18px 44px rgba(0,0,0,0.5)', opacity: o, ...style}} />
);
/** A piece of code text with key positions (line, col, opacity) at each stage; st are the stage progresses (0..1 each). */
type Key = [number, number, number];
type Piece = {t: string; c?: string; k: Key[]};
const at = (p: Piece, st: number[]): Key => {
  let cur = p.k[0];
  st.forEach((s, i) => {
    const nx = p.k[Math.min(i + 1, p.k.length - 1)];
    const e = smooth(s);
    cur = [lerp(cur[0], nx[0], e), lerp(cur[1], nx[1], e), lerp(cur[2], nx[2], e)];
  });
  return cur;
};
const Pieces: React.FC<{g: ReturnType<typeof leanGeom>; s: number; ps: Piece[]; st: number[]; o?: number}> = ({g, s, ps, st, o = 1}) => (<>
  {ps.map((p, i) => {
    const [ln, col, op] = at(p, st);
    return op > 0.01 ? <Mono key={i} x={g.col(col)} y={g.line(ln)} s={s} t={p.t} c={p.c} o={op * o} /> : null;
  })}
</>);

// ------------------------------------------------------------------ S0401 Arguments of the same type
const E1 = {x: 100, y: 270, s: 34};
export const S0401: React.FC = () => {
  const S = useS();
  const L = EQUAL_LONG.split('\n'), SH = EQUAL_SHORT.split('\n');
  const g = leanGeom(E1.x, E1.y, E1.s);
  const p = S.ease('share', 30);
  const ps: Piece[] = [
    {t: 'def equal? [BEq α] ', k: [[1, 0, 1], [1, 0, 1]]},
    {t: '(x', k: [[1, 19, 1], [1, 19, 1]]},
    {t: ' : α)', k: [[1, 21, 1], [1, 23, 0]]},
    {t: ' (', k: [[1, 26, 1], [1, 22, 0]]},
    {t: 'y', k: [[1, 28, 1], [1, 22, 1]]},
    {t: ' : α)', k: [[1, 29, 1], [1, 23, 1]]},
    {t: ' : Option α :=', k: [[1, 34, 1], [1, 28, 1]]},
    ...L.slice(1).map((t, i) => ({t, k: [[i + 2, 0, 1], [i + 2, 0, 1]] as Key[]})),
  ];
  const W = lerp(cardW(L, E1.s), cardW(SH, E1.s), smooth(p));
  const mk = S.ease('same', 12) * (1 - S.ease('share', 10, 20));
  const ev = EQUAL_EVALS.split('\n');
  return (<>
    <H at="few">Arguments of the same type</H>
    <Panel x={E1.x} y={E1.y} w={W} h={cardH(5, E1.s)} o={S.ease('few', 14)} />
    <div style={{position: 'absolute', inset: 0, opacity: S.ease('few', 14)}}><Pieces g={g} s={E1.s} ps={ps} st={[p]} /></div>
    {mk > 0 ? <Svg>{[22, 30].map(c => <rect key={c} x={g.col(c) - 3} y={g.under(1) + 2} width={3 * g.cw + 6} height={5} rx={2} fill={C.gold} opacity={mk} />)}</Svg> : null}
    <Lab x={E1.x} y={E1.y + cardH(5, E1.s) + 26} s={30} c={C.gold} o={S.ease('share', 14, 30)} wt={600}>x and y share one colon</Lab>
    <LeanCard x={E1.x} y={680} s={30} w={cardW(ev, 30)} lines={ev} at="worth" />
    <Reply x={E1.x + cardW(ev, 30) + 40} y={672} s={30} lines={EQUAL_OUT.split('\n')} at="worth" d={10} />
    <Illus x={E1.x + cardW(ev, 30) + 40} y={672 + replyGeom(0, 0, 30).h(2) + 12} t="for example" o={S.ease('worth', 10, 14)} />
  </>);
};

// ------------------------------------------------------------------ S0402 A leading dot
const E2 = {x: 100, y: 330, s: 26};
type Run = {t: string; a: number; b: number; pre?: boolean};
/** One line of the long mirror as runs: kept text (with its column before and after) and the BinTree prefixes that leave. */
const runsOf = (line: string): Run[] => {
  const out: Run[] = [];
  let i = 0, removed = 0, start = 0;
  while (i < line.length) {
    if (line.startsWith('BinTree.', i)) {
      if (i > start) out.push({t: line.slice(start, i), a: start, b: start - removed});
      const isMirror = line.startsWith('mirror', i + 8);
      const n = isMirror ? 8 : 7;
      out.push({t: line.slice(i, i + n), a: i, b: i - removed, pre: true});
      removed += n; i += n; start = i;
    } else i++;
  }
  if (start < line.length) out.push({t: line.slice(start), a: start, b: start - removed});
  return out;
};
export const S0402: React.FC = () => {
  const S = useS();
  const L = MIRROR_LONG.split('\n'), SH = MIRROR_SHORT.split('\n');
  const g = leanGeom(E2.x, E2.y, E2.s);
  const lv = S.on('leave') ? cl01((S.f - S.at('leave', 4)) / 36) : 0;
  const slide = smooth(cl01((lv - 0.35) / 0.65));
  const tagAt = {x: g.col(33), y: E2.y - 64};
  const rev = S.ease('review', 16) * (1 - S.ease('other', 14));
  const tagO = cl01((lv - 0.75) / 0.25) * (1 - rev);
  const other = S.ease('other', 16);
  const W = lerp(cardW(L, E2.s), cardW(SH, E2.s), slide);
  const rows = 3 + 2 * other;
  const pieces: React.ReactNode[] = [];
  let pi = 0;
  const dots: {x: number; y: number}[] = [];
  [1, 2].forEach(li => {
    runsOf(L[li]).forEach(r => {
      const y = g.line(li + 1);
      if (r.pre) {
        const x0 = g.col(r.a);
        const q = smooth(cl01(lv / 0.8));
        const x = lerp(x0, tagAt.x + 10, q), yy = lerp(y, tagAt.y, q) - Math.sin(Math.PI * q) * 60;
        const o = lv <= 0 ? 1 : 1 - cl01((q - 0.75) / 0.25);
        if (!r.t.endsWith('.')) dots.push({x: g.col(r.b), y});
        pieces.push(<Mono key={pi++} x={x} y={yy} s={E2.s} t={r.t} c={C.teal} o={o * S.ease('ns', 12) + (S.on('ns') ? 0 : 1) * o} />);
      } else pieces.push(<Mono key={pi++} x={g.col(lerp(r.a, r.b, slide))} y={y} s={E2.s} t={r.t} />);
    });
  });
  const ck = leanGeom(E2.x, 690, 28);
  return (<>
    <H at="ns">A leading dot</H>
    {/* the code review page: a grey browser frame round the card */}
    {rev > 0 ? <div style={{position: 'absolute', left: E2.x - 30, top: E2.y - 76, width: W + 60, height: cardH(3, E2.s) + 106, borderRadius: 14, background: '#3a3f4a', opacity: rev, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 18, top: 16, display: 'flex', gap: 10}}>{[0, 1, 2].map(i => <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: '#6a707c'}} />)}</div>
      <div style={{position: 'absolute', left: 110, top: 9, height: 32, width: 380, borderRadius: 8, background: '#262a32', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, lineHeight: '32px', paddingLeft: 14}}>code review</div>
    </div> : null}
    <Panel x={E2.x} y={E2.y} w={W} h={cardH(rows, E2.s)} o={S.ease('ns', 14)} />
    <div style={{position: 'absolute', inset: 0, opacity: S.ease('ns', 14)}}>
      <Mono x={g.col(0)} y={g.line(1)} s={E2.s} t={L[0]} />
      {pieces}
      {other > 0 ? <><Mono x={g.col(0)} y={g.line(5)} s={E2.s} t={SH[4]} o={other} /></> : null}
    </div>
    {/* the tag, pinned to the expected type */}
    {tagO > 0 ? <>
      <Svg><line x1={tagAt.x + 40} y1={tagAt.y + 40} x2={tagAt.x + 40} y2={g.line(1) + 4} stroke={C.teal} strokeWidth={2.5} opacity={tagO} /></Svg>
      <div style={{position: 'absolute', left: tagAt.x - 10, top: tagAt.y - 4, opacity: tagO, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, border: `2.5px solid ${C.teal}`,
        background: rgba(C.teal, 0.14), borderRadius: 10, padding: '0 14px'}}>BinTree</div>
    </> : null}
    {/* on the review page, the dots point nowhere */}
    {rev > 0 ? <Svg>{dots.map((d, i) => <circle key={i} cx={d.x + g.cw / 2} cy={d.y + g.lh * 0.62} r={13} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="4 4" opacity={S.ease('review', 12, 18) * rev} />)}</Svg> : null}
    <Lab x={E2.x} y={E2.y + cardH(3, E2.s) + 50} s={26} c={C.slate} o={S.ease('review', 12, 22) * rev} wt={600}>no Lean here: which type do the dots mean?</Lab>
    <LeanCard x={E2.x} y={690} s={28} w={cardW([EMPTY_CHECK], 28)} lines={[EMPTY_CHECK]} at="other" d={10} />
    <Reply x={E2.x + cardW([EMPTY_CHECK], 28) + 40} y={682} s={28} lines={[EMPTY_OUT]} at="other" d={24} />
    {S.on('other', 30) ? <Svg>
      <rect x={ck.col(8)} y={ck.under(1)} width={6 * ck.cw * S.ease('other', 12, 30)} height={4} fill={C.gold} />
      <rect x={ck.col(17)} y={ck.under(1)} width={11 * ck.cw * S.ease('other', 12, 36)} height={4} fill={C.teal} />
    </Svg> : null}
    <Lab x={E2.x} y={800} s={26} c={C.teal} o={S.ease('other', 12, 44)} wt={600}>the expected type, BinTree Nat, says where .empty lives</Lab>
  </>);
};

// ------------------------------------------------------------------ S0403 Or-patterns
const E3 = {x: 100, y: 260, s: 32};
export const S0403: React.FC = () => {
  const S = useS();
  const g = leanGeom(E3.x, E3.y, E3.s);
  const s1 = S.ease('same', 20, 40), s2 = S.ease('bar', 30, 10), s3 = S.ease('unnamed', 28, 4);
  const T = C.teal;
  // stages: WK1 → WK2 (prefixes go) → WK3 (the arms join) → WK4 (the argument unnamed)
  const ps: Piece[] = [
    {t: 'def Weekday.isWeekend', k: [[1, 0, 1], [1, 0, 1], [1, 0, 1], [1, 0, 1]]},
    {t: ' (day : Weekday) : Bool :=', k: [[1, 21, 1], [1, 21, 1], [1, 21, 1], [1, 21, 0]]},
    {t: ' : Weekday → Bool', k: [[1, 21, 0], [1, 21, 0], [1, 21, 0], [1, 21, 1]]},
    {t: '  match day with', k: [[2, 0, 1], [2, 0, 1], [2, 0, 1], [1.6, 0, 0]]},
    {t: '  | ', k: [[3, 0, 1], [3, 0, 1], [3, 0, 1], [2, 0, 1]]},
    {t: 'Weekday', c: T, k: [[3, 4, 1], [2.4, 4, 0], [2.4, 4, 0], [2.4, 4, 0]]},
    {t: '.saturday', k: [[3, 11, 1], [3, 4, 1], [3, 4, 1], [2, 4, 1]]},
    {t: ' => true', k: [[3, 20, 1], [3, 13, 1], [3, 23, 0], [2, 23, 0]]},
    {t: '|', k: [[4, 2, 1], [4, 2, 1], [3, 14, 1], [2, 14, 1]]},
    {t: 'Weekday', c: T, k: [[4, 4, 1], [3.4, 4, 0], [3.4, 4, 0], [3.4, 4, 0]]},
    {t: '.sunday', k: [[4, 11, 1], [4, 4, 1], [3, 16, 1], [2, 16, 1]]},
    {t: ' => true', k: [[4, 18, 1], [4, 11, 1], [3, 23, 1], [2, 23, 1]]},
    {t: '  | _ => false', k: [[5, 0, 1], [5, 0, 1], [4, 0, 1], [3, 0, 1]]},
  ];
  const rows = 5 - smooth(s2) - smooth(s3);
  const W = lerp(lerp(cardW(WK1.split('\n'), E3.s), cardW(['  | .saturday | .sunday => true', '  match day with', 'def Weekday.isWeekend (day : Weekday) : Bool :='], E3.s), smooth(s1)), cardW(WK4.split('\n'), E3.s), smooth(s3));
  const mk = S.ease('same', 12) * (1 - S.ease('bar', 8));
  const barGlow = S.on('bar', 20) ? interpolate(S.f, [S.at('bar', 20), S.at('bar', 30), S.at('bar', 60)], [0, 1, 0], CL) : 0;
  const bp = at(ps[8], [s1, s2, s3]);
  const ev = WK_EVALS.split('\n');
  return (<>
    <H at="match">Or-patterns</H>
    <Panel x={E3.x} y={E3.y} w={W} h={cardH(rows, E3.s)} o={S.ease('match', 14)} />
    <div style={{position: 'absolute', inset: 0, opacity: S.ease('match', 14)}}><Pieces g={g} s={E3.s} ps={ps} st={[s1, s2, s3]} /></div>
    {mk > 0 ? <Svg>{[[3, 21], [4, 19]].map(([ln, c]) => { const [l2, c2] = ln === 3 ? at(ps[7], [s1, 0, 0]) : at(ps[11], [s1, 0, 0]); void c; return <rect key={ln} x={g.col(c2 + 1) - 2} y={g.under(l2) + 2} width={7 * g.cw + 4} height={5} rx={2} fill={C.gold} opacity={mk} />; })}</Svg> : null}
    {barGlow > 0 ? <Svg><circle cx={g.col(bp[1]) + g.cw / 2} cy={g.line(bp[0]) + g.lh / 2} r={22} fill={rgba(C.gold, 0.25 * barGlow)} stroke={C.gold} strokeWidth={2.5} opacity={barGlow} /></Svg> : null}
    <LeanCard x={1380} y={E3.y} s={22} w={cardW(WEEKDAY.split('\n'), 22)} lines={WEEKDAY.split('\n')} at="wk" />
    <LeanCard x={E3.x} y={680} s={28} w={cardW(ev, 28)} lines={ev} at="three" />
    <Reply x={E3.x + cardW(ev, 28) + 40} y={672} s={28} lines={WK_OUT.split('\n')} at="three" d={6} />
    <Illus x={E3.x + cardW(ev, 28) + 40} y={672 + replyGeom(0, 0, 28).h(2) + 12} t="for example" o={S.ease('three', 10, 8)} />
    <Lab x={E3.x} y={E3.y + cardH(3, E3.s) + 30} s={28} c={C.text} o={S.ease('three', 12)} wt={600}>three lines</Lab>
  </>);
};

// ------------------------------------------------------------------ twin drop (S0404, S0405)
const FS = 28;
type Chip = {t: string; c?: string};
/** The two trays with their patterns' variables as chips at the inner ends, and the pattern written under each tray. */
const Trays: React.FC<{o: number; left: Chip[]; right: Chip[]; patL: string; patR: string; floor?: number; lit?: [number, number]; rose?: number}> = ({o, left, right, patL, patR, floor = TRAY.floor, lit = [0, 0], rose = 0}) => {
  const T = TRAY, wt = 14, dy = floor - TRAY.floor;
  const chipRow = (cs: Chip[], x0: number, x1: number, l: number) => (
    <div style={{position: 'absolute', left: x0, top: T.floor - 48 + dy, width: x1 - x0, height: 48, display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center'}}>
      {cs.map((c, i) => <div key={i} style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: c.c ?? C.text, border: `2px solid ${rgba(c.c ?? C.dim, 0.8)}`, background: rgba(c.c ?? C.dim, 0.12 + 0.2 * l),
        borderRadius: 8, padding: '4px 10px', whiteSpace: 'nowrap', boxShadow: l > 0 ? `0 0 ${14 * l}px ${rgba(C.green, 0.6 * l)}` : undefined}}>{c.t}</div>)}
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Svg>
        {[T.L, T.R].map(([a, b], i) => <path key={i} d={`M${a + wt / 2},${T.floor - T.wall + dy} L${a + wt / 2},${T.floor + dy} L${b - wt / 2},${T.floor + dy} L${b - wt / 2},${T.floor - T.wall + dy}`}
          fill={rgba(i && rose ? C.red : C.slate, 0.06 + 0.06 * (i ? rose : 0))} stroke={i && rose ? C.red : '#8a93a6'} strokeWidth={wt} strokeLinejoin="round" strokeLinecap="round" />)}
      </Svg>
      {chipRow(left, T.L[1] - wt - T.chipW, T.L[1] - wt, lit[0])}
      {chipRow(right, T.R[0] + wt, T.R[0] + wt + T.chipW, lit[1])}
      <Lab x={T.L[0]} w={T.L[1] - T.L[0]} center y={T.floor + 14 + dy} s={30} mono>{paintLean(patL, 'pl')}</Lab>
      <Lab x={T.R[0]} w={T.R[1] - T.R[0]} center y={T.floor + 14 + dy} s={30} mono>{paintLean(patR, 'pr')}</Lab>
    </div>
  );
};
/** The result body, and after the split its two copies, read from the bake; snapped flat once they've landed. */
const Copies: React.FC<{F: {x: number; y: number; a: number}[][]; t: number; text: string; w: number; dy?: number; o?: number; state?: [string, string]; split?: boolean}> = ({F, t, text, w, dy = 0, o = 1, state = ['', ''], split = true}) => {
  const fi = Math.max(0, Math.min(F.length - 1, Math.round(t)));
  const flat = smooth(cl01((t - 52) / 10));
  return (<>
    {(split && t >= 0 ? [0, 1] : [0]).map(k => {
      const b = t >= 0 ? F[fi][k] : {x: F[0][0].x, y: F[0][0].y, a: 0};
      const c = state[k] === 'ok' ? C.green : state[k] === 'bad' ? C.red : C.violet;
      return <div key={k} style={{position: 'absolute', left: b.x - w / 2, top: b.y - 26 + dy, width: w, height: 52, boxSizing: 'border-box', borderRadius: 10, opacity: o,
        transform: `rotate(${lerp(b.a, 0, flat)}rad)`, background: '#1c1f27', border: `3px solid ${c}`, boxShadow: `0 10px 22px rgba(0,0,0,0.45)${state[k] ? `, 0 0 16px ${rgba(c, 0.5)}` : ''}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: FS, fontWeight: 600, whiteSpace: 'pre', color: C.text}}>{paintLean(text, 'cp' + k)}</div>;
    })}
  </>);
};
const bodyW = (t: string) => Math.ceil(Array.from(t).length * FS * 0.6 + 34);

// ------------------------------------------------------------------ S0404 Names in or-patterns (Matter.js twin drop)
const E4 = {x: 100, y: 236, s: 28};
const FN = [
  {code: CONDENSE, res: 'x', L: [{t: 'x'}], R: [{t: 'x'}], pl: '.inl x', pr: '.inr x'},
  {code: STRINGY, res: 's!"It is {repr x}"', L: [{t: 'x : Nat', c: C.gold}], R: [{t: 'x : Weekday', c: C.violet}], pl: '.inl x', pr: '.inr x'},
  {code: GETALPHA, res: 'x', L: [{t: 'n'}, {t: 'x'}], R: [{t: 'n'}, {t: 'y'}], pl: '.inl (n, x)', pr: '.inr (n, y)'},
];
export const S0404: React.FC = () => {
  const S = useS();
  const bakes = useMemo(() => FN.map(f => bakeTwin(bodyW(f.res))), []);
  const k = S.on('alpha') ? 2 : S.on('types') ? 1 : 0;
  const sw = (cue: string) => S.ease(cue, 12);
  const f = FN[k];
  const drop = [S.at('copied', 8), S.at('types', 30), S.at('alpha', 24)][k];
  const t = S.f - drop;
  const appear = k === 0 ? S.ease('behind', 14) : sw(['', 'types', 'alpha'][k]);
  const landed = t >= 44;
  const state: [string, string] = k < 2 ? (landed ? ['ok', 'ok'] : ['', '']) : [landed ? 'ok' : '', S.on('fail') ? 'bad' : ''];
  const lit: [number, number] = [landed ? S.ease(drop + 44, 10) : 0, k < 2 && landed ? S.ease(drop + 44, 10) : 0];
  const lines = f.code.split('\n');
  const g = leanGeom(E4.x, E4.y, E4.s);
  const ri = lines[1].lastIndexOf('=> ') + 3;
  return (<>
    <H at="behind">Names in or-patterns</H>
    <div key={k} style={{position: 'absolute', inset: 0, opacity: appear}}>
      <LeanCard x={E4.x} y={E4.y} s={E4.s} w={cardW(lines, E4.s)} lines={lines} at={0} />
      <Svg><rect x={g.col(ri) - 4} y={g.line(2) + 2} width={(lines[1].length - ri) * g.cw + 8} height={g.lh - 4} rx={8} fill="none" stroke={C.violet} strokeWidth={2.5} /></Svg>
      <Lab x={g.col(ri) - 4} y={g.line(2) + g.lh + 8} s={22} c={C.violet} wt={600}>the shared result</Lab>
    </div>
    <Trays o={S.ease('behind', 14)} left={f.L} right={f.R} patL={f.pl} patR={f.pr} lit={lit} rose={k === 2 ? S.ease('fail', 10) : 0} />
    <div key={'c' + k} style={{position: 'absolute', inset: 0, opacity: appear}}>
      <Copies F={bakes[k]} t={t} text={f.res} w={bodyW(f.res)} state={state} />
    </div>
    <Lab x={TWIN_START.x - 260} w={520} center y={TWIN_START.y - 80} s={26} c={C.violet} o={S.ease('copied', 12) * (t < 0 ? 1 : 1 - cl01(t / 10))} wt={600}>copied into each pattern</Lab>
    <Lab x={E4.x + 900} y={E4.y + 10} s={28} c={C.text} o={S.ease('types', 12, 50) * (1 - S.ease('only', 10))} wt={600} w={760}>two types for x, Nat and Weekday: the result works for both</Lab>
    <Lab x={E4.x + 900} y={E4.y + 10} s={28} c={C.text} o={S.ease('only', 12, 6)} wt={600} w={760}>the result may use only names bound in every pattern</Lab>
    <Lab x={TRAY.R[0] + TRAY.chipW + 40} y={TRAY.floor - TRAY.wall - 54} s={26} c={C.red} o={S.ease('fail', 12)} wt={700}>no x here</Lab>
    <NopeG x={TRAY.R[0] - 40} y={TRAY.floor + 64} w={780} s={22} msg={[GETALPHA_ERR]} at="fail" d={8} />
    <Illus x={TRAY.L[0]} y={TRAY.floor + 70} t="illustration" o={S.ease('behind', 14)} />
  </>);
};

// ------------------------------------------------------------------ S0405 Some string (pause)
const E5 = {x: 100, y: 230, s: 28};
const START5 = {x: 960, y: 640};
export const S0405: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const code = [STR_DEF, '', ...GETSTRING.split('\n')];
  const g = leanGeom(E5.x, E5.y, E5.s);
  const F = useMemo(() => bakeTwin(bodyW('str'), 52, 80, START5, -5), []);
  const trays = S.ease('left', 14, -24);
  const tL = S.f - S.at('left', 6), tR = S.f - S.at('right', 6);
  const short = S.on('left', 56) ? S.ease('left', 14, 56) : 0;
  const long = S.on('glob') ? S.ease('glob', 30) : 0;
  const same = S.ease('same', 14);
  const callW = cardW([GETSTRING_R], 28);
  const strChipX = TRAY.L[1] - 14 - TRAY.chipW / 2 + 30, chipY = TRAY.floor - 24;
  // the long line: from the right copy, up the right side, along line 1 to def str
  const lx = 1800, ly = g.mid(1), endX = g.col(25);
  const lpath = `M${TRAY.R[1] - 140},${TRAY.floor - 54} L${TRAY.R[1] - 140},${TRAY.floor - TRAY.wall - 40} L${lx},${TRAY.floor - TRAY.wall - 40} L${lx},${ly} L${endX},${ly}`;
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}><H at="surprise">Some string</H></div>
    <LeanCard x={E5.x} y={E5.y} s={E5.s} w={cardW(code, E5.s)} lines={code} at="surprise" hl={[{at: 'str', a: 1, b: 1, c: C.gold, until: 'gts'}, {at: 'gts', a: 3, b: 4, c: C.violet, until: 'q'}]} />
    <LeanCard x={E5.x} y={460} s={28} w={callW} lines={[GETSTRING_R]} at="q" />
    <Question at="q" y={780}>The right-hand case: what does getTheString give?</Question>
    <Ring x={1720} y={620} />
    <Reply x={E5.x + callW + 40} y={452} s={28} lines={[{t: GETSTRING_OUT.split('\n')[1]}]} at="ans" />
    {/* the trays, called back from the twin drop */}
    {trays > 0 ? <>
      <Trays o={trays} left={[{t: 'n'}, {t: 'str', c: C.gold}]} right={[{t: 'n'}, {t: 'y'}]} patL=".inl (n, str)" patR=".inr (n, y)" lit={[short, 0]} />
      {S.on('left', 6) ? <Copies F={F} t={tL} text="str" w={bodyW('str')} state={[short > 0 ? 'ok' : '', '']} split={false} /> : null}
      {S.on('right', 6) ? <div style={{position: 'absolute', inset: 0}}><CopyR F={F} t={tR} /></div> : null}
      {short > 0 ? (() => { const L0 = F[F.length - 1][0], x1 = L0.x + 10, y1 = L0.y - 28, x2 = strChipX - 8, y2 = chipY - 26;
        return <Svg><path d={`M${x1},${y1} Q${(x1 + x2) / 2},${y1 - 90} ${x2},${y2}`} fill="none" stroke={C.green} strokeWidth={3} strokeDasharray="600" strokeDashoffset={600 * (1 - short)} /></Svg>; })() : null}
      {long > 0 ? <Svg><path d={lpath} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="3000" strokeDashoffset={3000 * (1 - long)} />
        <rect x={g.col(4) - 4} y={g.line(1) + 2} width={3 * g.cw + 8} height={g.lh - 4} rx={8} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={cl01((long - 0.8) / 0.2)} /></Svg> : null}
      <Lab x={lx - 330} y={TRAY.floor - TRAY.wall - 86} s={24} c={C.gold} o={long} wt={700}>no str here: the global one</Lab>
    </> : null}
    <Reply x={TRAY.L[0]} y={TRAY.floor + 60} s={24} lines={[GETSTRING_OUT.split('\n')[0]]} title="left-hand case" w={300} at="same" o={same} />
    <Reply x={TRAY.R[0]} y={TRAY.floor + 60} s={24} lines={[GETSTRING_OUT.split('\n')[1]]} title="right-hand case" w={300} at="same" d={6} o={same} />
  </>);
};
/** The right-hand copy alone (the bake's second body). */
const CopyR: React.FC<{F: {x: number; y: number; a: number}[][]; t: number}> = ({F, t}) => {
  const G = F.map(fr => [fr[1], fr[1]]);
  return <Copies F={G} t={t} text="str" w={bodyW('str')} state={['', '']} split={false} />;
};
