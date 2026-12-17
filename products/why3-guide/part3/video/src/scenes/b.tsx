// Chapters 2 and 3: the loop version of the search, and N-queens' row check.
import React from 'react';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, H, Svg, Ring, Arrow, rgba, useS} from '../kit';
import {Code, GoalChip, Fx, W} from '../series';
import {Txt, Prov, CornerKey, Cell, Links, QueenG, Squares, Freeze, lerp, clamp01, LILAC, ROSE, lineY, HATCH} from '../p3';
import {LIST_A, LOOP_A, SOL8, SOL5, RAISE_BOARD, checkRaise} from '../model';

// ---------------------------------------------------------------- S0201 head, tail and absurd (roughenEdges: the road that doesn't exist)
const HEAD_TAIL = `let head (l: list 'a) : 'a
  requires { l <> Nil } ensures { hd l = Some result }
= match l with Nil -> absurd | Cons h _ -> h end

let tail (l: list 'a) : list 'a
  requires { l <> Nil } ensures { tl l = Some result }
= match l with Nil -> absurd | Cons _ t -> t end`;
const PathBox: React.FC<{t: string; c: string}> = ({t, c}) => (
  <div style={{position: 'absolute', left: 20, top: 20, width: 360, height: 92, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${c}`, background: '#1d2747',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{t}</div>
);
export const S0201: React.FC = () => {
  const S = useS();
  const hl = S.on('tail') ? [5, 6, 7] : S.on('never') ? [3] : S.on('head') ? [1, 2, 3] : [];
  const crumble = S.ease('never', 36);
  const lit = S.lin('rules', 12);
  const gy = 520;
  return (
    <>
      <H color={C.blue}>head, tail and absurd</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={HEAD_TAIL} size={26} w={960} hl={hl} hlColor={S.on('never') && !S.on('tail') ? ROSE : C.gold} /></div>
      <Txt x={100} y={600} s={28} c={C.dim} at="loop" width={960}>a while loop needs references, and the library's hd and tl, which return options because they're partial</Txt>
      <Txt x={100} y={700} s={28} c={C.dim} at="pre" width={960}>inside the loop: preconditions instead of options</Txt>
      <Txt x={100} y={780} s={32} c={C.gold} at="never">absurd: unreachable code; its goal is false</Txt>
      {/* head's match: an entrance gate and two paths */}
      {S.on('head') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('head', 12)}}>
        <div style={{position: 'absolute', left: 1080, top: 300, whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, padding: '4px 12px', borderRadius: 10,
          background: rgba(C.teal, 0.12 + 0.3 * lit), border: `2px solid ${rgba(C.teal, 0.5 + 0.5 * lit)}`, boxShadow: lit ? `0 0 ${30 * lit}px ${rgba(C.teal, 0.7)}` : undefined}}>requires {'{'} l {'<>'} Nil {'}'}</div>
        <Svg>
          <rect x={1150} y={380} width={16} height={280} rx={6} fill={C.teal} />
          <rect x={1196} y={380} width={16} height={280} rx={6} fill={C.teal} />
          <path d={`M1212,${gy} C1300,${gy} 1320,436 1420,436`} fill="none" stroke={C.slate} strokeWidth={6} />
          <path d={`M1212,${gy} C1300,${gy} 1320,636 1420,636`} fill="none" stroke={C.slate} strokeWidth={6} strokeDasharray={S.on('never') ? '10 10' : undefined} opacity={1 - 0.5 * crumble} />
        </Svg>
        <Fx x={1400} y={370} w={400} h={132} effects={[]}><PathBox t="Cons h _ -> h" c={C.slate} /></Fx>
        <Fx x={1400} y={570} w={400} h={132} effects={S.on('never') ? [roughenEdges({amount: crumble, border: lerp(2, 38, crumble), scale: 0.09, seed: 41})] : []}>
          <PathBox t="Nil -> absurd" c={S.on('never') ? ROSE : C.slate} />
        </Fx>
      </div> : null}
      <Svg>{S.on('rules') ? <Arrow x1={1300} y1={350} x2={1600} y2={706} at="rules" color={C.teal} w={4} bend={-60} /> : null}</Svg>
      {S.on('goal') ? <div style={{position: 'absolute', left: 1560, top: 690, opacity: S.lin('goal', 10), color: C.text}}>
        <GoalChip name="false" status="proved" from="unknown" at="rules" size={30} />
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 The loop and its variant (the shrinking bracket)
export const SEARCH_LOOP = `let search_loop (l: list int) : int
  ensures { ... same postcondition as in search_list ... }
= let i = ref 0 in
  let s = ref l in
  while not (is_nil !s) && head !s <> 0 do
    invariant { ... }
    variant   { !s }
    i := !i + 1;
    s := tail !s
  done;
  !i`;
export const S0202: React.FC = () => {
  const S = useS();
  const x0 = 1120, step = 130, cw = 100;
  const k = (S.on('step') ? S.ease('step', 16) : 0) + (S.on('step', 26) ? S.ease('step', 16, 26) : 0);
  const kk = Math.round(k);
  const st = LOOP_A[Math.min(kk, LOOP_A.length - 1)];
  const bl = x0 + k * step, br = x0 + 4 * step + cw;
  const pulse = 0.5 + 0.5 * Math.sin((S.f - S.at('left')) / 5);
  const hl = S.on('left') ? (pulse > 0.4 ? [6] : []) : S.on('post') ? [2] : S.on('vs') ? [7] : S.on('stop') ? [5] : [];
  const glow = S.lin('vs', 10);
  return (
    <>
      <H color={C.blue}>The loop and its variant</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={SEARCH_LOOP} size={26} w={960} hl={hl} hlColor={S.on('left') || S.on('stop') && !S.on('vs') ? C.amber : S.on('vs') && !S.on('post') ? LILAC : C.gold} /></div>
      <Svg><Links x0={x0} y={350} step={step} cw={cw} n={5} o={S.lin('loop', 12)} /></Svg>
      {LIST_A.map((v, i) => <Cell key={i} x={x0 + i * step} y={300} v={v} w={cw} h={100} s={44} o={S.lin('loop', 12, i * 3)}
        c={S.on('stop') && i === 2 ? C.amber : C.slate} hatch={0} />)}
      {S.on('loop') ? <Svg>
        <g opacity={S.lin('loop', 12, 14)}>
          <path d={`M${bl},430 L${bl},450 L${br},450 L${br},430`} fill="none" stroke={C.teal} strokeWidth={5} />
          <text x={(bl + br) / 2} y={496} textAnchor="middle" fill={glow > 0 ? LILAC : C.teal} fontFamily={MONO} fontWeight={700} fontSize={30}>{`s: length ${st.s.length}`}</text>
        </g>
      </Svg> : null}
      {S.on('loop') ? <div style={{position: 'absolute', left: x0, top: 540, padding: '10px 22px', borderRadius: 14, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12),
        fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, opacity: S.lin('loop', 12, 18)}}>{`i = ${st.i}`}</div> : null}
      <Txt x={x0 + 200} y={550} s={28} c={C.amber} at="stop">head s = 0: stop</Txt>
      {S.on('vs') ? <div style={{position: 'absolute', left: x0, top: 660, padding: '10px 22px', borderRadius: 14, border: `3px solid ${LILAC}`, background: rgba(LILAC, 0.1 + 0.15 * glow),
        boxShadow: `0 0 ${24 * glow}px ${rgba(LILAC, 0.6)}`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, opacity: glow}}>
        {`variant { !s }: ${LOOP_A.map(x => x.s.length).join(' → ')}`}</div> : null}
      <Txt x={x0} y={770} s={28} c={C.dim} at="var" width={700}>a loop's variant: strictly smaller on every pass</Txt>
      <Txt x={x0} y={870} s={30} c={C.amber} at="left">the invariant: left for us to write</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Pause: what invariant?
export const S0203: React.FC = () => (
  <Freeze>
    <H color={C.amber}>Pause: what invariant?</H>
    <Txt x={100} y={240} s={40} w={700}>What loop invariant makes the proof go through?</Txt>
    <div style={{position: 'absolute', left: 100, top: 320}}><Code code={SEARCH_LOOP} size={26} w={960} hl={[6]} hlColor={C.amber} /></div>
    <Txt x={1140} y={360} s={30} c={C.dim} width={640}>Think about what i and s mean at the top of each pass.</Txt>
    <Ring x={1460} y={680} />
  </Freeze>
);

// ---------------------------------------------------------------- S0204 One invariant that works (the scissor cut)
const OUR_INV = `invariant { 0 <= !i /\\ !i + length !s = length l }
invariant { forall j. 0 <= j -> nth j !s = nth (!i + j) l }
invariant { forall j. 0 <= j < !i -> nth j l <> Some 0 }`;
export const S0204: React.FC = () => {
  const S = useS();
  const x0 = 560, step = 160, cw = 120, yl = 480, ys = 690;
  const cx = (i: number) => x0 + cw / 2 + i * step;
  // p = the cut's index: 1 as the general picture, back to 0 for 'start', 1 for 'pass', 2 when the zero sits under it
  const p = 1 - S.ease('start', 20) + S.ease('pass', 20) + S.ease('sits', 20);
  const ip = Math.round(p);
  const sx = x0 + p * step - 20;
  const sOp = (k: number) => clamp01(k + 1 - p);
  const drop = S.ease('dropped', 22);
  const hl = S.on('ours') ? [] : S.on('third') ? [3] : S.on('dropped') ? [2] : S.on('second') ? [1, 2] : S.on('first') ? [1] : [];
  const checkedW = sx - x0 + 20;
  return (
    <>
      <H color={C.green}>One invariant that works</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={OUR_INV} size={28} w={1200} hl={hl} hlColor={W.proved} /></div>
      <Prov x={1330} y={262} t="illustration: written for this video" />
      <Txt x={x0 - 90} y={yl + 36} s={36} mono c={C.dim} at="three">l</Txt>
      <Svg><Links x0={x0} y={yl + 60} step={step} cw={cw} n={5} o={S.lin('three', 12)} /></Svg>
      {LIST_A.map((v, i) => <Cell key={i} x={x0 + i * step} y={yl} v={v} w={cw} h={120} o={S.lin('three', 12, i * 3)}
        hatch={i === 0 ? Math.min(S.ease('third', 18), clamp01(p)) : i === 1 ? clamp01(p - 1) : 0} c={S.on('sits') && i === 2 ? C.gold : C.slate} />)}
      {S.on('three') ? <Svg>
        <g opacity={S.lin('three', 12, 10)}>
          <line x1={sx} y1={lerp(380, yl - 30, S.ease('three', 16, 10))} x2={sx} y2={lerp(380, yl + 150, S.ease('three', 16, 10))} stroke={C.gold} strokeWidth={5} strokeDasharray="12 10" />
          <text x={sx + 6} y={yl - 40} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28}>{`✂ i = ${ip}`}</text>
        </g>
      </Svg> : null}
      <Txt x={x0 + checkedW / 2 - 20} y={yl - 46} center width={200} s={26} c={C.dim} at="three" d={18} o={clamp01(p)}>checked</Txt>
      {/* s, lifted out and laid under l: s[j] under l[i + j] */}
      {S.on('dropped') ? <>
        <Svg>{[0, 1, 2, 3, 4].map(i => <line key={i} x1={cx(i)} y1={yl + 128} x2={cx(i)} y2={lerp(yl + 128, ys - 8, drop)} stroke={rgba(C.teal, 0.55)} strokeWidth={3} strokeDasharray="6 8"
          opacity={sOp(i)} />)}</Svg>
        {[0, 1, 2, 3, 4].map(i => sOp(i) > 0.01 ? <Cell key={i} x={x0 + i * step} y={lerp(yl, ys, drop)} v={LIST_A[i]} w={cw} h={110} s={44} c={C.teal} o={sOp(i) * S.lin('dropped', 8)} /> : null)}
        <Txt x={x0 + p * step - 70} y={ys + 34} s={36} mono c={C.teal} o={drop}>s</Txt>
        {[0, 1, 2, 3, 4].map(i => <Txt key={i} x={cx(i)} y={ys + 118} center width={120} s={24} mono c={C.teal} o={drop * sOp(i)}>{`j=${i - ip}`}</Txt>)}
      </> : null}
      <Txt x={100} y={ys + 10} s={26} c={C.dim} at="dropped" d={10} width={330}>element j of s is element i + j of l</Txt>
      <Txt x={100} y={880} s={30} c={C.text} at="start" out="pass">start: i = 0 and s = l, so all three hold</Txt>
      <Txt x={100} y={880} s={30} c={C.text} at="pass" out="end">each pass: one non-zero element moves into the checked part</Txt>
      <Txt x={100} y={880} s={30} c={C.text} at="end">stop: s empty ⇒ no zero; head s = 0 ⇒ the zero is at index i</Txt>
      <Txt x={100} y={940} s={30} c={C.gold} at="ours">checked on 20,000 random lists, not by Why3</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0301 The puzzle and the board (board folds into its array)
const NQ_HEAD = `module NQueens
  use int.Int
  use array.Array`;
export const S0301: React.FC = () => {
  const S = useS();
  const bx = 760, by = 250, sq = 72, n = 8;
  const fold = (r: number) => S.ease('array', 24, r * 5);
  const slide = (r: number) => S.ease('array', 22, 50 + r * 3);
  const br = S.ease('one', 16);
  return (
    <>
      <H color={C.gold}>The puzzle and the board</H>
      <Txt x={100} y={250} s={30} width={600} at="puzzle" d={6}>place N queens so none can capture another; return a placement, or say there is none</Txt>
      <div style={{position: 'absolute', left: 100, top: 420, opacity: S.lin('puzzle', 12, 12)}}><Code code={NQ_HEAD} size={28} w={560} /></div>
      <Txt x={100} y={600} s={30} width={600} at="array"><span style={{fontFamily: MONO, color: C.gold}}>board[i]</span> = the column of the queen on row i</Txt>
      <Prov x={100} y={720} at="puzzle" d={20} t="illustration: a real solution" />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('puzzle', 12)}}>
        {Array.from({length: n}, (_, r) => {
          const p = fold(r), q = SOL8[r], xq = bx + q * sq;
          const xa = lerp(xq, bx, slide(r));
          return (
            <g key={r}>
              {Array.from({length: n}, (_, c) => c === q ? null : (
                <rect key={c} x={lerp(bx + c * sq, xq, p)} y={by + r * sq} width={sq} height={sq} fill={(r + c) % 2 ? '#26314f' : '#3b4870'} opacity={1 - p} />
              ))}
              <rect x={xa} y={by + r * sq} width={sq} height={sq} fill={p > 0.5 ? rgba(C.gold, 0.2) : (r + q) % 2 ? '#26314f' : '#3b4870'} stroke={p > 0.5 ? C.gold : 'none'} strokeWidth={3} />
              <QueenG x={xa + sq / 2} y={by + r * sq + sq / 2} s={sq * 0.8} o={1 - clamp01((p - 0.4) * 2.5)} />
              <text x={xa + sq / 2} y={by + r * sq + sq / 2 + 13} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={38} opacity={clamp01((p - 0.5) * 2.5)}>{q}</text>
              <text x={bx - 24} y={by + r * sq + sq / 2 + 10} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={26} opacity={S.lin('array', 12, 60)}>{r}</text>
            </g>
          );
        })}
        {S.on('array', 60) ? <text x={bx - 24} y={by - 16} textAnchor="end" fill={C.dim} fontFamily={FONT} fontSize={24} opacity={S.lin('array', 12, 60)}>row</text> : null}
        {br > 0 ? <g opacity={br}>
          <path d={`M${bx + sq + 20},${by} L${bx + sq + 40},${by} L${bx + sq + 40},${by + n * sq} L${bx + sq + 20},${by + n * sq}`} fill="none" stroke={C.teal} strokeWidth={5} />
          <text x={bx + sq + 60} y={by + n * sq / 2 + 10} fill={C.teal} fontFamily={FONT} fontWeight={700} fontSize={32}>one slot per row: one queen per row, built in</text>
        </g> : null}
      </svg>
      <Txt x={100} y={880} s={30} c={C.dim} at="bt">backtracking: place a queen on each row in turn, and back up when stuck</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0302 When do two queens clash? (sight lines)
const CONSISTENT = `predicate consistent_row (board: array int) (pos: int) (q: int) =
  board[q] <> board[pos] /\\
  board[q] - board[pos] <> pos - q /\\
  board[pos] - board[q] <> pos - q

predicate is_consistent (board: array int) (pos: int) =
  forall q. 0 <= q < pos -> consistent_row board pos q`;
export const S0302: React.FC = () => {
  const S = useS();
  const bx = 1300, by = 280, sq = 96, n = 5, pos = 3, q = 1;
  const ctr = (r: number): [number, number] => [bx + SOL5[r] * sq + sq / 2, by + r * sq + sq / 2];
  const [qx, qy] = ctr(pos);
  const line = (x2: number, y2: number, at: string, d: number, key: string) => {
    if (!S.on(at, d)) return null;
    const p = S.ease(at, 16, d), dark = S.lin(at, 14, d + 24);
    return <line key={key} x1={qx} y1={qy} x2={lerp(qx, x2, p)} y2={lerp(qy, y2, p)} stroke={dark > 0.5 ? '#56607e' : C.teal} strokeWidth={6} strokeLinecap="round" opacity={1 - 0.4 * dark} />;
  };
  const hl = S.on('isc') ? [6, 7] : [S.on('cols', 24) ? 2 : 0, S.on('diag', 24) ? 3 : 0, S.on('diag', 30) ? 4 : 0].filter(Boolean);
  const others = S.lin('isc', 12);
  return (
    <>
      <H color={C.gold}>When do two queens clash?</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={CONSISTENT} size={25} w={1100} hl={hl} hlColor={W.proved} /></div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('pair', 12)}}>
        <Squares x={bx} y={by} n={n} sq={sq} />
        {[0, 1, 2, 3].map(r => <QueenG key={r} x={ctr(r)[0]} y={ctr(r)[1]} s={sq * 0.78} o={r === pos || r === q ? 1 : 0.3 + 0.7 * others} c={r === pos ? C.amber : C.gold} />)}
        {line(qx, by, 'cols', 0, 'v')}
        {line(bx, qy - (qx - bx), 'diag', 0, 'dl')}
        {line(bx + n * sq, qy - (bx + n * sq - qx), 'diag', 8, 'dr')}
        {[0, 1, 2].map(r => line(ctr(r)[0], ctr(r)[1], 'isc', r * 4, 'f' + r))}
        <text x={bx + n * sq + 18} y={ctr(pos)[1] + 10} fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={28}>pos</text>
        <text x={bx + n * sq + 18} y={ctr(q)[1] + 10} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28}>q</text>
      </svg>
      <Txt x={bx} y={by + n * sq + 20} s={26} c={C.dim} at="pair">pos = 3, q = 1, pos − q = 2</Txt>
      <Prov x={bx} y={by + n * sq + 70} at="pair" d={10} />
      <Txt x={100} y={600} s={28} c={C.dim} at="cols">column: different</Txt>
      <Txt x={100} y={650} s={28} c={C.dim} at="diag">diagonals: neither column difference equals pos − q</Txt>
      <Txt x={100} y={720} s={30} c={W.proved} at="isc">is_consistent: row pos against every earlier row</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Leaving the loop early (the thrown ball)
const CHECK_BODY = `= try
    for q = 0 to pos - 1 do
      invariant {
        forall j:int. 0 <= j < q -> consistent_row board pos j
      }
      let bq   = board[q]   in
      let bpos = board[pos] in
      if bq        = bpos    then raise (Inconsistent q);
      if bq - bpos = pos - q then raise (Inconsistent q);
      if bpos - bq = pos - q then raise (Inconsistent q)
    done;
    True`;
const RB = checkRaise(RAISE_BOARD, 3)!;
export const S0303: React.FC = () => {
  const S = useS();
  const cy = 330, sz = 25;
  const fly = S.ease('raise', 36, 4);
  const flying = S.on('raise', 4) && fly < 1;
  const y9 = lineY(cy, sz, 8 + RB.test) + sz * 0.7;
  const p0: [number, number] = [930, y9], pc: [number, number] = [1330, 520], p1: [number, number] = [1180, 896];
  const bez = (t: number) => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * pc[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * pc[1] + t * t * p1[1]];
  const [bx, by] = bez(fly);
  const hl = flying ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : S.on('inv') ? [3, 4, 5] : S.on('fin') ? [12] : S.on('raise') ? [8 + RB.test] : S.on('scan') ? [2] : [];
  const hc = flying ? W.code : S.on('inv') || S.on('fin') ? W.proved : S.on('raise') ? ROSE : C.gold;
  return (
    <>
      <H color={C.gold}>Leaving the loop early</H>
      <CornerKey name="N-queens" label="raise" at="exc" />
      <div style={{position: 'absolute', left: 100, top: 250, opacity: S.lin('exc', 12)}}><Code code="exception Inconsistent int" size={26} w={560} /></div>
      <Txt x={700} y={262} s={28} c={C.dim} at="exc" d={20}>carries an int: the attacker's row</Txt>
      <div style={{position: 'absolute', left: 100, top: cy}}><Code code={CHECK_BODY} size={sz} w={1100} hl={hl} hlColor={hc} dimOthers={flying} /></div>
      <Svg>
        <path d={`M1212,${lineY(cy, sz, 2)} L1232,${lineY(cy, sz, 2)} L1232,${lineY(cy, sz, 12)} L1212,${lineY(cy, sz, 12)}`} fill="none" stroke={C.dim} strokeWidth={4} opacity={S.lin('scan', 12)} />
        {S.on('scan') ? <text x={1246} y={(lineY(cy, sz, 2) + lineY(cy, sz, 12)) / 2} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26} opacity={S.lin('scan', 12)}>loop</text> : null}
      </Svg>
      {S.on('raise') ? <>
        <div style={{position: 'absolute', left: 1250, top: 850, width: 440, height: 92, boxSizing: 'border-box', borderRadius: '18px 18px 46px 46px', border: `4px solid ${'#b78b5a'}`,
          background: 'rgba(183,139,90,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin('raise', 10)}}>with Inconsistent q -&gt;</div>
        <div style={{position: 'absolute', left: bx - 56, top: by - 56, width: 112, height: 112, borderRadius: 56, background: `radial-gradient(circle at 35% 35%, #ff9aa0, ${ROSE})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.bg, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>{`q = ${RB.q}`}</div>
      </> : null}
      <Txt x={1300} y={420} s={28} c={C.dim} at="scan" width={480}>scan rows 0 to pos − 1, inside a try</Txt>
      <Txt x={1300} y={640} s={28} c={W.proved} at="fin" width={480}>loop finishes: the answer is True</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0304 The handler, the cut and the contract (brightness: the stepping stone)
const CHECK_FULL = `let check_is_consistent (board: array int) (pos: int) : bool
  requires { 0 <= pos < length board }
  ensures  { result <-> is_consistent board pos }
= try
    ...
  with Inconsistent q ->
    assert { not (consistent_row board pos q) };
    False
  end`;
export const S0304: React.FC = () => {
  const S = useS();
  const hl = S.on('both') ? [3] : S.on('contract') ? [2, 3] : S.on('stone') ? [7] : S.on('handler') ? [6, 7] : [];
  const drop = S.ease('stone', 18);
  const bright = S.ease('stone', 20, 22);
  const arrows = S.ease('both', 14);
  const ly3 = lineY(250, 26, 3) + 18;
  return (
    <>
      <H color={C.gold}>The handler, the cut and the contract</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={CHECK_FULL} size={26} w={1060} hl={hl} hlColor={S.on('contract') ? C.gold : W.proved} /></div>
      <Txt x={1200} y={lineY(250, 26, 7) - 4} s={28} c={W.proved} at="stone" d={20}>proved here, then assumed: a cut</Txt>
      {S.on('both') ? <Svg>
        <g opacity={arrows}>
          <line x1={1210} y1={ly3} x2={1210 + 200 * arrows} y2={ly3} stroke={C.gold} strokeWidth={6} />
          <polygon points={`${1196},${ly3} ${1216},${ly3 - 12} ${1216},${ly3 + 12}`} fill={C.gold} />
          <polygon points={`${1224 + 200 * arrows},${ly3} ${1204 + 200 * arrows},${ly3 - 12} ${1204 + 200 * arrows},${ly3 + 12}`} fill={C.gold} />
          <text x={1450} y={ly3 + 10} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={28}>both directions</text>
        </g>
      </Svg> : null}
      {/* the river: the handler's state on one bank, the contract on the other */}
      {S.on('handler') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('handler', 12, 10)}}>
        <div style={{position: 'absolute', left: 700, top: 700, width: 540, height: 230, borderRadius: 30, background: `repeating-linear-gradient(180deg, ${rgba(C.blue, 0.22)} 0 14px, ${rgba(C.blue, 0.12)} 14px 28px)`}} />
        <div style={{position: 'absolute', left: 120, top: 780, color: C.text}}><GoalChip name="in the handler" status="pending" size={28} /></div>
        <div style={{position: 'absolute', left: 1270, top: 780, color: C.text}}><GoalChip name="result <-> is_consistent" status="proved" from="unknown" at="assumed" size={28} /></div>
      </div> : null}
      {S.on('stone') ? <>
        <Fx x={760} y={lerp(560, 770, drop)} w={420} h={110} effects={[brightness({amount: 0.55 * bright})]}>
          <div style={{position: 'absolute', left: 10, top: 10, width: 400, height: 90, borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 35%, #8a90a3, #4a5068)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#10142a'}} />
        </Fx>
        {/* the stone's word sits above the effect, so the brightening never washes it out */}
        <div style={{position: 'absolute', left: 770, top: lerp(560, 770, drop) + 10, width: 400, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#10142a'}}>assert</div>
        <div style={{position: 'absolute', left: 860, top: 900, color: C.text, opacity: S.lin('stone', 10, 22)}}><GoalChip name="assert" status="proved" from="pending" at={S.at('stone', 22)} size={26} /></div>
      </> : null}
      <Svg>
        {S.on('handler', 10) ? <Arrow x1={530} y1={806} x2={765} y2={822} at="stone" d={20} color={C.dim} w={4} /> : null}
        {S.on('assumed') ? <Arrow x1={1180} y1={822} x2={1265} y2={806} at="assumed" color={W.proved} w={5} /> : null}
      </Svg>
    </>
  );
};
