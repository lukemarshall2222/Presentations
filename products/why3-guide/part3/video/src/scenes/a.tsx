// Chapters 0 and 1: the opening, the Toolkit card, and the recursive list search.
import React from 'react';
import {C, FONT, MONO, H, Svg, Chip, rgba, useS} from '../kit';
import {Code, GoalChip, W} from '../series';
import {Txt, Prov, ProgCard, CornerKey, Toolkit, Cell, Links, lerp, clamp01, LILAC, lineY} from '../p3';
import {LIST_A, LIST_B, LOOP_A, LEX_A, LEX_B, search} from '../model';

// ---------------------------------------------------------------- S0001 More than a contract (three cards, three keys)
export const PROGS = [
  {name: 'a list search', q: 'does it stop?', label: 'variant'},
  {name: 'N-queens', q: 'can it leave early?', label: 'raise'},
  {name: 'a two-list queue', q: 'does it keep its shape?', label: 'invariant'},
];
export const S0001: React.FC = () => {
  const S = useS();
  const cues = ['c1', 'c2', 'c3'];
  return (
    <>
      {/* the line opens large in the middle, then rises to make room for the cards */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '960px 170px', transform: `translateY(${(1 - S.ease('c1', 16, -14)) * 300}px) scale(${1.5 - 0.5 * S.ease('c1', 16, -14)})`, color: C.text}}>
        <Txt x={960} y={150} center s={34} at="cards">a contract: what a function needs, and what it gives back</Txt>
      </div>
      {PROGS.map((p, i) => (
        <ProgCard key={i} x={150 + i * 560} y={290} w={500} h={430} name={p.name} q={p.q} label={p.label}
          drop={S.on('keys') ? Math.min(1, S.sp('keys', i * 8)) : 0} turn={0} o={S.lin(cues[i], 12)} />
      ))}
      <Txt x={960} y={800} center s={66} w={800} at="all">Stops, Leaves Early, Keeps Its Shape</Txt>
      <Txt x={960} y={890} center s={30} c={C.dim} at="all" d={14}>three programs, all verified: every goal proved automatically</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0002 What we build on (Toolkit card)
export const TOOLKIT_ROWS = [
  {code: 'use int.Int', note: 'bring in part of the standard library', at: 'use'},
  {code: 'requires { … }', note: "the caller's duty", at: 'req'},
  {code: 'ensures { … result … }', note: "the function's promise; result is the return value", at: 'ens'},
  {code: 'invariant { … }', note: 'true before the loop, kept by each pass', at: 'inv'},
];
export const S0002: React.FC = () => {
  const S = useS();
  const up = S.sp('tk', 0, {damping: 18});
  return (
    <>
      <H color={C.teal}>What we build on</H>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - up) * 700}px)`, opacity: S.on('tk') ? 1 : 0}}>
        <Toolkit x={260} y={260} w={1400} rows={TOOLKIT_ROWS} s={34} rowH={92} />
      </div>
      <Txt x={260} y={750} s={30} c={C.dim} at="goals">specifications become goals for automatic provers, each with a status</Txt>
      {S.on('chips') ? <div style={{position: 'absolute', left: 260, top: 820, display: 'flex', gap: 40, opacity: S.lin('chips', 10), color: C.text}}>
        <div style={{transform: `scale(${0.6 + 0.4 * Math.min(1, S.sp('chips'))})`}}><GoalChip name="a goal" status="proved" word size={34} /></div>
        <div style={{transform: `scale(${0.6 + 0.4 * Math.min(1, S.sp('chips', 10))})`, opacity: S.on('chips', 10) ? 1 : 0}}><GoalChip name="a goal" status="unknown" word size={34} /></div>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 The task (the magnet)
const T1 = {x0: 560, step: 170, cw: 120, ya: 490, yb: 820};
const cx1 = (i: number) => T1.x0 + T1.cw / 2 + i * T1.step;
const Magnet: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-46,-10 L-46,30 A46,46 0 0 0 46,30 L46,-10" transform="rotate(180 0 20)" fill="none" stroke="#d9535f" strokeWidth={26} />
    <rect x={-59} y={-2} width={26} height={18} fill="#d6dbe8" /><rect x={33} y={-2} width={26} height={18} fill="#d6dbe8" />
  </g>
);
export const S0101: React.FC = () => {
  const S = useS();
  const sweepA = S.ease('magnet', 40);
  const toB = S.ease('second', 14), sweepB = S.ease('second', 50, 14);
  const mx = S.on('second') ? lerp(lerp(cx1(2), 400, toB), cx1(3), sweepB) : lerp(380, cx1(2), sweepA);
  const my = S.on('second') ? lerp(350, 716, toB) : 350;
  const lift = S.on('magnet', 36) ? Math.min(1, S.sp('magnet', 36)) : 0;
  const ansA = search(0, LIST_A), ansB = search(0, LIST_B);
  return (
    <>
      <H color={C.blue}>The task</H>
      <Txt x={100} y={236} s={32} c={C.dim} at="task" d={10}>find the index of the first 0; if there is none, return the length</Txt>
      <Prov x={1640} y={300} at="task" d={20} />
      <Svg>
        <Links x0={T1.x0} y={T1.ya + 60} step={T1.step} cw={T1.cw} n={5} o={S.lin('task', 12)} />
        {S.on('second') ? <Links x0={T1.x0} y={T1.yb + 60} step={T1.step} cw={T1.cw} n={3} o={S.lin('second', 12)} /> : null}
      </Svg>
      {LIST_A.map((v, i) => (
        <Cell key={i} x={T1.x0 + i * T1.step} y={T1.ya - (i === ansA ? 46 * lift : 0)} v={v} w={T1.cw} h={120}
          c={i === ansA && lift > 0.5 ? C.gold : C.slate} o={S.lin('task', 12, i * 3)} />
      ))}
      {LIST_A.map((_, i) => <Txt key={i} x={cx1(i)} y={T1.ya + 132} center width={60} s={26} c={C.dim} mono at="task" d={10}>{i}</Txt>)}
      {S.on('second') ? <>
        {LIST_B.map((v, i) => <Cell key={i} x={T1.x0 + i * T1.step} y={T1.yb} v={v} w={T1.cw} h={120} o={S.lin('second', 12, i * 3)} />)}
        <Cell x={T1.x0 + 3 * T1.step} y={T1.yb} v="" w={T1.cw} h={120} dashed c={C.dim} o={S.lin('second', 12, 50)} />
        {[0, 1, 2, 3].map(i => <Txt key={i} x={cx1(i)} y={T1.yb + 132} center width={60} s={26} c={i === 3 ? C.gold : C.dim} mono at="second" d={10}>{i}</Txt>)}
      </> : null}
      <Svg>{S.on('magnet') ? <g opacity={S.lin('magnet', 8)}><Magnet x={mx} y={my} /></g> : null}</Svg>
      <Txt x={1460} y={T1.ya + 30} s={44} w={800} mono c={C.gold} at="two">{`→ ${ansA}`}</Txt>
      <Txt x={1460} y={T1.yb + 30} s={44} w={800} mono c={C.gold} at="second" d={66}>{`→ ${ansB}`}</Txt>
      <Txt x={1460} y={T1.yb + 92} s={26} c={C.dim} at="second" d={70}>no zero: the length</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Lists from the library (the drawer cabinet)
const SEARCH_USES = `module SearchingALinkedList
  use int.Int
  use option.Option
  use export list.List
  use export list.Length
  use export list.Nth`;
const T2 = {x0: 1040, step: 110, cw: 90, yc: 300, yd: 520};
const cx2 = (i: number) => T2.x0 + T2.cw / 2 + i * T2.step;
const Drawer: React.FC<{x: number; n: number | string; open: number; ghost?: boolean}> = ({x, n, open, ghost}) => (
  <div style={{position: 'absolute', left: x, top: T2.yd, width: T2.cw, height: 84, color: C.text}}>
    {open > 0 ? <div style={{position: 'absolute', left: -6, top: 84 * open * 0.5, width: T2.cw + 12, height: 84, boxSizing: 'border-box', borderRadius: 8,
      border: `3px ${ghost ? 'dashed' : 'solid'} ${ghost ? C.dim : BRASSY}`, background: ghost ? 'transparent' : '#2b2618'}} /> : null}
    <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 8, border: `3px ${ghost ? 'dashed' : 'solid'} ${ghost ? C.dim : BRASSY}`,
      background: ghost ? rgba(C.bg, 0.6) : '#3a3220', transform: `translateY(${84 * open * 0.5}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 34, height: 8, borderRadius: 4, background: ghost ? C.dim : BRASSY}} />
      <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, marginTop: 6}}>{n}</div>
    </div>
  </div>
);
const BRASSY = '#c9a14a';
export const S0102: React.FC = () => {
  const S = useS();
  const hl = S.on('exp') ? [4, 5, 6] : S.on('nth') ? [5, 6] : [];
  const capY = lerp(T2.yd, 410, S.ease('some', 24, 10));
  return (
    <>
      <H color={C.blue}>Lists from the library</H>
      <div style={{position: 'absolute', left: 100, top: 260}}><Code code={SEARCH_USES} size={28} w={820} hl={hl} hlColor={C.teal} /></div>
      <Prov x={600} y={lineY(260, 28, 3) + 2} t="corrected: restored" />
      <Txt x={100} y={580} s={30} c={C.dim} at="lib">never changed: the library's polymorphic lists</Txt>
      <Txt x={100} y={640} s={30} at="alg">a list is <span style={{fontFamily: MONO, color: W.kw}}>Nil</span>, or <span style={{fontFamily: MONO, color: W.kw}}>Cons</span> of a head and the rest</Txt>
      <Txt x={100} y={820} s={30} c={C.teal} at="exp" d={6}>use export: brings them in, and passes them on</Txt>
      <Txt x={T2.x0 - 60} y={T2.yc + 30} s={34} mono c={C.dim} at="lib">l</Txt>
      <Svg><Links x0={T2.x0} y={T2.yc + 45} step={T2.step} cw={T2.cw} n={5} o={S.lin('lib', 12)} /></Svg>
      {LIST_A.map((v, i) => <Cell key={i} x={T2.x0 + i * T2.step} y={T2.yc} v={v} w={T2.cw} h={90} s={40} o={S.lin('lib', 12, i * 3)} />)}
      {S.on('nth') ? <div style={{opacity: S.lin('nth', 12)}}>
        {LIST_A.map((_, i) => <Drawer key={i} x={T2.x0 + i * T2.step} n={i} open={i === 2 ? S.ease('some', 14) : 0} />)}
        <Txt x={T2.x0 + 5 * T2.step - 6} y={T2.yd + 20} s={34} c={C.dim}>…</Txt>
        <Drawer x={T2.x0 + 5 * T2.step + 50} n={9} open={S.ease('none', 14)} ghost />
      </div> : null}
      {S.on('some', 8) ? <div style={{position: 'absolute', left: cx2(2) - 80, top: capY, width: 160, height: 56, borderRadius: 28, background: rgba(C.green, 0.25),
        border: `3px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: S.lin('some', 8, 8)}}>Some 0</div> : null}
      <Txt x={T2.x0 + 5 * T2.step + 34} y={T2.yd + 140} s={30} mono c={C.dim} at="none" d={12}>None</Txt>
      <Txt x={T2.x0} y={720} s={32} mono at="some" d={20}>nth 2 l = <span style={{color: C.green}}>Some 0</span></Txt>
      <Txt x={T2.x0} y={776} s={32} mono at="none" d={20}>nth 9 l = <span style={{color: C.dim}}>None</span></Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Two predicates (highlighter and hatching)
const PREDS = `predicate zero_at (l: list int) (i: int) =
  nth i l = Some 0 /\\ forall j. 0 <= j < i -> nth j l <> Some 0

predicate no_zero (l: list int) =
  forall j. 0 <= j < length l -> nth j l <> Some 0`;
export const S0103: React.FC = () => {
  const S = useS();
  const hl = S.on('opt') ? [2, 5] : S.on('nz') ? [5] : S.on('zat') ? [2] : [];
  const xa = 960 - (5 * 170 - 50) / 2, xb = 960 - (3 * 170 - 50) / 2;
  const swap = S.lin('nz', 12);
  const mark = S.ease('zat', 16);
  return (
    <>
      <H color={C.blue}>Two predicates</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={PREDS} size={28} w={1720} hl={hl} hlColor={S.on('opt') ? C.gold : W.proved} /></div>
      {/* the list with a zero */}
      <Svg><Links x0={xa} y={660} step={170} cw={120} n={5} o={1 - swap} /></Svg>
      {LIST_A.map((v, i) => <Cell key={i} x={xa + i * 170} y={600} v={v} w={120} h={120} o={1 - swap} hatch={i < 2 ? S.ease('zat', 20, 14) : 0}
        c={i === 2 && mark > 0.5 ? W.proved : C.slate} />)}
      {mark > 0 && swap < 1 ? <div style={{position: 'absolute', left: xa + 2 * 170 - 12, top: 588, width: 144 * mark, height: 144, borderRadius: 14, background: rgba(W.proved, 0.28), opacity: 1 - swap}} /> : null}
      <Txt x={xa + 2 * 170 + 60} y={740} center width={200} s={28} mono c={W.proved} at="zat" d={8} out="nz">i = 2</Txt>
      <Txt x={xa + 120} y={740} center width={300} s={26} c={C.dim} at="zat" d={24} out="nz">≠ 0</Txt>
      {/* the list without one */}
      <Svg><Links x0={xb} y={660} step={170} cw={120} n={3} o={swap} /></Svg>
      {LIST_B.map((v, i) => <Cell key={'b' + i} x={xb + i * 170} y={600} v={v} w={120} h={120} o={swap} hatch={S.ease('nz', 24, 12 + i * 8)} />)}
      <Txt x={960} y={740} center s={26} c={C.dim} at="nz" d={30}>≠ 0 over the whole length</Txt>
      <Txt x={960} y={840} center s={30} c={C.gold} at="opt">nth returns an option, so both compare with Some 0</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0104 The recursive search (one call slot)
const SEARCH_REC = `let rec search (i: int) (l: list int) : int =
  match l with
  | Nil      -> i
  | Cons x r -> if x = 0 then i else search (i+1) r
  end`;
const STATES = LOOP_A.map(st => `search ${st.i} [${st.s.join(', ')}]`).concat([String(search(0, LIST_A))]);
export const S0104: React.FC = () => {
  const S = useS();
  const k = S.on('rest') ? Math.min(STATES.length - 1, 1 + Math.floor((S.f - S.at('rest')) / 22)) : 0;
  const since = S.on('rest') ? (S.f - S.at('rest')) % 22 : 99;
  const flash = S.on('rest') && k <= STATES.length - 1 && S.f - S.at('rest') < 22 * (STATES.length - 1) ? clamp01(since / 6) : 1;
  const hl = S.on('tail') ? [4] : S.on('cons') ? [4] : S.on('nil') ? [3] : [];
  const fade = 1 - S.lin('less', 16, 20);
  const stack = ['search [3, 8, 0, 5, 0] = 1 + …', 'search [8, 0, 5, 0] = 1 + …', 'search [0, 5, 0] = 0'];
  return (
    <>
      <H color={C.blue}>The recursive search</H>
      <div style={{position: 'absolute', left: 100, top: 270}}><Code code={SEARCH_REC} size={28} w={1010} hl={hl} hlColor={S.on('tail') ? W.proved : C.gold} /></div>
      <Txt x={100} y={560} s={32} c={W.proved} at="tail">tail call: the recursive call is the last step</Txt>
      <Txt x={1160} y={250} s={26} c={C.dim} at="code" d={10}>one call slot</Txt>
      {S.on('code') ? <div style={{position: 'absolute', left: 1160, top: 296, width: 660, height: 110, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${C.blue}`,
        background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('code', 12, 10), color: C.text}}>
        <span style={{fontFamily: MONO, fontSize: k === STATES.length - 1 ? 56 : 34, fontWeight: 700, color: k === STATES.length - 1 ? C.gold : C.text, opacity: 0.25 + 0.75 * flash}}>{STATES[k]}</span>
      </div> : null}
      {S.on('simple') ? <>
        <Txt x={1160} y={480} s={26} c={C.dim} o={0.85 * fade} at="simple">the simpler version: frames wait</Txt>
        {stack.map((t, i) => S.on('simple', 10 + i * 14) ? (
          <div key={i} style={{position: 'absolute', left: 1160 + i * 24, top: 530 + i * 92, width: 640 - i * 24, height: 76, boxSizing: 'border-box', borderRadius: 14,
            border: `2px dashed ${C.slate}`, background: rgba(C.slate, 0.08), display: 'flex', alignItems: 'center', paddingLeft: 20, opacity: 0.75 * S.lin('simple', 10, 10 + i * 14) * fade,
            fontFamily: MONO, fontSize: 26, color: C.text}}>{t}</div>
        ) : null)}
        <Txt x={1160} y={820} s={28} c={C.amber} at="less" o={fade}>less efficient</Txt>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0105 Why it stops: the variant (the telescope)
const VAR_LINE = `let rec search (i: int) (l: list int) : int variant { l } = ...`;
export const S0105: React.FC = () => {
  const S = useS();
  const L = 200, xR = 1340, cy = 560;
  const hs = [70, 90, 110, 130, 150];
  const col = [S.ease('each', 18), S.ease('each', 18, 32), S.ease('forever', 16), S.ease('forever', 16, 22), 0];
  const clicks = [S.at('each', 18), S.at('each', 50), S.at('forever', 16), S.at('forever', 38)];
  const flash = clicks.some(c => S.f >= c && S.f < c + 12);
  // segments laid out from the fixed right end
  const lens = col.map(c => L * (1 - c));
  const xs: number[] = []; let acc = xR;
  for (let i = 4; i >= 0; i--) { acc -= lens[i]; xs[i] = acc; }
  const left = 5 - col.filter(c => c > 0.99).length;
  return (
    <>
      <H color={C.blue}>Why it stops: the variant</H>
      <CornerKey name="a list search" label="variant" at="key" />
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={VAR_LINE} size={28} w={1400} hl={S.on('var') ? [1] : []} hlColor={flash ? LILAC : W.proved} /></div>
      <Txt x={100} y={350} s={28} c={C.dim} at="key" d={6}>variant: decreases at every call, and can't decrease forever</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('var', 12)}}>
        <defs><linearGradient id="tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d9ac2" /><stop offset="0.45" stopColor="#3d4a74" /><stop offset="1" stopColor="#202a49" /></linearGradient></defs>
        {[0, 1, 2, 3, 4].map(i => lens[i] > 0.5 ? (
          <g key={i}>
            <rect x={xs[i]} y={cy - hs[i] / 2} width={lens[i]} height={hs[i]} rx={8} fill="url(#tube)" stroke={C.slate} strokeWidth={3} />
            <text x={xs[i] + lens[i] / 2} y={cy + 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={40} opacity={1 - col[i]}>{LIST_A[i]}</text>
          </g>
        ) : null)}
        {clicks.map((c, i) => S.f >= c && S.f < c + 14 ? <circle key={i} cx={xs[i + 1]} cy={cy} r={20 + (S.f - c) * 5} fill="none" stroke={LILAC} strokeWidth={4} opacity={1 - (S.f - c) / 14} /> : null)}
      </svg>
      <Txt x={xR - 5 * L} y={440} s={28} mono c={C.dim} at="var">{`l: ${left} left`}</Txt>
      <Txt x={xR + 30} y={cy - 20} s={28} c={C.gold} at="forever" d={44}>nothing left to slide</Txt>
      <Txt x={100} y={720} s={28} c={C.dim} at="other">also:</Txt>
      {S.on('other') ? <div style={{position: 'absolute', left: 200, top: 712, display: 'flex', gap: 18, opacity: S.lin('other', 10), color: C.text}}>
        <Chip color={C.teal} size={28} mono>length l</Chip><Chip color={C.teal} size={28}>a non-negative int</Chip><Chip color={C.teal} size={28}>any well-founded order</Chip>
      </div> : null}
      <Txt x={100} y={830} s={28} c={C.dim} at="lex">several terms, with commas: compared lexicographically</Txt>
      {S.on('lex') ? <>
        <div style={{position: 'absolute', left: 1180, top: 818, opacity: S.lin('lex', 10, 10), color: C.text}}><Chip color={C.gold} size={30} mono>{`(${LEX_A.join(', ')})`}</Chip></div>
        <div style={{position: 'absolute', left: 900, top: 818, opacity: S.lin('lex', 10, 40), color: C.text}}><Chip color={C.gold} size={30} mono>{`(${LEX_B.join(', ')})`}</Chip></div>
        <div style={{position: 'absolute', left: 1090, top: 812 - 40 * (1 - S.ease('lex', 14, 60)), opacity: S.lin('lex', 10, 60), fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text}}>{'<'}</div>
        <Txt x={900} y={900} s={26} c={C.dim} at="lex" d={70}>smaller, because the first number fell</Txt>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0106 The two-way promise (the signpost)
const SEARCH_FULL = `let rec search (i: int) (l: list int) : int variant { l }
  ensures { (i <= result < i + length l /\\ zero_at l (result - i))
         \\/ (result = i + length l /\\ no_zero l) }
= match l with
  | Nil -> i
  | Cons x r -> if x = 0 then i else search (i+1) r
  end

let search_list (l: list int) : int
  ensures { (0 <= result < length l /\\ zero_at l result)
         \\/ (result = length l /\\ no_zero l) }
= search 0 l`;
export const S0106: React.FC = () => {
  const S = useS();
  const hl = S.on('wrap') ? [8, 9, 10, 11] : S.on('notfound') ? [3] : S.on('found') ? [2] : S.on('post') ? [2, 3] : [];
  const grow = S.ease('post', 24, 8);
  const px = 1520, top = 300, base = 620;
  const walkA = 0.8 * S.ease('found', 40, 6), walkB = 0.8 * S.ease('notfound', 40, 6);
  const road = (t: number, side: number): [number, number] => [lerp(px, px + side * 260, t), lerp(base + 20, 900, t)];
  const pa = road(walkA, -1), pb = road(walkB, 1);
  const pv = S.at('proved');
  return (
    <>
      <H color={C.blue}>The two-way promise</H>
      <div style={{position: 'absolute', left: 100, top: 240}}><Code code={SEARCH_FULL} size={24} w={1080} hl={hl} hlColor={C.gold} /></div>
      <Svg>
        <g opacity={S.lin('post', 10)}>
          <line x1={px} y1={base} x2={px} y2={base - (base - top) * grow} stroke="#9c7a52" strokeWidth={14} strokeLinecap="round" />
          <path d={`M${px},${base + 20} L${px - 260},900`} stroke={rgba(C.slate, 0.5)} strokeWidth={26} strokeLinecap="round" opacity={grow} />
          <path d={`M${px},${base + 20} L${px + 260},900`} stroke={rgba(C.slate, 0.5)} strokeWidth={26} strokeLinecap="round" opacity={grow} />
        </g>
      </Svg>
      {grow > 0.6 ? <>
        <div style={{position: 'absolute', left: px - 300, top: top + 20, width: 290, height: 64, opacity: S.lin('post', 10, 20), clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 14% 100%, 0 50%)',
          background: rgba(W.proved, 0.3), border: `0px`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 16, boxSizing: 'border-box', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>found: zero_at</div>
        <div style={{position: 'absolute', left: px + 10, top: top + 110, width: 300, height: 64, opacity: S.lin('post', 10, 26), clipPath: 'polygon(0 0, 86% 0, 100% 50%, 86% 100%, 0 100%)',
          background: rgba(C.amber, 0.3), display: 'flex', alignItems: 'center', paddingLeft: 16, boxSizing: 'border-box', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>not found: no_zero</div>
      </> : null}
      {S.on('found') ? <div style={{position: 'absolute', left: pa[0] - 130, top: pa[1] - 60, opacity: S.lin('found', 8), color: C.text, background: C.bg, borderRadius: 999}}><Chip color={W.proved} size={26} mono>[3, 8, 0, 5, 0]</Chip></div> : null}
      {S.on('notfound') ? <div style={{position: 'absolute', left: pb[0] - 60, top: pb[1] - 60, opacity: S.lin('notfound', 8), color: C.text, background: C.bg, borderRadius: 999}}><Chip color={C.amber} size={26} mono>[4, 7, 1]</Chip></div> : null}
      {S.on('wrap') ? <div style={{position: 'absolute', left: 100, top: 750, display: 'flex', flexDirection: 'column', gap: 16, opacity: S.lin('wrap', 10), color: C.text}}>
        <GoalChip name="search'vc" status="proved" from="pending" at={pv} size={28} />
        <GoalChip name="search_list'vc" status="proved" from="pending" at={pv + 14} size={28} />
      </div> : null}
    </>
  );
};
