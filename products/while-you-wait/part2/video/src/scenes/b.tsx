// "Two things at a time": spawn_task, the handle, join, fairness, awaiting in turn.
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {TimeChart, chartGeom, Dot} from '../timechart';
import {TimeTerm} from '../timeterm';
import {Swivel, SWIVEL_EYES, Hand, Run, CodeLine, Pt, lerp, smooth, clamp01, knots, mono, mix, dk, lt} from '../world';
import {SPAWN, SPAWN_R, HANDLE_R, JOIN, JOIN_R, EACH, parse} from '../code';

// ------------------------------------------------------------------ shared layout for S0102 and S0103
const MS = 24, MX = 100, MY = 230;
const CHS = {x: 100, y: 780, w: 1100, t1: 5, rows: 2, rowH: 76, labelW: 200};
const ROWS = [{name: 'task', color: C.blue}, {name: 'main block', color: C.orange}];
const SL = SPAWN.split('\n');
const MOVING = [{t: 'async {', from: [0, 17]}, ...[1, 2, 3, 4].map(i => ({t: SL[i], from: [i, 0]})), {t: '}', from: [5, 0]}];
/** The listing with the spawned block gone from it (q = how far it has left), optionally with the handle typed in. */
const MainCard: React.FC<{q: number; handle?: number; awaitLine?: number; hlMain?: number; hlSleep?: number}> = ({q, handle = 0, awaitLine = 0, hlMain = 0, hlSleep = 0}) => {
  const g = rustGeom(MX, MY, MS);
  const pre = 'let handle = '.slice(0, Math.round(handle * 13));
  const rows = 11 + (awaitLine > 0 ? 2 * smooth(clamp01(awaitLine * 3)) : 0);
  const W = 830;
  const hl = (i: number, c: string, o: number, from = 0, to = 52) => o > 0 ? <div style={{position: 'absolute', left: 32 + from * MS * 0.6 - 6, top: 22 + i * MS * 1.5, width: (to - from) * MS * 0.6 + 12, height: MS * 1.5, background: rgba(c, 0.16 * o), borderLeft: `5px solid ${rgba(c, o)}`, borderRadius: 6}} /> : null;
  return (
    <div style={{position: 'absolute', left: MX, top: MY, width: W, height: 44 + rows * MS * 1.5}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {hl(7, C.orange, hlMain, 0, 50)}{hl(9, C.violet, hlSleep, 4, 50)}
      {q > 0 ? <div style={{position: 'absolute', left: 32 + (pre.length + 17) * MS * 0.6 - 4, top: 22 + 2, width: 30 * MS * 0.6, height: MS * 1.5 * 6 - 8, border: `2.5px dashed ${rgba(C.blue, 0.5 * smooth(q * 2))}`, borderRadius: 10}} /> : null}
      <CodeLine t={pre + 'trpl::spawn_task(' + (q > 0 ? '' : 'async {')} x={32} y={22} s={MS} />
      {[1, 2, 3, 4].map(i => q > 0 ? null : <CodeLine key={i} t={SL[i]} x={32} y={22 + i * MS * 1.5} s={MS} />)}
      <CodeLine t={q > 0 ? ' );' : '});'} x={32} y={22 + 5 * MS * 1.5} s={MS} />
      {SL.slice(6).map((l, k) => <CodeLine key={k} t={l} x={32} y={22 + (6 + k) * MS * 1.5} s={MS} />)}
      {awaitLine > 0 ? <CodeLine t={'handle.await.unwrap();'.slice(0, Math.round(22 * clamp01(awaitLine * 1.4)))} x={32} y={22 + 12 * MS * 1.5} s={MS} /> : null}
      {void g}
    </div>
  );
};
/** The spawned block on its way out: from its place in the listing, to the right, then down into the chart's top row. */
const Leaving: React.FC<{q: number}> = ({q}) => {
  if (q <= 0 || q >= 1) return null;
  const g = rustGeom(MX, MY, MS), cg = chartGeom(CHS);
  // right and smaller, clear of the listing; down beside it; then left into the chart's top row, as its label
  const a = smooth(clamp01(q / 0.35)), d = smooth(clamp01((q - 0.35) / 0.3)), b = smooth(clamp01((q - 0.65) / 0.35));
  const dx = lerp(0, 860, a), sc = lerp(lerp(1, 0.5, a), 0.2, b);
  const tx = lerp(g.colX(0) + dx, cg.left - 196, b), ty = lerp(lerp(g.lineTop(0), cg.rowY(0) - 30, d), cg.rowY(0) - 14, b);
  return (
    <div style={{position: 'absolute', left: tx, top: ty, transformOrigin: '0 0', transform: `scale(${sc})`, opacity: 1 - smooth(clamp01((q - 0.86) / 0.14))}}>
      <div style={{position: 'absolute', left: -Math.min(dx, 400) / sc, top: 0, width: Math.min(dx, 400) / sc + 4, height: 6 * MS * 1.5, background: `linear-gradient(90deg, transparent, ${rgba(C.blue, 0.4)})`, opacity: 1 - d}} />
      <div style={{position: 'absolute', left: -14, top: -4, width: 800, height: 6 * MS * 1.5 + 8, borderRadius: 10, background: rgba('#1b1e25', 0.9 * a), borderLeft: `6px solid ${C.blue}`, boxShadow: `0 10px 30px rgba(0,0,0,${0.4 * a})`}} />
      {MOVING.map((m, i) => <CodeLine key={i} t={m.t} x={(m.from[1] * MS * 0.6) * (1 - a)} y={i * MS * 1.5} s={MS} />)}
    </div>
  );
};

// ------------------------------------------------------------------ S0102 A spawned task
export const S0102: React.FC = () => {
  const S = useS();
  const leave = S.lin('own', 70, 2);
  const run = parse(SPAWN_R);
  const pairAt = (k: number) => S.at('sleep', 46 + k * 50);
  const dots: Dot[] = [];
  for (let k = 0; k < 4; k++) {
    dots.push({row: 0, t: +run[2 * k].time, at: pairAt(k), drop: 70});
    dots.push({row: 1, t: +run[2 * k + 1].time, at: pairAt(k), d: 3, drop: 70});
  }
  const cg = chartGeom(CHS);
  return (<>
    <H at="two">A spawned task</H>
    <MainCard q={leave > 0.02 ? 1 : 0} hlMain={S.ease('main', 12) * (1 - S.lin('sleep', 10))} hlSleep={S.ease('sleep', 12)} />
    <Leaving q={leave} />
    {S.on('spawn') ? <div style={{position: 'absolute', left: MX + 32 - 6, top: MY + 22, width: 17 * MS * 0.6 + 12, height: MS * 1.5, borderRadius: 6, background: rgba(C.blue, 0.18 * S.ease('spawn', 10)), border: `2px solid ${rgba(C.blue, 0.7 * S.ease('spawn', 10))}`}} /> : null}
    <TimeChart {...CHS} ticks={0.5} rowsInfo={ROWS} at="own" d={50} dots={dots} labelS={28} />
    <TimeTerm x={1250} y={MY} w={610} s={22} at="sleep" d={0} cmdAt={S.at('sleep', 4)} rows={14}
      lines={run.slice(0, 8).map((l, i) => ({...l, at: pairAt(Math.floor(i / 2)), d: (i % 2) * 3 + 2}))} />
    <Svg>
      {S.on('pairs') ? [0, 1, 2, 3].map(k => { const x = cg.tx(+run[2 * k].time); return <g key={k} opacity={S.ease('pairs', 12, k * 6)}><rect x={x - 22} y={cg.rowY(0) - 26} width={44} height={cg.rowY(1) - cg.rowY(0) + 52} rx={22} fill="none" stroke={C.text} strokeWidth={3} opacity={0.7} /></g>; }) : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0103 It stopped early
export const S0103: React.FC = () => {
  const S = useS();
  const run = parse(SPAWN_R), full = parse(HANDLE_R);
  const cg = chartGeom(CHS);
  // after "await it", the chart switches to the second run (it started 0.1 s earlier: every dot slides back 0.1 s)
  const sw = smooth(S.lin('await', 30, 10));
  const lineT = lerp(2.1, 4.5, smooth(S.lin('await', 70, 16)));
  const shift = -0.1 * sw;
  const blueT = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => 0.1 + k * 0.5 + shift);
  const dots: Dot[] = [
    ...[0, 1, 2, 3].map(k => ({row: 1, t: 0.1 + k * 0.5 + shift})),
    ...blueT.map((t, k): Dot => k === 4 ? {row: 0, t, at: 'count', d: 6} : k > 4 ? {row: 0, t, label: String(k + 1), labelPos: 'above', s: 22, o: t <= lineT + 0.02 ? 1 : 0} : {row: 0, t}),
  ];
  // the blurred part: from the main block's end to the chart's right edge
  const fx = {x: Math.round(cg.tx(2.1)), y: CHS.y - 4, w: Math.round(cg.right - cg.tx(2.1) + 40), h: CHS.rows * CHS.rowH + 8};
  const u0 = (cg.tx(lineT) - fx.x) / fx.w;
  const blurOn = S.on('stopped') && lineT < 4.49;
  const hid = blueT.map((t, k) => ({t, k})).filter(d => d.k > 4 && d.t > lineT + 0.02);
  const term = S.on('nine') ? full.map((l, i) => ({...l, at: 'nine', d: i * 3})) : run.map(l => ({...l, at: 0}));
  const hg = {x: MX + 32 + 4 * MS * 0.6, y: MY + 22 + MS * 0.75};
  return (<>
    <H at={0}>It stopped early</H>
    <MainCard q={1} handle={S.lin('handle', 20)} awaitLine={S.lin('await', 26)} />
    <TimeChart {...CHS} ticks={0.5} rowsInfo={ROWS} dots={dots} labelS={28}
      marks={S.on('stopped') ? [{t: 2.1, at: 'stopped', label: 'the main block ends', color: C.gold, side: lineT > 3.4 ? 'left' : 'right', t2: 4.5, moveAt: 'await', moveD: 16, moveDur: 70, s: 24}] : []} />
    {blurOn ? <Fx {...fx} effects={[linearProgressiveBlur({start: [clamp01(u0), 0.5], end: [1, 0.5], startBlur: 0, endBlur: 26})]}>
      <svg width={fx.w} height={fx.h} viewBox={`${fx.x} ${fx.y} ${fx.w} ${fx.h}`}>
        {hid.map(({t, k}) => <g key={k}><circle cx={cg.tx(t)} cy={cg.rowY(0)} r={12} fill={C.blue} /><text x={cg.tx(t)} y={cg.rowY(0) - 21} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={C.blue}>{k + 1}</text></g>)}
        <line x1={cg.tx(lineT) + 20} x2={cg.right} y1={cg.rowY(0)} y2={cg.rowY(0)} stroke={C.blue} strokeWidth={3} strokeDasharray="6 10" opacity={0.6} />
      </svg>
    </Fx> : null}
    <TimeTerm x={1250} y={MY} w={610} s={22} at={0} cmdAt={-100} rows={14} lines={term} />
    {S.on('stopped') && !S.on('nine') ? <Lab x={1262} y={800} s={24} c={C.gold} o={S.ease('stopped', 14, 10) * (1 - S.lin('nine', 8, -8))}>nothing after number 5</Lab> : null}
    <Svg>
      {S.on('handle') ? (() => {
        // from the top of the word `handle`, up out of the card, round its left side and down to the task's row
        const p = S.ease('handle', 30, 14), x0 = hg.x + 3 * MS * 0.6, y0 = MY + 22 + 4, yr = cg.rowY(0);
        const d = `M${x0},${y0} V${MY - 14} Q${x0},${MY - 26} ${x0 - 12},${MY - 26} H${66} Q${54},${MY - 26} ${54},${MY - 14} V${yr - 12} Q${54},${yr} ${66},${yr} H${196}`;
        return <path d={d} pathLength={1} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray={`${p} 1`} strokeLinecap="round" opacity={0.85} />;
      })() : null}
    </Svg>
    {S.on('result') ? <Lab x={MX + 32 + 23 * MS * 0.6} y={MY + 22 + 12 * 36 + 2} s={24} c={C.teal} o={S.ease('result', 14)}>a Result: the task may have panicked</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0104 Without a task
const JS = 22, JX = 100, JY = 236;
export const S0104: React.FC = () => {
  const S = useS();
  const g = rustGeom(JX, JY, JS);
  const run = parse(JOIN_R);
  const CH = {x: 100, y: 820, w: 1720, t1: 4.5, rows: 2, rowH: 66, labelW: 130};
  const now = S.on('await', 20) ? Math.min(4.5, (S.f - S.at('await', 20)) / 46) : -1;
  const sx = 1450, sy = 470, ss = 1.5;
  const eyes = SWIVEL_EYES(sx, sy, ss);
  const tie = smooth(S.lin('one', 26));
  const tight = smooth(S.lin('await', 18, 4));
  const hold = smooth(S.lin('await', 20, -6));
  const show = S.ease('plain', 20);
  // the two lines leave the ends of the two `let` lines
  const s1: Pt = [g.colX(18) + 8, g.lineY(0)], s2: Pt = [g.colX(18) + 8, g.lineY(7)];
  const loose1: Pt = [1180, 360], loose2: Pt = [1180, 620];
  const e1: Pt = [lerp(loose1[0], eyes[0][0], tie), lerp(loose1[1], eyes[0][1], tie)], e2: Pt = [lerp(loose2[0], eyes[1][0], tie), lerp(loose2[1], eyes[1][1], tie)];
  const sag = (a: Pt, b: Pt, k: number) => `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2 + k} ${b[0]},${b[1]}`;
  // a line leaves the end of its `let` line, runs straight out of the card, then sags to its eye
  const CR = 900;
  const lineFrom = (a: Pt, b: Pt, k: number) => `M${a[0]},${a[1]} H${CR} Q${(CR + b[0]) / 2},${(a[1] + b[1]) / 2 + k} ${b[0]},${b[1]}`;
  const outEnd: Pt = [lerp(eyes[2][0] + 20, 1790, tie), sy];
  const dots: Dot[] = run.map((l, i) => ({row: l.t.includes('first') ? 0 : 1, t: +l.time}));
  return (<>
    <H at="need">Without a task</H>
    <RustCard x={JX} y={JY} s={JS} code={JOIN} at="plain" d={-6} hl={[{line: 14, at: 'give', from: 0, to: 22, color: C.blue}, {line: 0, at: 'plain', d: 20, from: 4, to: 8, color: C.blue}, {line: 7, at: 'plain', d: 20, from: 4, to: 8, color: C.orange}]} />
    <Svg>
      <g opacity={show}>
        <path d={lineFrom(s1, e1, lerp(lerp(70, 40, tie), 0, tight))} fill="none" stroke={C.blue} strokeWidth={4} />
        <path d={lineFrom(s2, e2, lerp(lerp(70, 40, tie), 0, tight))} fill="none" stroke={C.orange} strokeWidth={4} />
        {tie < 1 ? <><circle cx={e1[0]} cy={e1[1]} r={5} fill={C.blue} /><circle cx={e2[0]} cy={e2[1]} r={5} fill={C.orange} /></> : null}
      </g>
      {S.on('one') ? <g opacity={S.ease('one', 12)}>
        <Swivel x={sx} y={sy} s={ss} />
        <path d={sag([eyes[2][0] + 14, sy], outEnd, lerp(30, 0, tight))} fill="none" stroke={C.text} strokeWidth={5} />
        <text x={(eyes[2][0] + outEnd[0]) / 2 + 10} y={sy - 22} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={C.blue} opacity={S.ease('one', 14, 16)}>{'trpl::join( , )'}</text>
      </g> : null}
      {S.on('await', -6) ? <Hand x={lerp(1960, 1800, hold)} y={sy + 4} rot={180} s={1} pinch={hold} /> : null}
      {S.on('plain', 20) ? <>
        <text x={lerp(CR, e1[0], 0.4)} y={lerp(s1[1], e1[1], 0.4) - 18} fontFamily={mono} fontSize={28} fontWeight={700} fill={C.blue} opacity={show}>fut1</text>
        <text x={lerp(CR, e2[0], 0.4)} y={lerp(s2[1], e2[1], 0.4) + 44} fontFamily={mono} fontSize={28} fontWeight={700} fill={C.orange} opacity={show}>fut2</text>
      </> : null}
    </Svg>
    <TimeChart {...CH} ticks={0.5} rowsInfo={[{name: 'fut1', color: C.blue, mono: true}, {name: 'fut2', color: C.orange, mono: true}]} at="await" d={-10} now={now} dots={dots} playhead labelS={26} />
    {S.on('thread') ? <Lab x={1060} y={700} s={30} c={C.text} wt={600} o={S.ease('thread', 16)}>no thread asked for, no second task</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0105 The same order every time
const ORDERS = '1 2 1 1 3 3 4 4 4 5 3 6 5 3 4 2 4 4 4 2 4 4 3 4 7 8 4 4 1 7 9 4 1 1 4 8 4 2 4 5'.split(' ').map(Number); // check/MEASURED.md
const SHADES = ['#e08a5b', '#f6c17a', '#a8492f', '#ffd9a8', '#c96f8a', '#8f6a4c', '#f0956b', '#d4b25e', '#b5654a'];
export const S0105: React.FC = () => {
  const S = useS();
  const X0 = 330, STEP = 34, MW = 26, MH = 74, Y1 = 290, Y2 = 470, BASE = 960, BH = 17;
  const fill1 = S.lin('same', 90), fill2 = S.lin('decides', 90);
  const merge = smooth(S.lin('one', 24));
  const heap = smooth(S.lin('nine', 26, 2));
  const seen: number[] = Array(10).fill(0);
  const marks2 = ORDERS.map((o, i) => { const h = seen[o]++; return {o, i, h}; });
  const counts = Array.from({length: 9}, (_, k) => ORDERS.filter(o => o === k + 1).length);
  const hx = (k: number) => 300 + k * 160;
  return (<>
    <H at="diff">The same order every time</H>
    <Svg>
      <text x={X0 - 30} y={Y1 + MH / 2 + 10} textAnchor="end" fontFamily={mono} fontSize={32} fontWeight={700} fill={C.blue}>join</text>
      <text x={X0 - 30} y={Y2 + MH / 2 + 10} textAnchor="end" fontFamily={mono} fontSize={32} fontWeight={700} fill={C.orange} opacity={S.ease('decides', 12)}>spawn_task</text>
      {/* the join rail: forty marks in one shade, closing into one bar */}
      {ORDERS.map((_, i) => {
        const on = clamp01(fill1 * 40 - i);
        if (on <= 0) return null;
        const x = X0 + i * STEP;
        return <rect key={'a' + i} x={x - merge * 5} y={Y1 + (1 - on) * -30} width={MW + merge * 10.5} height={MH} rx={4 * (1 - merge)} fill={C.blue} opacity={on} />;
      })}
      {/* the spawn rail: nine shades, then sorted into heaps */}
      {marks2.map(({o, i, h}) => {
        const on = clamp01(fill2 * 40 - i);
        if (on <= 0) return null;
        const x0 = X0 + i * STEP, y0 = Y2 + (1 - on) * -30;
        const d = smooth(clamp01(heap * 1.6 - (i / 40) * 0.6));
        const x1 = hx(o - 1) - MH / 2, y1 = BASE - (h + 1) * BH;
        const x = lerp(x0, x1, d), y = lerp(y0, y1, d), w = lerp(MW, MH, d), hh = lerp(MH, BH - 3, d);
        return <rect key={'b' + i} x={x} y={y} width={w} height={hh} rx={4} fill={SHADES[o - 1]} opacity={on} stroke={dk(SHADES[o - 1], 0.4)} strokeWidth={1.5} />;
      })}
      {heap > 0.9 ? counts.map((n, k) => <text key={k} x={hx(k)} y={BASE + 34} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill={C.dim} opacity={S.ease('nine', 12, 26)}>{n}</text>) : null}
    </Svg>
    {S.on('asks') ? <Lab x={X0} y={Y1 + MH + 20} s={28} c={C.text} wt={600} o={S.ease('asks', 14) * (1 - S.lin('decides', 10))}>join asks the first, then the second, every time</Lab> : null}
    {S.on('forty') ? <Lab x={X0} y={Y2 + MH + 24} s={26} c={C.dim} o={S.ease('forty', 14) * (1 - S.lin('nine', 10))}>40 runs each · measured on one laptop</Lab> : null}
    {S.on('one') ? <Lab x={X0 + 40 * STEP + 24} y={Y1 + 16} s={34} c={C.blue} o={S.ease('one', 14)}>1 order</Lab> : null}
    {S.on('nine') ? <Lab x={X0 + 40 * STEP + 24} y={Y2 + 16} s={34} c={C.orange} o={S.ease('nine', 14)}>9 orders</Lab> : null}
    {S.on('nine', 26) ? <Lab x={hx(8) + 70} y={BASE - 60} s={22} c={C.dim} o={S.ease('nine', 12, 26)}>runs per order</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0106 One after the other (pause)
export const S0106: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.1), after = useAfterGap();
  const CH = {x: 100, y: 600, w: 1720, t1: 6.5, rows: 2, rowH: 80, labelW: 130};
  const cg = chartGeom(CH);
  const g = rustGeom(100, 236, 28);
  const lost = S.lin('now', 20, 10);
  const nowB = S.on('nine') ? (S.f - S.at('nine', 4)) / 28 : -1; // chart seconds after "all nine"
  const blue = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => k * 0.5), orange = [4.5, 5, 5.5, 6];
  const dots: Dot[] = [
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => ({row: 0, t: k * 0.5, o: 1 - lost})),
    ...[0, 1, 2, 3].map(k => ({row: 1, t: k * 0.5, o: 1 - lost})),
    ...(nowB >= 0 ? [...blue.filter(t => t <= nowB).map(t => ({row: 0, t})), ...orange.filter(t => t <= nowB).map(t => ({row: 1, t}))] : []),
    ...(S.on('instead') ? [...blue.map(t => ({row: 0, t, shape: 'ring' as const, o: 0.5 * S.ease('instead', 14)})), ...[0, 0.5, 1, 1.5].map(t => ({row: 1, t, shape: 'ring' as const, o: 0.5 * S.ease('instead', 14)}))] : []),
  ];
  const step = nowB >= 4.5 ? 1 : 0;
  const cur = S.on('nine') ? smooth(clamp01((nowB - 4.5) * 3)) : 0;
  const curY = lerp(g.lineY(3), g.lineY(4), cur);
  const spans = nowB >= 0 ? [{row: 0, from: 0, to: 4.5, kind: 'wait' as const, color: C.blue, o: 0.6}, ...(nowB > 4.5 ? [{row: 1, from: 4.5, to: 6.5, kind: 'wait' as const, color: C.orange, o: 0.6}] : [])] : [];
  return (<>
    <div style={{opacity: dim}}><H at="now">One after the other</H></div>
    <RustCard x={100} y={236} s={28} code={EACH} at="now" d={6} lineAt={[undefined, undefined, undefined, 'write', 'write']}
      hl={S.on('nine') ? [{line: 3 + step, at: 'nine', color: step ? C.orange : C.blue}] : []} />
    <Illus x={680} y={200} t="for example" o={S.ease('now', 12, 6)} />
    <Svg>{S.on('nine') ? <Run x={92} y={curY} c={step ? C.orange : C.blue} /> : null}</Svg>
    <div style={{opacity: dim}}>
      <TimeChart {...CH} ticks={0.5} rowsInfo={[{name: 'fut1', color: C.blue, mono: true}, {name: 'fut2', color: C.orange, mono: true}]} at="now" dots={dots} spans={spans} now={nowB >= 0 ? nowB : Infinity} labelS={26}
        marks={S.on('instead') ? [{t: 4.5, at: 'instead', label: 'joined: 4.5 s', color: C.dim, dash: true, side: 'left', s: 24}, {t: 6.5, at: 'instead', d: 8, label: '6.5 s', color: C.gold, side: 'left', s: 26}] : []} />
    </div>
    {S.on('start') ? <Lab x={cg.tx(4.5) + 14} y={cg.axisY + 56} s={26} c={C.orange} wt={600} o={S.ease('start', 14)}>fut2 starts only here</Lab> : null}
    {S.on('two') ? <Lab x={900} y={300} s={34} c={C.text} wt={700} o={S.ease('two', 16)}>two awaits in a row: one, then the other</Lab> : null}
    <Question at="q" x={100} y={830} w={1100}>What order do the lines come in?</Question>
    <Ring x={1560} y={360} r={80} />
    {void after}
  </>);
};
