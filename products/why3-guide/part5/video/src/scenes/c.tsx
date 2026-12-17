// Chapters 2 and 3: types, snapshots, terms and formulas, the binding order, chains, operators as names.
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, Ring} from '../kit';
import {Lbl, Txt, Illus, ChipAt, Ok, No, Fx, GROUP_COLOR, W, lerp, CHAIN_FFF, LEFT_FFF} from './_shared';

const Box: React.FC<{c?: string; s?: number; pad?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({c = C.line, s = 40, pad = '6px 20px', children, style}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontSize: s, color: C.text, padding: pad, borderRadius: 14, background: rgba(C.panel2, 0.95), border: `2.5px solid ${c}`, whiteSpace: 'pre', ...style}}>{children}</div>
);

// ---------------------------------------------------------------- S0201 Types are written the other way round
export const S0201: React.FC = () => {
  const S = useS();
  const k = S.ease('change', 22);
  const drop = S.ease('right', 26, 10);
  const grow = S.ease('group', 20, 6);
  return (
    <>
      <H color={C.blue}>Types are written the other way round</H>
      <Lbl at="ml" d={6} x={100} y={238} s={30} w={500} c={C.dim}>like ML: polymorphic types, variants, records with mutable fields</Lbl>
      {S.on('ml') ? (
        <Fx x={180} y={300} w={640} h={170} style={{opacity: 1 - 0.6 * drop}} effects={S.on('change') ? [skew({x: -34 * k, y: 4 * k, origin: [0.5, 0.5]})] : []}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text}}>
            <Box s={72} c={S.on('right') ? W.invalid : C.line}>'a list</Box>
          </div>
        </Fx>
      ) : null}
      <ChipAt at="right" d={4} x={400} y={480} kind="no" t="ML order" size={28} />
      <In at="right" d={14} x={920} y={330} from="pop"><Box s={72} c={W.proved}>list 'a</Box></In>
      <In at="right" d={40} x={1330} y={330} from="pop"><Box s={72} c={W.proved}>array int</Box></In>
      <ChipAt at="right" d={24} x={920} y={460} kind="ok" t="constructor first" size={28} />
      {/* built-ins */}
      <In at="built" x={180} y={600} from="up">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 28, color: C.text}}>
          {[['int', 'no size limit'], ['real', ''], ['bool', ''], ['(int, bool)', 'tuple'], ['()', '= unit']].map(([t, sub], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 12, opacity: S.lin('built', 10, i * 12)}}>
              <Box s={44} c={C.blue}>{t}</Box>
              {sub ? <span style={{fontFamily: FONT, fontSize: 28, color: C.dim}}>{sub}</span> : null}
            </div>
          ))}
        </div>
      </In>
      {/* arrows group to the right */}
      {S.on('arrow') ? (
        <div style={{position: 'absolute', left: 180, top: 780, fontFamily: MONO, fontSize: 56, color: C.text, whiteSpace: 'pre', opacity: S.lin('arrow', 10)}}>
          {'int -> '}
          <span style={{padding: '0 8px', borderRadius: 14, border: `4px solid ${rgba(C.gold, grow)}`, background: rgba(C.gold, 0.1 * grow)}}>
            <span style={{color: rgba(C.gold, grow)}}>{grow > 0.3 ? '(' : ' '}</span>{'int -> bool'}<span style={{color: rgba(C.gold, grow)}}>{grow > 0.3 ? ')' : ' '}</span>
          </span>
        </div>
      ) : null}
      <Lbl at="group" d={20} x={1000} y={796} s={32} c={C.gold}>arrows group to the right</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Snapshots
const VALS = [12, 7, 31, 5, 18, 9, 26, 3];
const HUES = ['#ff6b7a', '#ff9d4d', '#ffcf5c', '#5fe08a', '#3fd6c6', '#5b9dff', '#b08cff', '#ff7fd0'];
const AX = 300, AY = 330, CW = 140;
export const S0202: React.FC = () => {
  const S = useS();
  const g = (i: number) => S.ease('frozen', 12, i * 6);
  const allGrey = S.on('frozen', 50);
  const rd = S.ease('read', 24, 6), wr = S.ease('write', 20, 6);
  return (
    <>
      <H color={C.blue}>Snapshots</H>
      <Lbl at="snap" x={AX} y={AY - 74} s={40} mono c={allGrey ? C.slate : C.text}>{allGrey ? 'a : {array int}' : 'a : array int'}</Lbl>
      <Lbl at="snap" d={6} x={AX - 80} y={AY + 24} s={40} c={C.dim}>…</Lbl>
      <Lbl at="snap" d={6} x={AX + 8 * CW + 20} y={AY + 24} s={40} c={C.dim}>…</Lbl>
      {VALS.map((v, i) => (
        <In key={i} at="snap" d={4 + i * 3} x={AX + i * CW} y={AY} from="fade">
          <Fx w={CW - 12} h={100} effects={S.on('frozen', i * 6) ? [grayscale({amount: g(i)})] : []}>
            <div style={{width: CW - 12, height: 100, borderRadius: 14, background: HUES[i], display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: '#0a0f1f'}}>{v}</div>
          </Fx>
          <div style={{position: 'absolute', left: 0, top: 108, textAlign: 'center', width: CW - 12, fontFamily: MONO, fontSize: 26, color: i === 2 && S.on('read') ? C.gold : C.dim}}>{40 + i}</div>
        </In>
      ))}
      <Lbl at="frozen" d={50} x={AX + 8 * CW + 70} y={AY + 30} s={30} c={C.slate}>frozen: a ghost value</Lbl>
      {/* read: reaches in and comes back with a value; write: stopped short */}
      <In at="read" x={AX + 2 * CW - 30} y={600} from="up"><T mono s={44}>a[42]</T></In>
      <Svg>
        {S.on('read') ? <path d={`M${AX + 2 * CW + 64},${592} L${AX + 2 * CW + 64},${592 - 112 * rd}`} stroke={C.teal} strokeWidth={5} strokeLinecap="round" /> : null}
        {S.on('write') ? (() => {
          const x0 = 1180, y0 = 734, x1 = AX + 2 * CW + 64, y1 = 444, k = 0.4 * wr;
          const ex = x0 + (x1 - x0) * k, ey = y0 + (y1 - y0) * k, L = Math.hypot(x1 - x0, y1 - y0), px = -(y1 - y0) / L, py = (x1 - x0) / L;
          return <>
            <path d={`M${x0},${y0} L${ex},${ey}`} stroke={W.invalid} strokeWidth={5} strokeLinecap="round" strokeDasharray="14 10" />
            {S.on('write', 20) ? <line x1={ex + 40 * px} y1={ey + 40 * py} x2={ex - 40 * px} y2={ey - 40 * py} stroke={W.invalid} strokeWidth={10} strokeLinecap="round" opacity={S.lin('write', 8, 20)} /> : null}
          </>;
        })() : null}
      </Svg>
      <Lbl at="read" d={26} x={AX + 2 * CW + 140} y={604} s={44} mono c={C.teal}>= 31</Lbl>
      <ChipAt at="read" d={30} x={AX + 2 * CW - 30} y={672} kind="ok" t="read" size={28} />
      <In at="write" x={1100} y={740} from="up"><T mono s={44}>a[42] &lt;- 0</T></In>
      <ChipAt at="write" d={26} x={1400} y={744} kind="no" t="never written" size={28} />
      {/* nothing to freeze */}
      <In at="same" x={1420} y={470} from="fade">
        <div style={{color: C.text, fontFamily: MONO, fontSize: 38, lineHeight: 1.6}}>
          <div><span style={{color: C.slate}}>{'{int}'}</span>{'      = int'}</div>
          <div><span style={{color: C.slate}}>{"{list 'a}"}</span>{"  = list 'a"}</div>
          <div style={{fontFamily: FONT, fontSize: 28, color: C.dim}}>nothing to freeze</div>
        </div>
      </In>
      {/* a function that only reads accepts the snapshot */}
      <In at="fn" x={AX} y={840} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 22, color: C.text}}>
          <Box s={40} c={C.blue}>sum (a: array int)</Box>
          <span style={{fontFamily: FONT, fontSize: 28, color: C.dim, fontStyle: 'italic'}}>reads only</span>
          <span style={{fontFamily: FONT, fontSize: 40, color: C.slate}}>⟵</span>
          <span style={{fontFamily: MONO, fontSize: 34, color: C.slate, padding: '4px 14px', border: `2px solid ${C.slate}`, borderRadius: 10}}>{'{array int}'}</span>
        </div>
      </In>
      <ChipAt at="fn" d={30} x={AX + 1080} y={850} kind="ok" t="accepted" size={28} />
    </>
  );
};

// ---------------------------------------------------------------- S0301 Terms and formulas mix
const DOOR = {x: 900, w: 170, y: 380, h: 420};
const Figure: React.FC<{cx: number; hat: string; hatC: string; card: string; glow: number}> = ({cx, hat, hatC, card, glow}) => (
  <>
    <svg width={160} height={300} style={{position: 'absolute', left: cx - 80, top: 480, overflow: 'visible'}}>
      <circle cx={80} cy={40} r={34} fill={C.slate} />
      <rect x={42} y={84} width={76} height={180} rx={34} fill={C.slate} />
    </svg>
    <div style={{position: 'absolute', left: cx - 160, top: 420, width: 320, textAlign: 'center'}}>
      <span style={{display: 'inline-block', padding: '4px 16px', borderRadius: 10, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.bg, background: hatC, boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${hatC}` : undefined}}>{hat}</span>
    </div>
    <div style={{position: 'absolute', left: cx - 230, top: 620, width: 460, textAlign: 'center'}}>
      <span style={{display: 'inline-block', padding: '8px 16px', borderRadius: 10, fontFamily: MONO, fontSize: 30, color: C.text, background: rgba(C.panel2, 0.97), border: `2px solid ${C.line}`, whiteSpace: 'pre'}}>{card}</span>
    </div>
  </>
);
export const S0301: React.FC = () => {
  const S = useS();
  const sw = S.ease('conv', 12) - S.ease('conv', 12, 14);
  const walk = S.ease('conv', 34, 22);
  const ax = lerp(330, 1330, walk), bx = lerp(700, 1720, walk);
  const glow = S.lin('two', 10) * (1 - S.lin('conv', 10));
  const hats: [string, string][] = [['formula', C.violet], ['bool value', C.teal]];
  const hA = sw > 0.5 ? hats[1] : hats[0], hB = sw > 0.5 ? hats[0] : hats[1];
  return (
    <>
      <H color={C.violet}>Terms and formulas mix</H>
      <Lbl at="door" d={6} x={100} y={238} s={28} w={500} c={C.dim}>contracts · assertions · definitions · axioms · lemmas: all terms</Lbl>
      <Svg>
        <g opacity={S.lin('door', 12)}>
          <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.h} rx={10} fill={rgba(C.bg, 0.8)} stroke={C.slate} strokeWidth={8} />
          <rect x={DOOR.x - 70} y={DOOR.y - 82} width={DOOR.w + 140} height={56} rx={10} fill={rgba(C.gold, S.on('bool') ? 0.25 : 0.1)} stroke={C.gold} strokeWidth={3} />
        </g>
      </Svg>
      <Lbl at="door" d={6} x={DOOR.x + DOOR.w / 2} y={DOOR.y - 72} center s={30} c={C.gold}>term of type bool</Lbl>
      <In at="door" d={10} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
          <Figure cx={ax} hat={hA[0]} hatC={hA[1]} card="forall i. 0 <= i -> p i" glow={glow} />
          <Figure cx={bx} hat={hB[0]} hatC={hB[1]} card="is_empty s" glow={glow} />
        </div>
      </In>
      <Lbl at="two" d={6} x={100} y={860} s={28} c={C.violet} out="conv">formula: predicates, connectives, quantifiers</Lbl>
      <Lbl at="two" d={6} x={100} y={900} s={28} c={C.teal} out="conv">bool value: a function that returns bool</Lbl>
      <ChipAt at="conv" d={46} x={1180} y={880} kind="ok" t="both accepted · converted for you" size={28} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 What a term can be
const DRAWERS: [string, string, string | number][] = [
  ['constant, name', '42   x', 0], ['record', '{ x = 1; y = 2 }', 'rec'], ['update', '{ r with x = 3 }', 'upd'], ['field', 'r.x', 'fld'],
  ['cast', '(t : int)', 'cast'], ['tuple', '(a, b)', 'tup'], ['quantifier', 'forall i: int, j. P i j', 'q'], ['application', 'f x y', 'app'],
];
export const S0302: React.FC = () => {
  const S = useS();
  const jig = S.on('part', 20) && !S.on('part', 60) ? Math.sin((S.f - S.at('part', 20)) * 1.4) * 8 : 0;
  return (
    <>
      <H color={C.violet}>What a term can be</H>
      {DRAWERS.map(([lab, code, cue], i) => {
        const x = 120 + (i % 4) * 432, y = 260 + Math.floor(i / 4) * 280;
        const p = S.ease(cue, 18, cue === 0 ? 8 : 0);
        const isApp = i === 7;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 420, height: 250, color: C.text}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: rgba(C.panel, 0.9), border: `3px solid ${C.line}`}} />
            <div style={{position: 'absolute', left: 20, top: 14, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: p > 0 ? C.violet : C.dim}}>{lab}</div>
            <div style={{position: 'absolute', left: 14, right: 14, top: 64 + (1 - p) * 120, height: 150, borderRadius: 12, opacity: p, background: rgba(C.violet, 0.12),
              border: `2px solid ${rgba(C.violet, 0.6)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: isApp ? `translateX(${jig}px)` : undefined}}>
              <div style={{fontFamily: MONO, fontSize: i === 6 ? 27 : 34, color: C.text, whiteSpace: 'pre'}}>{code}</div>
              {i === 6 ? <div style={{marginTop: 12, fontFamily: MONO, fontSize: 26, color: C.dim, opacity: S.lin('trig', 10)}}>[ f i ] <span style={{fontFamily: FONT}}>trigger</span></div> : null}
              {isApp ? <div style={{marginTop: 10, fontSize: 30, fontWeight: 800, color: W.proved, fontFamily: FONT, opacity: S.lin('app', 10, 14)}}>✓</div> : null}
            </div>
          </div>
        );
      })}
      <Lbl at="app" d={10} x={120} y={830} s={28} c={C.dim}>curried: one argument after another</Lbl>
      <In at="part" x={1100} y={830} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20, color: C.text}}>
          <Box s={40} c={W.invalid} style={{transform: `translateX(${jig}px)`}}>f x</Box>
          <span style={{fontFamily: MONO, fontSize: 26, color: C.dim}}>f : t1 -&gt; t2 -&gt; t3</span>
        </div>
      </In>
      <ChipAt at="part" d={30} x={1100} y={910} kind="no" t="partial application" size={28} />
    </>
  );
};

// ---------------------------------------------------------------- S0303 Who binds tighter
const LEVELS: [string, string, string][] = [
  ['if … then … else  ·  let … in', '', 'l0'], ['attribute', '', 'l0'], ['cast', '', 'l0'], ['->  <->  by  so', 'right', 'l3'], ['\\/  ||', 'right', 'l4'], ['/\\  &&', 'right', 'l5'],
  ['not', '', 'l6'], ['infix group 1', 'right, chains', 'l7'], ['at  old', '', 'l8'], ['infix group 2', 'left', 'l9'], ['infix group 3', 'left', 'l9'], ['infix group 4', 'left', 'l9'],
  ['prefix op', '', 'l12'], ['function application', 'left', 'l12'], ['brackets', '', 'l12'], ['tight op  ! ?', '', 'l16'],
];
const LD = [0, 18, 36, 0, 0, 0, 0, 0, 0, 0, 10, 20, 0, 25, 50, 0];
const LCOL = (r: number) => (r === 7 ? GROUP_COLOR[0] : r === 9 ? GROUP_COLOR[1] : r === 10 ? GROUP_COLOR[2] : r === 11 ? GROUP_COLOR[3] : r === 15 ? '#ffffff' : C.slate);
const RH = 44, RB = 968;
const zig = (x1: number, x2: number, y: number, n = 7, a = 18) => {
  const w = (x2 - x1) / (2 * n);
  let d = `M${x1},${y}`;
  for (let i = 0; i < 2 * n; i++) d += ` L${x1 + w * (i + 0.5)},${y + (i % 2 ? a : -a)}`;
  return d + ` L${x2},${y}`;
};
export const S0303: React.FC = () => {
  const S = useS();
  const lit = (r: number) => S.lin(LEVELS[r][2], 8, LD[r]);
  const c = {mul: S.ease('snap', 16), add: S.ease('snap', 16, 20), eq: S.ease('snap', 16, 40), not: S.ease('snap', 16, 60)};
  const sw = (k: number) => lerp(170, 60, k);
  // lay out: not | a + b * c = d
  const Y = 560, OPW = 40;
  let x = 110;
  const xNot = x; x += 110 + lerp(80, 18, c.not);
  const xa = x; x += OPW;
  const s1 = [x, x + sw(c.add)]; x = s1[1];
  const xb = x; x += OPW;
  const s2 = [x, x + sw(c.mul)]; x = s2[1];
  const xc = x; x += OPW;
  const s3 = [x, x + sw(c.eq)]; x = s3[1];
  const xd = x;
  const springs: [number[], string, number][] = [[s1, '+', 9], [s2, '*', 10], [s3, '=', 7]];
  return (
    <>
      <H color={C.violet}>Who binds tighter</H>
      {/* the column, loosest at the bottom */}
      <In at="table" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 1240, top: RB - 16 * RH - 44, width: 580, fontFamily: FONT, fontSize: 24, color: C.dim, display: 'flex', justifyContent: 'space-between'}}>
          <span>tightest ↑</span><span>loosest at the bottom</span>
        </div>
        {LEVELS.map(([t, as], r) => {
          const l = lit(r), col = LCOL(r);
          return (
            <div key={r} style={{position: 'absolute', left: 1240, top: RB - (r + 1) * RH, width: 580, height: RH - 4, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0 14px', boxSizing: 'border-box', background: rgba(col, 0.06 + 0.2 * l), border: `2px solid ${rgba(col, 0.25 + 0.6 * l)}`, color: C.text}}>
              <span style={{fontFamily: /[\\/&|<>!?-]/.test(t) && !/group|op|application/.test(t) ? MONO : FONT, fontSize: 24, fontWeight: 600, color: l > 0.5 ? C.text : C.dim, whiteSpace: 'pre'}}>{t}</span>
              <span style={{fontFamily: FONT, fontSize: 24, color: l > 0.5 ? col : rgba(C.dim, 0.6)}}>{as}</span>
            </div>
          );
        })}
      </In>
      {/* the expression, each operator a spring */}
      {S.on('table') ? <>
        <Svg>
          {springs.map(([[a, b], op, r], i) => <path key={i} d={zig(a + 4, b - 4, Y + 40)} fill="none" stroke={lit(r) > 0.5 ? LCOL(r) : C.slate} strokeWidth={5} strokeLinejoin="round" opacity={S.lin('table', 10, 10)} />)}
          <path d={zig(xNot + 110, xa - 6, Y + 40, 3, 12)} fill="none" stroke={lit(6) > 0.5 ? C.slate : rgba(C.slate, 0.5)} strokeWidth={4} opacity={S.lin('table', 10, 10)} />
        </Svg>
        {springs.map(([[a, b], op, r], i) => <Txt key={i} x={(a + b) / 2} y={Y - 50} center width={100} mono s={44} c={lit(r) > 0.5 ? LCOL(r) : C.dim} o={S.lin('table', 10, 10)}>{op}</Txt>)}
        {[[xa, 'a'], [xb, 'b'], [xc, 'c'], [xd, 'd']].map(([px, t]) => <Txt key={t as string} x={px as number} y={Y + 10} mono s={56} o={S.lin('table', 10, 10)}>{t}</Txt>)}
        <Txt x={xNot} y={Y + 10} mono s={56} c={lit(6) > 0.5 ? C.text : C.dim} o={S.lin('table', 10, 10)}>not</Txt>
      </> : null}
      <Lbl at="snap" d={78} x={110} y={700} s={44} mono c={C.gold}>not ((a + (b * c)) = d)</Lbl>
      <Lbl at="snap" d={20} x={110} y={800} s={28} c={C.dim}>groups 2–4 group to the left: <span style={{fontFamily: MONO, color: C.text}}>a - b - c</span> is <span style={{fontFamily: MONO, color: C.text}}>(a - b) - c</span></Lbl>
      <Lbl at="chain" x={110} y={850} s={28} c={C.dim}>group 1 groups to the right, and <span style={{color: GROUP_COLOR[0]}}>chains</span></Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0304 / S0305 a = b = c
const QE = 'a = b = c', QFS = 84, QCW = QFS * 0.6, QX = 960 - (QE.length * QCW) / 2, QY = 250;
const CARDS = ['(a = b) = c', 'a = (b = c)', '?'];
const Cards: React.FC<{flip?: number; lamps?: number}> = ({flip = 0, lamps = 0}) => (
  <>
    {CARDS.map((t, i) => {
      const isQ = i === 2, f = isQ ? flip : 0;
      const sc = Math.abs(Math.cos(Math.PI * f));
      const txt = isQ && f > 0.5 ? 'a = b /\\ b = c' : t;
      const lamp = i === 0 ? LEFT_FFF : i === 2 ? CHAIN_FFF : null;
      return (
        <div key={i} style={{position: 'absolute', left: 190 + i * 520, top: 520, width: 480, height: 170, color: C.text}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(C.panel2, 0.95), border: `3px solid ${isQ && f > 0.5 ? W.proved : C.line}`, transform: `scaleX(${sc})`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>({i + 1})</div>
            <div style={{fontFamily: MONO, fontSize: isQ && f > 0.5 ? 38 : 44, color: C.text, whiteSpace: 'pre'}}>{txt}</div>
          </div>
          {lamps > 0 && lamp !== null ? (
            <div style={{position: 'absolute', left: 170, top: 186, display: 'flex', alignItems: 'center', gap: 12, opacity: lamps}}>
              <div style={{width: 30, height: 30, borderRadius: 15, background: lamp ? W.proved : W.invalid, boxShadow: `0 0 18px ${lamp ? W.proved : W.invalid}`}} />
              <span style={{fontFamily: MONO, fontSize: 32, color: lamp ? W.proved : W.invalid}}>{lamp ? 'true' : 'false'}</span>
            </div>
          ) : null}
        </div>
      );
    })}
  </>
);
export const S0304: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: a = b = c</H>
    <In at="q" from="fade" x={0} y={0}>
      <div style={{position: 'absolute', left: QX, top: QY, fontFamily: MONO, fontSize: QFS, color: C.text, whiteSpace: 'pre'}}>{QE}</div>
      <Cards />
    </In>
    <Lbl at="q" d={10} x={960} y={400} center s={30} c={C.dim}>= is group 1. Which reading?</Lbl>
    <Ring x={1720} y={300} />
  </>
);
export const S0305: React.FC = () => {
  const S = useS();
  const ch = S.ease('chain', 18);
  const ring = (i0: number, i1: number, p: number, glowB = false) => (
    <ellipse cx={QX + ((i0 + i1 + 1) / 2) * QCW} cy={QY + QFS * 0.62} rx={((i1 - i0 + 1) / 2) * QCW + 22} ry={QFS * 0.62} fill="none" stroke={glowB ? C.teal : C.teal} strokeWidth={5} opacity={p} />
  );
  const E2 = '0 <= i < j < length a', E2FS = 48, E2CW = E2FS * 0.6, E2X = 150, E2Y = 800;
  const r2 = S.ease('ex', 16, 10);
  const segs = [[0, 5], [5, 9], [9, 20]];
  return (
    <>
      <H color={C.amber}>Answer: group 1 chains</H>
      <div style={{position: 'absolute', left: QX, top: QY, fontFamily: MONO, fontSize: QFS, color: C.text, whiteSpace: 'pre'}}>
        {QE.split('').map((c, i) => <span key={i} style={{color: i === 4 && ch > 0.5 ? C.teal : C.text, textShadow: i === 4 && ch > 0.5 ? `0 0 18px ${C.teal}` : undefined}}>{c}</span>)}
      </div>
      <Svg>{ring(0, 4, ch)}{ring(4, 8, S.ease('chain', 18, 10))}</Svg>
      <Cards flip={S.ease('flip', 16)} lamps={S.lin('false', 10, 30)} />
      <ChipAt at="flip" d={18} x={1240} y={460} kind="ok" t="a chain" size={26} />
      {/* switches: a, b, c all false */}
      {S.on('false') ? (
        <div style={{position: 'absolute', left: 190, top: 410, display: 'flex', gap: 30, opacity: S.lin('false', 10), color: C.text}}>
          {['a', 'b', 'c'].map(v => (
            <div key={v} style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontSize: 32}}>
              {v}<div style={{width: 60, height: 30, borderRadius: 15, background: rgba(C.dim, 0.3), position: 'relative'}}><div style={{position: 'absolute', left: 3, top: 3, width: 24, height: 24, borderRadius: 12, background: C.dim}} /></div>
              <span style={{fontSize: 26, color: C.dim}}>false</span>
            </div>
          ))}
        </div>
      ) : null}
      {/* the longer chain */}
      {S.on('ex') ? <div style={{position: 'absolute', left: E2X, top: E2Y, fontFamily: MONO, fontSize: E2FS, color: C.text, whiteSpace: 'pre', opacity: S.lin('ex', 10)}}>{E2}</div> : null}
      <Svg>
        {S.on('ex') ? segs.map(([a, b], i) => (
          <rect key={i} x={E2X + a * E2CW - 10 + i * 4} y={E2Y - 6 + (i % 2) * 6} width={(b - a + 1) * E2CW + 20 - i * 8} height={E2FS * 1.25} rx={30} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.ease('ex', 14, 10 + i * 12) * r2} />
        )) : null}
      </Svg>
      <Lbl at="and" d={6} x={E2X + 22 * E2CW + 80} y={E2Y + 4} s={44} mono c={C.gold}>{'0 <= i /\\ i < j /\\ j < length a'}</Lbl>
      <Lbl at="and" d={6} x={E2X + 22 * E2CW + 14} y={E2Y + 4} s={44} c={C.gold}>⇒</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0306 Operators as names
const NameCard: React.FC<{at: string; x: number; y: number; name: string; label: string; slots: number}> = ({at, x, y, name, label, slots}) => {
  const S = useS();
  const p = S.ease(at, 20);
  if (!S.on(at)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 440, height: 230, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40}px)`, color: C.text}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(C.panel2, 0.95), border: `3px solid ${C.violet}`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>{name}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 118, textAlign: 'center', fontFamily: FONT, fontSize: 28, color: C.violet, fontWeight: 700}}>{label}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 168, display: 'flex', justifyContent: 'center', gap: 16}}>
        {Array.from({length: slots}, (_, i) => <div key={i} style={{width: 64, height: 36, borderRadius: 8, border: `2.5px dashed ${C.slate}`}} />)}
        {slots === 0 ? null : <span style={{fontFamily: FONT, fontSize: 24, color: C.dim, alignSelf: 'center'}}>{slots === 1 ? 'one input' : 'two inputs'}</span>}
      </div>
    </div>
  );
};
export const S0306: React.FC = () => {
  const S = useS();
  const pen = S.ease('pen', 20);
  return (
    <>
      <H color={C.violet}>Operators as names</H>
      <Lbl at={0} d={6} x={100} y={238} s={30} w={500} c={C.dim}>an operator in round brackets is a name for it</Lbl>
      <NameCard at="bin" x={130} y={310} name="(-)" label="binary minus" slots={2} />
      <NameCard at="neg" x={740} y={310} name="(-_)" label="prefix negation" slots={1} />
      <NameCard at="tight" x={1350} y={310} name="(!)" label="tight: no marker needed" slots={1} />
      <In at="qual" x={130} y={640} from="left"><Box s={48} c={C.blue}>Map.S.([]) m i</Box></In>
      <Lbl at="qual" d={14} x={130} y={730} s={28} c={C.dim}>a qualifier reaches operators too</Lbl>
      {S.on('spec') ? (
        <div style={{position: 'absolute', left: 1050, top: 620, width: 640, height: 170, opacity: S.lin('spec', 12), color: C.text}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(C.panel2, 0.95), border: `3px solid ${C.slate}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 40, background: 'linear-gradient(180deg, #7fe3ff, #c79bff, #ffcf5c, #7fe3ff)', opacity: 0.8}} />
          </div>
          <div style={{position: 'absolute', left: 70, top: 22, fontFamily: MONO, fontSize: 56, fontWeight: 700}}>(+)'spec</div>
          <div style={{position: 'absolute', left: 70, top: 104, fontFamily: FONT, fontSize: 28, color: C.dim}}>created by Why3 · a fact about (+)</div>
        </div>
      ) : null}
      {S.on('pen') ? (
        <svg width={120} height={120} style={{position: 'absolute', left: lerp(1760, 1610, pen), top: lerp(820, 720, pen), overflow: 'visible', opacity: S.lin('pen', 8)}}>
          <g transform="rotate(-40 60 60)">
            <rect x={44} y={0} width={32} height={90} rx={4} fill={C.gold} />
            <polygon points="44,90 76,90 60,118" fill="#efe6cf" />
          </g>
        </svg>
      ) : null}
      <ChipAt at="pen" d={20} x={1050} y={820} kind="no" t="read it, never write it" size={28} />
    </>
  );
};
