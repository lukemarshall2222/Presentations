// Chapter 4: the N-queens search.
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Code, GoalChip, Fx, W} from '../series';
import {Txt, Prov, QueenG, Squares, Freeze, lerp, clamp01, ROSE, HATCH} from '../p3';
import {SOL8, COUNTS, RAISES, N6, PRE6, ROW2, OLD_BOARD, NEW_BOARD, DEAD} from '../model';

// ---------------------------------------------------------------- S0401 Partial solutions (two combs)
const PARTIAL = `predicate is_board (board: array int) (pos: int) =
  forall q. 0 <= q < pos -> 0 <= board[q] < length board

predicate solution (board: array int) (pos: int) =
  is_board board pos /\\
  forall q. 0 <= q < pos -> is_consistent board q

predicate eq_board (b1 b2: array int) (pos: int) =
  forall q. 0 <= q < pos -> b1[q] = b2[q]`;
const B1 = SOL8, B2 = [0, 4, 7, 2, 0, 1, 5, 6];
const Comb: React.FC<{x: number; y: number; vals: number[]; c: string; cols?: (string | null)[]; o?: number; name: string}> = ({x, y, vals, c, cols = [], o = 1, name}) => (
  <g opacity={o}>
    <rect x={x - 10} y={y - 18} width={8 * 72 - 26} height={18} rx={6} fill={c} />
    {vals.map((v, r) => <rect key={r} x={x + r * 72} y={y} width={26} height={30 + v * 22} rx={5} fill={cols[r] ?? c} />)}
    <text x={x - 24} y={y - 2} textAnchor="end" fill={c} fontFamily={MONO} fontWeight={700} fontSize={30}>{name}</text>
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const hl = S.on('eq') ? [8, 9] : S.on('sol') ? [4, 5, 6] : S.on('isb') ? [1, 2] : [];
  const x = 1230, y1 = 330, y2 = 620;
  const mesh = S.ease('mesh', 26);
  const yb = lerp(y2, y1, mesh);
  const done = mesh > 0.98;
  const dv = S.ease('eq', 16);
  const dx = x + 3 * 72 - 23;
  return (
    <>
      <H color={C.gold}>Partial solutions</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={PARTIAL} size={25} w={1060} hl={hl} hlColor={C.gold} /></div>
      <Txt x={100} y={640} s={30} c={C.dim} at="partial" width={1000}>a partial solution: a board filled in up to row pos</Txt>
      <Txt x={100} y={700} s={30} c={C.dim} at="sol" width={1000}>a full solution: <span style={{fontFamily: MONO, color: C.text}}>solution board n</span></Txt>
      <Txt x={100} y={780} s={30} c={C.gold} at="eq" width={1000}>the search won't change the prefix it's given</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('partial', 12)}}>
        <Comb x={x} y={y1} vals={B1} c={C.gold} name="b1" cols={B1.map((v, r) => done ? (r < 3 ? W.proved : '#5d6684') : null)} />
        <Comb x={x} y={yb} vals={B2} c={C.teal} o={done ? 0.55 : 0.9} name={mesh > 0.12 ? '' : 'b2'} cols={B2.map((v, r) => done ? (r < 3 ? W.proved : '#5d6684') : null)} />
        {dv > 0 ? <g opacity={dv}>
          <line x1={dx} y1={lerp(200, 290, dv)} x2={dx} y2={lerp(200, 860, dv)} stroke={C.text} strokeWidth={4} strokeDasharray="12 10" />
          <text x={dx + 12} y={300} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>pos = 3</text>
        </g> : null}
      </svg>
      <Txt x={x} y={880} s={26} c={C.dim} at="partial" d={10} width={580}>one tooth per row; its length is the column</Txt>
      <Txt x={x - 40} y={560} s={26} c={W.proved} at="mesh" d={26}>rows 0–2 match</Txt>
      <Txt x={x + 260} y={600} s={26} c={C.dim} at="mesh" d={30}>below: doesn't matter</Txt>
      <Prov x={1600} y={250} at="partial" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- S0402 Success is an exception (two exits, signs flip)
const BT_HEAD = `exception Solution

let rec bt_queens (board: array int) (n: int) (pos: int) : unit
  variant  { n - pos }
  requires { 0 <= pos <= n = length board }
  requires { solution board pos }`;
const Sign: React.FC<{x: number; y: number; flip: number; before: React.ReactNode; after: React.ReactNode; c: string}> = ({x, y, flip, before, after, c}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 380, height: 104, transform: `scaleY(${Math.max(0.04, Math.abs(Math.cos(Math.PI * flip)))})`,
    boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${flip > 0.5 ? c : C.slate}`, background: flip > 0.5 ? rgba(c, 0.16) : C.panel2,
    display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: FONT, fontSize: 27, fontWeight: 700, lineHeight: 1.2, color: C.text}}>{flip > 0.5 ? after : before}</div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const hl = S.on('req') ? [5, 6] : S.on('var') ? [4] : S.on('bt') ? [3] : S.on('sol') ? [1] : [];
  const fl = S.ease('flip', 22);
  const steps = S.on('var') ? Math.min(2, Math.floor((S.f - S.at('var')) / 16)) : 0;
  const bx = 1200, by = 320;
  return (
    <>
      <H color={C.gold}>Success is an exception</H>
      <div style={{position: 'absolute', left: 100, top: 260}}><Code code={BT_HEAD} size={26} w={1080} hl={hl} hlColor={C.gold} /></div>
      {S.on('sol') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('sol', 12)}}>
        <div style={{position: 'absolute', left: bx, top: by, width: 240, height: 440, boxSizing: 'border-box', borderRadius: 18, border: `4px solid ${C.blue}`, background: rgba(C.blue, 0.1),
          display: 'flex', justifyContent: 'center', paddingTop: 20, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>bt_queens</div>
        {/* upper exit: a doorway; lower exit: a hatch */}
        <div style={{position: 'absolute', left: bx + 226, top: by + 70, width: 28, height: 120, background: C.bg, borderLeft: `6px solid ${C.slate}`, borderTop: `6px solid ${C.slate}`, borderBottom: `6px solid ${C.slate}`}} />
        <div style={{position: 'absolute', left: bx + 222, top: by + 290, width: 36, height: 80, borderRadius: 6, background: `repeating-linear-gradient(135deg, ${rgba(C.gold, 0.7)} 0 8px, ${rgba(C.gold, 0.2)} 8px 16px)`, border: `4px solid ${C.gold}`}} />
        <Sign x={bx + 280} y={by + 78} flip={fl} c={C.dim} before="normal return" after={<span>returned normally:<br />nothing found</span>} />
        <Sign x={bx + 280} y={by + 280} flip={fl} c={C.gold} before={<span>exception <span style={{fontFamily: MONO}}>Solution</span></span>} after={<span>raised <span style={{fontFamily: MONO}}>Solution</span>:<br />found one</span>} />
      </div> : null}
      {S.on('var') ? <div style={{position: 'absolute', left: 100, top: 620, display: 'flex', gap: 18, alignItems: 'center', opacity: S.lin('var', 10), color: C.text}}>
        <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.violet}}>n - pos:</span>
        {[8, 7, 6].map((v, i) => <span key={i} style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: i === steps ? C.text : C.dim, opacity: i <= steps ? 1 : 0}}>{v}{i < 2 ? ' →' : ''}</span>)}
        <span style={{fontFamily: FONT, fontSize: 28, color: C.dim, marginLeft: 16, opacity: steps >= 2 ? 1 : 0}}>one row further down each call</span>
      </div> : null}
      <Txt x={100} y={720} s={28} c={C.dim} at="req" width={1060}>requires: a board of length n, pos from 0 to n, and a partial solution up to pos</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0403 What each exit promises (tracing paper)
const BT_POST = `  ensures  { eq_board board (old board) pos }
  ensures  { forall b:array int. length b = n -> is_board b n ->
               eq_board board b pos -> not (solution b n) }
  raises   { Solution -> solution board n }`;
const MiniBoard: React.FC<{x: number; y: number; vals: number[]; sq: number; outline?: boolean; o?: number; glowRows?: number}> = ({x, y, vals, sq, outline, o = 1, glowRows = 0}) => (
  <g opacity={o}>
    {outline ? <rect x={x - 14} y={y - 14} width={8 * sq + 28} height={8 * sq + 28} fill="rgba(240,244,255,0.13)" stroke="rgba(240,244,255,0.5)" strokeWidth={2} />
      : <Squares x={x} y={y} n={8} sq={sq} />}
    {outline ? Array.from({length: 9}, (_, k) => <g key={k}>
      <line x1={x + k * sq} y1={y} x2={x + k * sq} y2={y + 8 * sq} stroke="rgba(240,244,255,0.35)" strokeWidth={1.5} />
      <line x1={x} y1={y + k * sq} x2={x + 8 * sq} y2={y + k * sq} stroke="rgba(240,244,255,0.35)" strokeWidth={1.5} /></g>) : null}
    {glowRows > 0 ? <rect x={x} y={y} width={8 * sq} height={3 * sq} fill={rgba(W.proved, 0.35 * glowRows)} stroke={W.proved} strokeWidth={4} opacity={glowRows} /> : null}
    {vals.map((v, r) => outline
      ? <g key={r} transform={`translate(${x + v * sq + sq / 2},${y + r * sq + sq / 2}) scale(${sq * 0.0078})`}><polygon points="-38,22 -44,-24 -22,2 0,-34 22,2 44,-24 38,22" fill="none" stroke="#f1f4ff" strokeWidth={7} /></g>
      : <QueenG key={r} x={x + v * sq + sq / 2} y={y + r * sq + sq / 2} s={sq * 0.78} />)}
  </g>
);
export const S0403: React.FC = () => {
  const S = useS();
  const hl = S.on('raises') ? [4] : S.on('none') ? [2, 3] : S.on('prefix') ? [1] : [];
  const sq = 50, cbx = 1000, cby = 500;
  const lower = S.ease('prefix', 30);
  const lift = S.ease('raises', 22);
  const tx = lerp(400, cbx, lower) + 120 * lift, ty = cby - 260 * lift;
  return (
    <>
      <H color={C.gold}>What each exit promises</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={BT_POST} size={26} w={1180} hl={hl} hlColor={S.on('raises') ? C.gold : W.proved} /></div>
      <Txt x={100} y={450} s={28} c={C.dim} at="old"><span style={{fontFamily: MONO, color: C.text}}>old board</span>: the board when the function was called</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('both', 12)}}>
        <MiniBoard x={cbx} y={cby} vals={NEW_BOARD} sq={sq} glowRows={lower > 0.98 && lift < 0.5 ? S.lin('prefix', 10, 30) * (1 - lift) : 0} />
        <text x={cbx} y={cby + 8 * sq + 44} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>board, at the normal return</text>
        <MiniBoard x={tx} y={ty} vals={OLD_BOARD} sq={sq} outline o={1 - lift} />
        <text x={tx} y={ty - 26} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28} opacity={1 - lift}>old board</text>
      </svg>
      <Txt x={1430} y={cby + 3 * sq - 70} s={26} c={W.proved} at="prefix" d={32} width={420}>{`rows 0–${DEAD.length - 1}: the prefix, unchanged`}</Txt>
      <Txt x={1430} y={cby + 5 * sq} s={26} c={C.dim} at="prefix" d={40} width={420}>rows below: changed, and that's allowed</Txt>
      <Txt x={100} y={560} s={28} c={C.dim} at="none" width={800}>no board of size n that agrees with the prefix is a solution: nothing to find</Txt>
      {S.on('raises') ? <div style={{position: 'absolute', left: 100, top: 700, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin('raises', 10, 10), color: C.text}}>
        <div style={{width: 40, height: 80, borderRadius: 6, background: `repeating-linear-gradient(135deg, ${rgba(C.gold, 0.8)} 0 8px, ${rgba(C.gold, 0.25)} 8px 16px)`, border: `4px solid ${C.gold}`, boxShadow: `0 0 26px ${rgba(C.gold, 0.7)}`}} />
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold}}>raised <span style={{fontFamily: MONO}}>Solution</span> ⇒ <span style={{fontFamily: MONO}}>solution board n</span></span>
      </div> : null}
      <Prov x={cbx} y={cby + 8 * sq + 90} t="illustration: states from a real run" at="both" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- S0404 The search loop (linearProgressivePixelate: rows below pos undecided)
const BT_BODY = `= if pos = n then raise Solution;
  for i = 0 to n - 1 do
    invariant { eq_board board (old board) pos }
    invariant { forall b:array int.  length b = n -> is_board b n ->
      eq_board board b pos -> 0 <= b[pos] < i -> not (solution b n) }
    board[pos] <- i;
    if check_is_consistent board pos then bt_queens board n (pos + 1)
  done`;
export const S0404: React.FC = () => {
  const S = useS();
  const hl = S.on('left') ? [4, 5] : S.on('old') ? [3] : S.on('inv') ? [3, 4, 5] : S.on('rec') ? [7] : S.on('try') ? [2, 6, 7] : S.on('body') ? [1] : [];
  const bx = 1260, by = 270, sq = 90, n = N6;
  const span = Math.max(1, S.at('rec') - S.at('try'));
  const col = S.on('try') ? Math.min(5, Math.floor(((S.f - S.at('try')) / span) * 5.6)) : 0;
  const sharpen = S.ease('rec', 16);
  const rx = (c: number) => bx + c * sq;
  return (
    <>
      <H color={C.gold}>The search loop</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={BT_BODY} size={24} w={1110} hl={hl} hlColor={S.on('inv') ? W.proved : C.gold} /></div>
      <Txt x={100} y={620} s={28} c={C.dim} at="try" width={1080}>try every column for row pos; check it; if consistent, recurse</Txt>
      <Txt x={100} y={700} s={28} c={C.text} at="old" width={1080}>inside a loop, <span style={{fontFamily: MONO}}>old</span> still means the function's entry</Txt>
      <Txt x={100} y={780} s={28} c={C.text} at="left" width={1080}>columns left of i, in row pos: every one tried, and led nowhere</Txt>
      {/* rows 0 and 1: placed, crisp */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('body', 12)}}>
        <Squares x={bx} y={by} n={n} sq={sq} rows={2} />
        {PRE6.map((c, r) => <QueenG key={r} x={rx(c) + sq / 2} y={by + r * sq + sq / 2} s={sq * 0.78} />)}
        <text x={bx + n * sq + 14} y={by + 2.5 * sq + 10} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26}>pos</text>
      </svg>
      {/* rows 2 to 5: the further down, the coarser */}
      <Fx x={bx} y={by + 2 * sq} w={n * sq} h={4 * sq} style={{opacity: S.lin('body', 12)}}
        effects={S.on('body') ? [linearProgressivePixelate({start: [0.5, lerp(0.05, 0.3, sharpen)], end: [0.5, 1], startBlockSize: 1, endBlockSize: 40})] : []}>
        <svg width={n * sq} height={4 * sq} style={{position: 'absolute', left: 0, top: 0}}>
          <Squares x={0} y={0} n={n} sq={sq} rows={4} />
          {ROW2.map(r => r.c < col ? <rect key={r.c} x={r.c * sq} y={0} width={sq} height={sq} fill={rgba(ROSE, 0.32)} /> : null)}
          {ROW2.map(r => r.c < col ? <text key={'t' + r.c} x={r.c * sq + sq / 2} y={sq / 2 + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={34}>✗</text> : null)}
          <QueenG x={col * sq + sq / 2} y={sq / 2} s={sq * 0.78} c={C.amber} />
          {[1, 2, 3].map(r => Array.from({length: n}, (_, c) => <text key={r * 10 + c} x={c * sq + sq / 2} y={r * sq + sq / 2 + 14} textAnchor="middle" fill={rgba('#ffffff', 0.5)} fontFamily={MONO} fontWeight={700} fontSize={40}>?</text>))}
        </svg>
      </Fx>
      <Txt x={bx} y={by + n * sq + 16} s={26} c={C.dim} at="try" d={20}>rose: tried, no solution</Txt>
      <Txt x={bx} y={by + n * sq + 56} s={26} c={C.dim} at="body" d={10}>coarse: rows not decided yet</Txt>
      <Prov x={bx} y={by + n * sq + 100} t="illustration: a real run, n = 6" at="body" d={10} />
    </>
  );
};

// ---------------------------------------------------------------- S0405 Out in one jump (radialWipe clears every level at once)
const QUEENS = `let queens (board: array int) (n: int) : unit
  requires { length board = n }
  ensures  { forall b:array int.
               length b = n -> is_board b n -> not (solution b n) }
  raises   { Solution -> solution board n }
= bt_queens board n 0`;
export const S0405: React.FC = () => {
  const S = useS();
  const hl = S.on('wrap') ? [3, 4, 5] : [];
  const fx = 1200, fy = 236, fw = 620, fh = 600;
  const front = {x: 1320, y: 520, w: 480, h: 300};
  const wipe = S.ease('leave', 34);
  const pv = S.at('proved');
  const sq = 44;
  return (
    <>
      <H color={C.gold}>Out in one jump</H>
      <div style={{position: 'absolute', left: 100, top: 250, opacity: S.lin('jump', 12)}}><Code code={QUEENS} size={24} w={1070} hl={hl} hlColor={W.proved} /></div>
      {/* underneath: queens, holding the full board */}
      <div style={{position: 'absolute', left: fx + 20, top: fy + 10, width: fw - 40, height: fh - 20, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${W.proved}`, background: rgba(W.proved, 0.08), color: C.text}}>
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, padding: '14px 22px'}}>queens</div>
        <div style={{fontFamily: MONO, fontSize: 26, color: C.gold, padding: '0 22px'}}>{`board = [${SOL8.join(', ')}]`}</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <Squares x={fx + fw / 2 - 4 * sq} y={fy + 150} n={8} sq={sq} />
        {SOL8.map((c, r) => <QueenG key={r} x={fx + fw / 2 - 4 * sq + c * sq + sq / 2} y={fy + 150 + r * sq + sq / 2} s={sq * 0.8} />)}
      </svg>
      {wipe < 1 ? <Fx x={fx} y={fy} w={fw} h={fh} effects={S.on('leave') ? [radialWipe({progress: wipe, center: [(front.x + front.w / 2 - fx) / fw, (front.y + front.h / 2 - fy) / fh], startAngle: 0, direction: 'clockwise', feather: 6})] : []}>
        {Array.from({length: 9}, (_, k) => {
          const back = 8 - k;
          return (
            <div key={k} style={{position: 'absolute', left: front.x - fx - back * 12, top: front.y - fy - back * 34, width: front.w, height: front.h, boxSizing: 'border-box', borderRadius: 16,
              border: `3px solid ${C.blue}`, background: `linear-gradient(180deg, #1f2a52, #141b36)`, color: C.text}}>
              <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, padding: '2px 16px'}}>{`bt_queens … ${k}`}</div>
              {k === 8 ? <div style={{fontFamily: MONO, fontSize: 28, color: C.gold, padding: '40px 20px'}}>pos = n: raise Solution</div> : null}
            </div>
          );
        })}
      </Fx> : null}
      <Txt x={fx} y={fy + fh + 14} s={26} c={C.dim} at="jump" out="wrap">one panel per level of the recursion</Txt>
      {S.on('lemmas') ? <div style={{position: 'absolute', left: 100, top: 560, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, opacity: S.lin('lemmas', 10), color: C.text}}>
        <GoalChip name="check_is_consistent'vc" status="proved" from="pending" at={pv} size={26} />
        <GoalChip name="bt_queens'vc" status="proved" from="pending" at={pv + 8} size={26} />
        <GoalChip name="queens'vc" status="proved" from="pending" at={pv + 16} size={26} />
        <GoalChip name="helper lemmas" status="proved" from="pending" at={pv + 24} size={26} />
      </div> : null}
      <Txt x={100} y={700} s={26} c={C.dim} at="lemmas" d={6} width={1000}>helper lemmas: in the example's sources, not shown here</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0406 Pause: a normal return
const QUEENS_SPEC = QUEENS.split('\n').slice(0, 5).join('\n');
export const S0406: React.FC = () => {
  const S = useS();
  const sq = 80, bx = 1320, by = 300;
  const maxH = 220, base = 960, bw = 110, gap = 64, x0 = 200;
  return (
    <Freeze>
      <H color={C.amber}>Pause: a normal return</H>
      <Txt x={100} y={240} s={36} w={700} width={1150}>queens returns normally on a 3 × 3 board. What exactly has been proved?</Txt>
      <div style={{position: 'absolute', left: 100, top: 340}}><Code code={QUEENS_SPEC} size={24} w={1070} hl={S.on('ans') ? [3, 4] : []} hlColor={W.proved} /></div>
      <Ring x={1500} y={470} />
      {S.on('ans') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('ans', 12)}}>
        <Squares x={bx} y={by} n={3} sq={sq} />
        <line x1={bx - 20} y1={by} x2={bx + 3 * sq + 20} y2={by} stroke={C.gold} strokeWidth={5} strokeDasharray="12 8" />
        <text x={bx + 3 * sq + 30} y={by + 8} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26}>pos = 0</text>
        <text x={bx + 3 * sq + 30} y={by + 44} fill={C.dim} fontFamily={FONT} fontSize={24}>empty prefix</text>
      </svg> : null}
      <Txt x={1320} y={560} s={28} c={W.proved} at="ans" d={10}>no 3 × 3 placement exists</Txt>
      <Txt x={100} y={600} s={28} c={C.dim} at="run">the search, run for n = 1 … 8: number of solutions</Txt>
      {S.on('counts') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><pattern id="hatchG" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill={rgba(C.gold, 0.45)} /><rect width="6" height="14" fill={rgba(C.gold, 0.9)} /></pattern></defs>
        <line x1={x0 - 20} y1={base} x2={x0 + 8 * (bw + gap)} y2={base} stroke={C.dim} strokeWidth={3} />
        {COUNTS.map((v, i) => {
          const p = S.ease('counts', 18, i * 9);
          const h = Math.max(6, (v / 92) * maxH) * p, x = x0 + i * (bw + gap);
          return (
            <g key={i} opacity={S.lin('counts', 8, i * 9)}>
              {!RAISES[i] ? <rect x={x} y={base - 40} width={bw} height={40} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 6" />
                : <rect x={x} y={base - h} width={bw} height={h} fill="url(#hatchG)" stroke={C.gold} strokeWidth={3} />}
              <text x={x + bw / 2} y={base - (v === 0 ? 40 : h) - 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>{v}</text>
              <text x={x + bw / 2} y={base + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{`n=${i + 1}`}</text>
            </g>
          );
        })}
      </svg> : null}
      {S.on('norm') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('norm', 10)}}>
        <Txt x={x0 + 1 * (bw + gap)} y={base - 130} s={26} c={C.dim} width={bw * 2 + gap}>returns normally</Txt>
        <div style={{position: 'absolute', left: 1580, top: 760, display: 'flex', alignItems: 'center', gap: 12, color: C.text}}>
          <div style={{width: 34, height: 34, background: `repeating-linear-gradient(135deg, ${rgba(C.gold, 0.9)} 0 6px, ${rgba(C.gold, 0.4)} 6px 14px)`, border: `3px solid ${C.gold}`}} />
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.gold}}>raises Solution</span>
        </div>
      </div> : null}
    </Freeze>
  );
};
