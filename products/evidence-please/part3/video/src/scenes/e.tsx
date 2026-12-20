// Overloading indexing: GetElem's four parameters; brackets for the spiders; a Pos index that can't reach the hedgehog;
// a Boolean grid reference on a map square.
import React from 'react';
import {C, H, Svg, useS, rgba, interpolate, CL, MONO, FONT, Ring} from '../kit';
import {LeanCard, leanGeom, Info, Nope} from '../lean';
import {Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {InstanceTable, IRow} from '../instances';
import {MAP} from '../course';
import {Tx, LnL, Cap, Cell, Spider, Hedgehog, Deer, Snail, TPOS, TNAT, WARM, MAGENTA, lerp, smooth, cl01, mix, dk} from '../world';
import {GETELEM_CLASS, GETELEM_NEL, NEL_EVALS, NEL_R0, NEL_R2, NEL_GOAL, NEL_ERR1, GETELEM_POS, CRITTERS_DEF, CRIT_EVAL1, CRIT_R1, CRIT_R2, CRIT_GOAL, GETELEM_BOOL, BOOL_P, BOOL_EVALS} from '../code';

const cardW = (lines: string[], s: number) => Math.round(Math.max(...lines.map(l => l.length)) * s * 0.6 + s * 1.6 + 8);
const SPIDER_COLS = ['#c9a24a', '#8a7356', '#6f5a45', '#9b7a55', '#a8875f'];

/** The non-empty list as cells: the head set apart, then the tail. */
const SpiderCells: React.FC<{x: number; y: number; w: number; h: number; gap?: number; o?: number; names?: string[]; lit?: number[]; s?: number}> = ({x, y, w, h, gap = 14, o = 1, names, lit = [], s = 1}) => (
  <g opacity={o}>
    {Array.from({length: 5}, (_, i) => {
      const cx = x + i * (w + gap) + (i > 0 ? 22 : 0);
      return <Cell key={i} x={cx} y={y} w={w} h={h} label={names ? names[i] : undefined} ls={20} c={i === 0 ? C.gold : C.slate} lit={lit[i] ?? 0}>
        <Spider cx={cx + w / 2} cy={y + (names ? h * 0.4 : h / 2)} s={s} c={SPIDER_COLS[i]} />
      </Cell>;
    })}
  </g>
);
const cellX = (x: number, w: number, gap: number, i: number) => x + i * (w + gap) + (i > 0 ? 22 : 0);

// ------------------------------------------------------------------ S0401 The indexing class
export const S0401: React.FC = () => {
  const S = useS();
  const CD = {x: 80, y: 470, s: 28};
  const L = GETELEM_CLASS.split('\n');
  const g = leanGeom(CD.x, CD.y, CD.s);
  const W = cardW(L, CD.s);
  const spIn = S.ease('back', 16);
  const LABS = [{n: 2, t: 'collection', at: 'coll', out: false}, {n: 3, t: 'index', at: 'idx', out: false}, {n: 4, t: 'entry', at: 'item', out: true}, {n: 5, t: 'what counts as evidence', at: 'ev', out: true}];
  const warm = S.ease('outs', 14);
  const ARG = [{a: 12, b: 22, at: 'c1'}, {a: 25, b: 34, at: 'c2'}, {a: 37, b: 49, at: 'c3'}];
  const yU = g.under(6) + 6;
  return (<>
    <H at="back">The indexing class</H>
    {/* the spiders, small, with in-bounds and get under them */}
    <Svg style={{opacity: spIn}}>
      <SpiderCells x={90} y={250} w={104} h={84} s={0.9} />
      <Tx x={90 + 52} y={238} s={22} c={C.gold}>head</Tx>
      <Tx x={cellX(90, 104, 14, 1) + (4 * 118 - 14) / 2} y={238} s={22} c={C.dim}>tail</Tx>
    </Svg>
    {S.on('inb') ? <LnL x={96} y={356} t="inBounds" s={26} bg o={S.ease('inb', 12)} /> : null}
    {S.on('getc') ? <LnL x={330} y={356} t="get" s={26} bg o={S.ease('getc', 12)} /> : null}
    {S.on('brack') ? <LnL x={500} y={356} t="idahoSpiders[2]" s={26} bg o={S.ease('brack', 12)} /> : null}
    {S.on('brack') ? <Cap x={800} y={364} s={26} o={S.ease('brack', 12, 6)}>square brackets need an instance</Cap> : null}
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={W} lines={L.map((t, i) => ({t, at: S.at('inst', i * 4)}))} at="inst"
      marks={[{at: 'outs', line: 4, a: 11, b: 19, c: WARM}, {at: 'outs', line: 5, a: 15, b: 23, c: WARM}]}
      hl={[{at: 'meth', a: 6, b: 6, c: C.blue}]} />
    <Illus x={CD.x + W - 140} y={CD.y - 42} t="simplified" o={S.ease('inst', 12)} />
    {/* a label for each parameter */}
    <Svg>
      {LABS.map((l, i) => {
        const p = S.ease(l.at, 14);
        if (p <= 0) return null;
        const end = g.col(L[l.n - 1].length) + 10;
        const lx = 1150;
        const col = l.out ? mix(C.teal, WARM, warm) : C.teal;
        return <g key={i} opacity={p}>
          <line x1={end} y1={g.mid(l.n)} x2={lerp(end, lx - 14, p)} y2={g.mid(l.n)} stroke={col} strokeWidth={3} strokeDasharray="4 6" />
          <circle cx={lx - 6} cy={g.mid(l.n)} r={6} fill={col} />
          <Tx x={lx + 10} y={g.mid(l.n) + 10} s={30} a="start" c={col} w={700}>{l.t}</Tx>
          {l.out && warm > 0 ? <Tx x={lx + 10 + (l.t.length * 15.5) + 16} y={g.mid(l.n) + 9} s={24} a="start" c={WARM} o={warm}>output</Tx> : null}
        </g>;
      })}
      {/* the method: three arrows in, one out */}
      {ARG.map((a, i) => {
        const p = S.ease(a.at, 12);
        if (p <= 0) return null;
        const cx = (g.col(a.a) + g.col(a.b)) / 2;
        return <g key={i} opacity={p}>
          <line x1={cx} y1={yU + 66} x2={cx} y2={lerp(yU + 66, yU + 14, p)} stroke={C.teal} strokeWidth={4} strokeLinecap="round" />
          <polygon points={`${cx},${yU + 4} ${cx - 9},${yU + 18} ${cx + 9},${yU + 18}`} fill={C.teal} opacity={p} />
          <Tx x={cx} y={yU + 96} s={24} c={C.teal}>{['a collection', 'an index', 'the evidence'][i]}</Tx>
        </g>;
      })}
      {S.on('ret') ? (() => {
        const p = S.ease('ret', 10);
        const x0 = g.col(56) + 6, y0 = g.mid(6);
        return <g opacity={p}>
          <line x1={x0} y1={y0} x2={lerp(x0, x0 + 70, p)} y2={y0} stroke={WARM} strokeWidth={4} strokeLinecap="round" />
          <polygon points={`${x0 + 86},${y0} ${x0 + 70},${y0 - 9} ${x0 + 70},${y0 + 9}`} fill={WARM} />
          <Tx x={x0 + 100} y={y0 + 9} s={26} a="start" c={WARM}>an entry</Tx>
        </g>;
      })() : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0402 Brackets for spiders
const NEL_NAMES = ['Banded Garden', 'Long-legged', 'Wolf', 'Hobo', 'Cat-faced'];
export const S0402: React.FC = () => {
  const S = useS();
  const CD = {x: 80, y: 240, s: 26};
  const IL = GETELEM_NEL.split('\n');
  const BOX = [
    {lab: 'collection', v: 'NonEmptyList α', w: 300, at: 'c1', out: false},
    {lab: 'index', v: 'Nat', w: 150, at: 'c2', out: false},
    {lab: 'entry', v: 'α', w: 120, at: 'c3', out: true},
    {lab: 'what counts as evidence', v: 'NonEmptyList.inBounds', w: 400, at: 'c4', out: true},
  ];
  let bx = 80;
  const boxes = BOX.map(b => { const o = {...b, x: bx}; bx += b.w + 26; return o; });
  // the spider cells, large
  const CX = 80, CY = 650, CWc = 172, CH = 150, GAPc = 14;
  const cx = (i: number) => cellX(CX, CWc, GAPc, i);
  // brackets: round cell 0 on {zero}, cell 2 on {two}, past the end on {nine}
  const a0 = S.ease('zero', 14), a2 = S.ease('two', 16), a9 = S.ease('nine', 22);
  const left = lerp(lerp(cx(0) - 16, cx(2) - 16, a2), cx(4) + CWc + 70, a9);
  const right = lerp(lerp(cx(0) + CWc + 16, cx(2) + CWc + 16, a2), cx(4) + CWc + 150, a9);
  const bcol = mix(C.gold, C.red, a9);
  const rows: IRow[] = [{id: 'nel', cls: 'GetElem', args: ['NonEmptyList α', 'Nat', 'α', 'inBounds'], impl: 'get', at: 'get'}];
  const EV = {x: 1250, y: 470, s: 28};
  const EVL = NEL_EVALS.split('\n');
  return (<>
    <H at="fill">Brackets for spiders</H>
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={cardW(IL, CD.s)} lines={IL} at="fill" />
    {/* the four labels from the class, filled with this instance's arguments */}
    <Svg>
      {boxes.map((b, i) => {
        const p = S.ease(b.at, 12);
        const col = b.out ? WARM : C.teal;
        return <g key={i} opacity={S.ease('fill', 12)}>
          <Tx x={b.x + b.w / 2} y={392} s={24} c={col} w={700}>{b.lab}</Tx>
          <rect x={b.x} y={406} width={b.w} height={64} rx={12} fill={p > 0 ? rgba(col, 0.1 * p) : '#14171d'} stroke={col} strokeWidth={2.5} strokeDasharray={p > 0.5 ? undefined : '8 6'} />
          <Tx x={b.x + b.w / 2} y={448} s={26} m c={b.v === 'α' || b.v === 'Nat' || b.v.startsWith('NonEmptyList α') ? C.teal : C.text} o={p}>{b.v}</Tx>
        </g>;
      })}
    </Svg>
    <InstanceTable x={80} y={500} w={760} s={22} rows={rows} at="get" tag={null} />
    {/* the spiders, large; brackets close round the cell looked up */}
    <Svg style={{opacity: S.ease('easy', 14)}}>
      <SpiderCells x={CX} y={CY} w={CWc} h={CH} gap={GAPc} names={NEL_NAMES} s={1.3} lit={[a0 * (1 - a2), 0, a2 * (1 - a9), 0, 0]} />
      {[0, 1, 2, 3, 4].map(i => <Tx key={i} x={cx(i) + CWc / 2} y={CY - 16} s={24} m c={C.dim}>{String(i)}</Tx>)}
      {a0 > 0 ? <g opacity={a0}>
        <path d={`M${left + 14},${CY - 34} L${left},${CY - 34} L${left},${CY + CH + 14} L${left + 14},${CY + CH + 14}`} fill="none" stroke={bcol} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${right - 14},${CY - 34} L${right},${CY - 34} L${right},${CY + CH + 14} L${right - 14},${CY + CH + 14}`} fill="none" stroke={bcol} strokeWidth={6} strokeLinejoin="round" />
        {a9 > 0.6 ? <Tx x={(left + right) / 2} y={CY + CH / 2 + 12} s={36} m c={C.red} o={(a9 - 0.6) / 0.4}>9</Tx> : null}
      </g> : null}
    </Svg>
    <LeanCard x={EV.x} y={EV.y} s={EV.s} w={cardW(EVL, EV.s) + 20} lines={[{t: EVL[0], at: 'zero'}, {t: EVL[1], at: 'two'}, {t: EVL[2], at: 'nine'}]} at="zero"
      marks={[{at: 'nine', line: 3, a: 6, b: 21, wave: true}]} />
    <Info x={EV.x} y={EV.y + 190} w={cardW(EVL, EV.s) + 20} s={26} lines={[{t: NEL_R0}, {t: NEL_R2, at: S.at('two', 8)}]} at="zero" d={8} />
    <Nope x={80} y={870} w={1060} s={24} msg={[NEL_ERR1, '  …', NEL_GOAL]} at="nine" d={14} title="Lean says no" />
    {S.on('nine', 14) ? <Illus x={1150} y={880} t="output trimmed" o={S.ease('nine', 12, 14)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 Counting from one (pause)
const CRIT = [{name: '"hedgehog"', D: Hedgehog}, {name: '"deer"', D: Deer}, {name: '"snail"', D: Snail}];
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const IL = GETELEM_POS.split('\n'), DL = CRITTERS_DEF.split('\n');
  const X0 = 440, Y0 = 530, CWc = 300, CH = 190, GAPc = 50;
  const cx = (i: number) => X0 + i * (CWc + GAPc);
  const critIn = S.ease('crit', 16);
  // the Pos marker
  const drop = S.on('deer') ? S.sp('deer', 0, {damping: 12, stiffness: 140}) : 0;
  const to2 = S.ease('two', 16), off = S.ease('three', 16);
  const hold = S.at('none');
  // tries to go left of 1, held: a push and a bounce back
  const tryL = S.f < hold ? 0 : interpolate(S.f, [hold, hold + 10, hold + 16, hold + 26, hold + 32, hold + 44], [0, -0.42, -0.3, -0.42, -0.25, 0], CL);
  const pos = 1 + to2 + off * 1.2;
  const mx = cx(0) + CWc / 2 + (CWc + GAPc) * lerp(pos, 1, S.ease('none', 12, -4)) + tryL * (CWc + GAPc);
  const my = lerp(Y0 - 260, Y0 - 70, drop);
  const rose = off * (1 - S.ease('none', 10, -4));
  const zeroDim = S.ease('zero', 14);
  const n = S.on('none') ? 1 : S.on('three') ? 3 : S.on('two') ? 2 : 1;
  return (<>
    <H at="inputs">Counting from one</H>
    <div style={{opacity: dim}}>
      <LeanCard x={80} y={240} s={26} w={cardW(IL, 26)} lines={IL} at="inst" />
      <LeanCard x={1040} y={240} s={26} w={cardW(DL, 26)} lines={DL} at="crit" />
      {S.on('old') ? <Cap x={80} y={250} s={28} o={S.ease('old', 10) * (1 - S.ease('inst', 8))}>collection and index: inputs. An old collection, a new index type.</Cap> : null}
    </div>
    <Svg>
      {CRIT.map((c, i) => <g key={i} opacity={critIn}>
        <Cell x={cx(i)} y={Y0} w={CWc} h={CH} label={c.name} idx={i} c={C.gold} ls={28} lit={S.on('deer') && Math.round(pos) === i && off < 0.5 ? 1 : 0} dim={i === 0 ? zeroDim : 0}>
          <c.D cx={cx(i) + CWc / 2} cy={Y0 + CH * 0.42} s={1.05} />
        </Cell>
      </g>)}
      {critIn > 0 ? <Tx x={cx(0) - 40} y={Y0 - 14} s={22} a="end" c={C.dim} o={critIn}>Nat position</Tx> : null}
      {S.on('deer') ? <g transform={`translate(${mx},${my})`}>
        <path d="M0,46 L-22,6 A30,30 0 1 1 22,6 Z" fill={mix(TPOS, C.red, rose)} stroke={dk(mix(TPOS, C.red, rose), 0.4)} strokeWidth={3} />
        <circle cx={0} cy={-14} r={22} fill="#0f2522" opacity={0.6} />
        <Tx x={0} y={-4} s={30} m c="#f2fffd">{String(n)}</Tx>
        <Tx x={34} y={-6} s={22} a="start" c={mix(TPOS, C.red, rose)}>: Pos</Tx>
      </g> : null}
      {S.on('none', 14) ? <g opacity={S.ease('none', 10, 14)}>
        <line x1={cx(1) - GAPc / 2} y1={Y0 - 100} x2={cx(1) - GAPc / 2} y2={Y0 + CH + 10} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />
        <Tx x={cx(1) - GAPc / 2 - 14} y={Y0 - 56} s={24} a="end" c={C.red}>no Pos below one</Tx>
      </g> : null}
    </Svg>
    <div style={{opacity: dim}}>
      <LeanCard x={1040} y={340} s={26} w={cardW(DL, 26)} lines={[CRIT_EVAL1]} at="q" />
    </div>
    <Question at="q" y={748} x={420} w={1080}>What does <span style={{fontFamily: MONO}}>woodlandCritters[(1 : Pos)]</span> give?</Question>
    <Ring x={1700} y={560} />
    <Info x={440} y={772} w={420} s={28} lines={[{t: CRIT_R1}, {t: CRIT_R2, at: 'two'}]} at="deer" d={14} />
    <Nope x={900} y={772} w={940} s={26} msg={[CRIT_GOAL]} at="three" d={8} />
    {S.on('three', 8) ? <Illus x={1640} y={920} t="output trimmed" o={S.ease('three', 10, 8)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 A Boolean index: a map grid reference
export const S0404: React.FC = () => {
  const S = useS();
  const MX = 230, MY = 300, MS = 480, N = 6, U = MS / N;
  const px = (e: number) => MX + e * U, py = (n: number) => MY + MS - n * U;
  const mapIn = S.sp('grid', 0, {damping: 16});
  const ef = smooth(S.lin('east', 24)), nf = smooth(S.lin('north', 24));
  const read = S.ease('three', 12);
  const IL = GETELEM_BOOL.split('\n');
  const EL = [BOOL_P, '', ...BOOL_EVALS.split('\n')];
  const gE = leanGeom(760, 600, 26);
  const valid = S.ease('valid', 14), tru = S.ease('truep', 12);
  return (<>
    <H at="idx">A Boolean index</H>
    <LeanCard x={760} y={250} s={26} w={cardW(IL, 26)} lines={IL} at="idx" />
    {/* the point and its two fields */}
    <LeanCard x={760} y={600} s={26} w={cardW(EL, 26)} lines={EL.map((t, i) => ({t, at: i === 0 ? 'bool' : S.at('three')}))} at="bool"
      marks={[{at: 'fx', line: 1, a: 24, b: 30, c: C.gold}, {at: 'ty', line: 1, a: 32, b: 38, c: C.gold}]} />
    <Info x={760 + cardW(EL, 26) + 30} y={600 + 2 * 37.7} w={160} s={28} lines={[{t: '3'}, {t: '5', at: S.at('three', 30)}]} at="three" d={10} />
    {/* the instance as a row: its evidence slot always holds True */}
    {valid > 0 ? <Svg style={{opacity: valid}}>
      {[{t: 'GetElem', w: 150, c: C.violet}, {t: 'PPoint α', w: 160, c: C.teal}, {t: 'Bool', w: 100, c: C.teal}, {t: 'α', w: 60, c: C.teal}].map((k, i, a) => {
        const x = 760 + a.slice(0, i).reduce((s, b) => s + b.w + 14, 0);
        return <g key={i}><rect x={x} y={440} width={k.w} height={58} rx={10} fill="#1c2028" stroke={C.line} strokeWidth={2} /><Tx x={x + k.w / 2} y={479} s={26} m c={k.c}>{k.t}</Tx></g>;
      })}
      <rect x={1330} y={432} width={260} height={74} rx={14} fill={rgba(C.green, 0.08)} stroke={C.green} strokeWidth={2.5} strokeDasharray="8 6" />
      <Tx x={1460} y={424} s={22} c={C.dim}>evidence, any index</Tx>
      <rect x={1366} y={445} width={188} height={48} rx={24} fill={rgba(C.green, 0.2 + 0.3 * tru)} stroke={C.green} strokeWidth={3} />
      <Tx x={1460} y={479} s={28} m c={C.green}>True</Tx>
      {tru > 0 ? <Tx x={1610} y={480} s={26} a="start" c={C.green} o={tru}>always proved</Tx> : null}
    </Svg> : null}
    {/* the map square */}
    <Svg style={{opacity: Math.min(1, mapIn * 1.4), transform: `translateY(${(1 - mapIn) * 40}px)`}}>
      <rect x={MX + 8} y={MY + 14} width={MS} height={MS} rx={6} fill="#000" opacity={0.35} />
      <rect x={MX} y={MY} width={MS} height={MS} rx={6} fill={MAP.paper} stroke={MAP.paperEdge} strokeWidth={2} />
      <path d={`M${MX + 40},${MY + 380} C${MX + 140},${MY + 300} ${MX + 260},${MY + 420} ${MX + 380},${MY + 330} C${MX + 420},${MY + 300} ${MX + 450},${MY + 330} ${MX + MS},${MY + 330}`} fill="none" stroke={MAP.contour} strokeWidth={2} opacity={0.7} />
      <path d={`M${MX},${MY + 470} C${MX + 160},${MY + 380} ${MX + 300},${MY + 500} ${MX + MS},${MY + 430}`} fill="none" stroke={MAP.contour} strokeWidth={2} opacity={0.6} />
      <ellipse cx={MX + 360} cy={MY + 140} rx={90} ry={60} fill={MAP.green} opacity={0.8} />
      {Array.from({length: N + 1}, (_, i) => <g key={i}>
        <line x1={px(i)} y1={MY} x2={px(i)} y2={MY + MS} stroke="#5a86b8" strokeWidth={i % N === 0 ? 2 : 1.4} opacity={0.6} />
        <line x1={MX} y1={py(i)} x2={MX + MS} y2={py(i)} stroke="#5a86b8" strokeWidth={i % N === 0 ? 2 : 1.4} opacity={0.6} />
        <Tx x={px(i)} y={MY + MS + 30} s={22} m c={C.dim}>{String(i)}</Tx>
        <Tx x={MX - 16} y={py(i) + 8} s={22} m a="end" c={C.dim}>{String(i)}</Tx>
      </g>)}
      <circle cx={px(3)} cy={py(5)} r={30} fill="none" stroke={MAP.mag} strokeWidth={5} />
      <circle cx={px(3)} cy={py(5)} r={4} fill={MAP.mag} />
      {/* false along the bottom, true up the side */}
      {S.on('east') ? <g transform={`translate(${lerp(px(0), px(3), ef)},${MY + MS + 64})`}>
        <rect x={-58} y={-24} width={116} height={46} rx={23} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
        <Tx x={0} y={9} s={26} m c={C.violet}>{read > 0.5 ? '3' : 'false'}</Tx>
        <line x1={0} y1={-26} x2={0} y2={-40} stroke={C.violet} strokeWidth={3} opacity={ef} />
      </g> : null}
      {S.on('north') ? <g transform={`translate(${MX - 98},${lerp(py(0), py(5), nf)})`}>
        <rect x={-50} y={-24} width={100} height={46} rx={23} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={3} />
        <Tx x={0} y={9} s={26} m c={C.violet}>{read > 0.5 ? '5' : 'true'}</Tx>
      </g> : null}
      {ef > 0.9 ? <line x1={px(3)} y1={MY + MS} x2={px(3)} y2={py(5) + 30} stroke={C.violet} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.8} /> : null}
      {nf > 0.9 ? <line x1={MX} y1={py(5)} x2={px(3) - 30} y2={py(5)} stroke={C.violet} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.8} /> : null}
    </Svg>
    {S.on('grid') ? <Illus x={MX + MS - 170} y={MY - 40} t="illustration" o={mapIn} /> : null}
    {S.on('east') ? <Cap x={MX + 200} y={MY + MS + 90} s={24} c={C.dim} o={ef}>easting</Cap> : null}
    {S.on('north') ? <Cap x={MX - 130} y={MY - 44} s={24} c={C.dim} o={nf}>northing</Cap> : null}
  </>);
};
