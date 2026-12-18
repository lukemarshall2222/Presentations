// "Starting a thread" and "Waiting for it".
import React from 'react';
import {C, FONT, H, In, Svg, Ring, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, TerminalCard, termGeom, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {R} from '../palette';
import {RunMark, TermTabs, TH, loopSteps, Step} from '../marks';
import {Tx, mono, mix, lerp, seg, smooth, cl01, dk, lt, useUid} from '../world';
import {colOf} from './a';
import {SPAWN, SPAWN_MAIN, SPAWN_B, SPAWN_CUT, JOIN_MAIN, JOIN_OUT} from '../code';
import {gridlines} from '@remotion/effects/gridlines';
import {xyTranslate} from '@remotion/effects/translate';

/** A few lines of a code card drawn again as one piece that lifts off it (inside RustCard's children). */
export const Lift: React.FC<{code: string; s: number; title?: string; from: number; to: number; w: number; k: number; edge: number; color?: string; dx?: number; dy?: number}> = ({code, s, title, from, to, w, k, edge, color = TH.one, dx = 18, dy = -6}) => {
  const g = rustGeom(0, 0, s, title), L = code.split('\n').slice(from, to + 1);
  return (
    <div style={{position: 'absolute', left: 34, top: g.lineTop(from), width: w - 64, height: (to - from + 1) * g.lh + 6 * k, background: mix(R.code, '#2c313d', k), borderRadius: 8, borderLeft: `6px solid ${rgba(color, edge)}`, boxSizing: 'border-box', transform: `translate(${dx * k}px,${dy * k}px) scale(1)`, boxShadow: k > 0.01 ? `0 ${22 * k}px ${40 * k}px rgba(0,0,0,.55)` : undefined, opacity: edge > 0 || k > 0 ? 1 : 0}}>
      {L.map((l, i) => <div key={i} style={{position: 'absolute', left: -8, top: i * g.lh, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident}}>{paintRust(l)}</div>)}
    </div>
  );
};
/** Numbered slots; the first `n` are filled (fractional n fades the newest in). */
export const Slots: React.FC<{x: number; y: number; n: number; of: number; color: string; s?: number; gap?: number; ink?: string}> = ({x, y, n, of, color, s = 62, gap = 12}) => (
  <g>{Array.from({length: of}, (_, i) => { const p = cl01(n - i); return <g key={i} transform={`translate(${x + i * (s + gap) + s / 2},${y + s / 2})`}>
    <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={12} fill={rgba(color, 0.05)} stroke={p > 0 ? color : C.slate} strokeOpacity={p > 0 ? 1 : 0.6} strokeWidth={3} strokeDasharray={p > 0 ? undefined : '8 7'} />
    {p > 0 ? <g transform={`scale(${0.6 + 0.4 * p})`} opacity={p}><rect x={-s / 2 + 5} y={-s / 2 + 5} width={s - 10} height={s - 10} rx={8} fill={color} /><text y={s * 0.2} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={s * 0.56} fill="#16181d">{i + 1}</text></g> : null}</g>; })}</g>
);

// ------------------------------------------------------------------ S0201 thread::spawn
export const S0201: React.FC = () => {
  const S = useS(), f = S.f, s = 26, x = 80, y = 216, g = rustGeom(0, 0, s, 'src/main.rs'), W = 1090;
  const t0 = S.at('clos', 46), run = S.at('nine', 4), per = 30;
  const k = seg(f, S.at('clos'), S.at('clos', 16)) * (1 - seg(f, S.at('clos', 30), t0));
  const edge = S.ease('clos', 12);
  const main: Step[] = [{at: 'main', d: 14, line: 3}, {at: 'spawn', d: -2, line: 4}, {at: t0, line: 11, move: 12}, ...loopSteps(run + 10, 2000, [12, 13], per)];
  const spun: Step[] = [{at: t0, line: 5}, ...loopSteps(run, 2000, [6, 7], per)];
  const nS = cl01((f - run) / 8) + Math.max(0, Math.floor((f - run) / (2 * per))) , nM = f < run + 10 ? 0 : cl01((f - run - 10) / 8) + Math.max(0, Math.floor((f - run - 10) / (2 * per)));
  return (<>
    <H at="main">Starting a thread</H>
    <RustCard x={x} y={y} s={s} w={W} title="src/main.rs" code={SPAWN} at="main" d={4}
      hl={[{line: 4, at: 'spawn', out: 'clos', from: 4, to: 17, color: C.gold}, {line: 7, at: 'rest', from: 12, to: 52, color: TH.one}, {line: 13, at: 'rest', from: 8, to: 48, color: TH.main}]}>
      {S.on('clos') && k > 0.004 ? <Lift code={SPAWN} s={s} title="src/main.rs" from={5} to={8} w={W} k={k} edge={edge} /> : null}
      {f >= t0 - 2 ? <div style={{position: 'absolute', left: 34, top: g.lineTop(5), width: 6, height: 4 * g.lh, background: TH.one, borderRadius: 3}} /> : null}
      <RunMark geom={g} steps={main} ring={interpolate(f, [S.at('main', 14), S.at('main', 28), S.at('main', 90), S.at('main', 104)], [0, 1, 1, 0], CL)} />
      <RunMark geom={g} color={TH.one} steps={spun} ring={interpolate(f, [t0 + 6, t0 + 14, t0 + 70, t0 + 84], [0, 1, 1, 0], CL)} />
    </RustCard>
    <div style={{opacity: S.ease('main', 14, 20)}}><Lab x={1260} y={300} s={34} c={TH.main}>the main thread</Lab></div>
    {f >= t0 ? <div style={{opacity: cl01((f - t0) / 10)}}><Lab x={1260} y={590} s={34} c={TH.one}>a new thread</Lab></div> : null}
    <Svg>
      {S.on('four') ? <g opacity={S.ease('four', 12)}><Slots x={1260} y={360} n={nM} of={4} color={TH.main} s={56} gap={10} /></g> : null}
      {S.on('nine') ? <g opacity={S.ease('nine', 12)}><Slots x={1260} y={650} n={nS} of={9} color={TH.one} s={56} gap={10} /></g> : null}
      {S.on('rest') ? <g opacity={S.ease('rest', 12)}>{[[440, TH.main], [730, TH.one]].map(([yy, c], i) => { const ph = ((f - run - (i ? 0 : 10)) % (2 * per)) / per, q = ph > 1 ? ph - 1 : 0; return <g key={i}><rect x={1260} y={+yy} width={300} height={14} rx={7} fill={rgba(c as string, 0.15)} /><rect x={1260} y={+yy} width={300 * q} height={14} rx={7} fill={c as string} opacity={0.75} /><Tx x={1580} y={+yy + 15} s={26} c={C.dim} a="start">rests 1 ms</Tx></g>; })}</g> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0202 Nobody promised you turns
export const S0202: React.FC = () => {
  const S = useS(), f = S.f;
  const GX = 90, COL = 330, AX = 548, L = SPAWN_B.split('\n');
  const off = {m: [8, 30, 46, 132], s: [40, 62, 84, 72, 96]};
  const dr = (i: number) => seg(f, S.at('dont', 6 + i * 10), S.at('dont', 70 + i * 22));
  const grid = S.ease('out', 20, 6), FX = 60, FY = 290, FW = 1800, FH = 520;
  const items = L.map((t, k) => { const n = +/\d/.exec(t)![0] - 1, m = /main/.test(t); return {t, k, n, m, x: GX + n * COL + (m ? off.m[n] : off.s[n]) * dr(n)}; });
  const swap = seg(f, S.at('dont', 140), S.at('dont', 160));
  return (<>
    <H at="out">Nobody promised you turns</H>
    <div style={{opacity: 0.999}}><Fx x={FX} y={FY} w={FW} h={FH} effects={[gridlines({gridSize: COL, lineWidth: 3, lineColor: rgba('#6aa9ff', 0.34 * grid), offsetX: 210, offsetY: -2, backgroundColor: 'transparent'})]}><div style={{width: FW, height: FH}} /></Fx></div>
    <Svg>
      <line x1={60} x2={60 + 1780 * grid} y1={AX} y2={AX} stroke={C.slate} strokeWidth={5} /><path d={`M${1846},${AX} l-18,-11 v22 Z`} fill={C.slate} opacity={grid} />
      <Tx x={1850} y={AX - 22} s={26} c={C.dim} a="end" o={grid}>time</Tx>
      {[0, 1, 2, 3, 4].map(i => <Tx key={i} x={GX + i * COL + 8} y={834} s={22} c={C.blue} a="start" o={grid}>{i} ms</Tx>)}
      {items.map(({t, k, m, x}) => { const p = S.ease('out', 12, 8 + k * 4), c = m ? TH.main : TH.one, hot = (k === 6 || k === 7) ? swap : 0, y0 = m ? 430 : 666; return p > 0 ? <g key={t} opacity={p}>
        <line x1={x} x2={x} y1={m ? y0 : AX} y2={m ? AX : y0} stroke={c} strokeWidth={4} /><circle cx={x} cy={AX} r={9 + 4 * hot} fill={c} stroke={hot ? C.gold : '#101216'} strokeWidth={hot ? 4 : 2} /></g> : null; })}
    </Svg>
    {items.map(({t, k, m, x}) => { const p = S.sp('out', 8 + k * 4), c = m ? TH.main : TH.one, hot = (k === 6 || k === 7) ? swap : 0, fst = k === 0 && S.on('first') ? S.ease('first', 10) * (1 - S.ease('none', 14)) : 0; const [a, b] = [t.slice(0, 11), t.slice(12)]; return S.f > S.at('out', 8 + k * 4) ? (
      <div key={t} style={{position: 'absolute', left: x, top: m ? 326 : 664, width: 314, height: 104, boxSizing: 'border-box', background: R.term, border: `2px solid ${rgba(C.slate, 0.4)}`, borderLeft: `9px solid ${c}`, borderRadius: '4px 12px 12px 4px', padding: '14px 0 0 10px', fontFamily: mono, fontSize: 20, lineHeight: '36px', color: R.termText, whiteSpace: 'pre', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * (m ? -30 : 30)}px)`, boxShadow: hot || fst ? `0 0 0 ${4 * Math.max(hot, fst)}px ${C.gold}` : '0 12px 26px rgba(0,0,0,.45)'}}>{a}<br />{b}</div>) : null; })}
    <Illus x={1500} y={232} t="one run; yours will differ" o={S.ease('out', 12, 30)} />
    <Illus x={1310} y={232} t="illustration" o={S.ease('out', 12, 30)} />
    {S.on('os') ? <Lab x={136} y={226} s={32} c={C.gold} o={S.ease('os', 14)}>the operating system decides who runs next</Lab> : null}
    {S.on('none') ? <>
      <Lab x={60} y={908} s={30} c={C.text} o={S.ease('none', 12)}>also allowed:</Lab>
      <Svg>{Array.from({length: 8}, (_, i) => { const p = S.ease('none', 10, 8 + i * 5); return p > 0 ? <g key={i} opacity={p}><rect x={290 + i * 168 + (1 - p) * 40} y={894} width={152} height={60} rx={8} fill={rgba(i < 4 ? TH.main : TH.one, 0.14)} stroke={i < 4 ? TH.main : TH.one} strokeWidth={3} /><Tx x={366 + i * 168 + (1 - p) * 40} y={934} s={26} c={i < 4 ? TH.main : TH.one}>{`${i < 4 ? 'main' : 'new'} ${i % 4 + 1}`}</Tx></g> : null; })}</Svg>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 It stopped at five
export const S0203: React.FC = () => {
  const S = useS(), f = S.f, s = 25, x = 60, y = 236, g = rustGeom(0, 0, s), W = 1046;
  const end = S.at('ends', 30), per = 15;
  const n = Math.min(5, (f - 6) / (2 * per) + (f > 6 ? 0.2 : 0)), shut = S.ease('shut', 16);
  const main: Step[] = [{at: 0, line: 9}, ...loopSteps(16, 130, [10, 9], per), {at: S.at('five', 10), line: 10}, {at: end, line: 12, move: 9}];
  const one: Step[] = [{at: 0, line: 3}, ...loopSteps(6, 156, [3, 4], per), {at: end - 24, line: 3}];
  const half = seg(f, end - 20, end);
  const SX = 1170;
  const dead = f >= end ? 1 : 0;
  const back = S.ease('nothing', 14);
  return (<>
    <H at="else">It stopped at five</H>
    <RustCard x={x} y={y} s={s} w={W} code={SPAWN_MAIN} dimLines={[{lines: [2, 3, 4, 5], at: 'shut'}]} hl={[{line: 12, at: end, from: 0, to: 1, color: C.gold}]}>
      {half > 0 && shut < 1 ? <div style={{position: 'absolute', left: g.colX(12) - 4, top: g.lineTop(3), width: 25.5 * g.cw * half, height: g.lh, background: rgba(TH.one, 0.22 * (1 - shut)), borderRight: `4px solid ${rgba(TH.one, 1 - shut)}`}} /> : null}
      <RunMark geom={g} steps={main} />
      <RunMark geom={g} color={mix(TH.one, '#6a6460', shut)} steps={one} o={1 - back} />
      {back > 0 ? <RunMark geom={g} color={TH.one} steps={[{at: 'nothing', line: 2}]} o={0.55 + 0.45 * Math.cos((f - S.at('nothing')) / 8)} /> : null}
    </RustCard>
    <Lab x={SX} y={250} s={30} c={TH.one}>the new thread, told to count to nine</Lab>
    <Svg>
      <Slots x={SX} y={304} n={n} of={9} color={mix(TH.one, '#8b6a58', shut)} s={62} gap={12} />
      {S.on('four') ? <g opacity={S.ease('four', 12)}><Slots x={SX} y={452} n={Math.min(4, (f - S.at('four', -6)) / 5)} of={9} color={mix(TH.one, '#8b6a58', shut)} s={62} gap={12} /></g> : null}
      {S.on('five') ? <g opacity={S.ease('five', 12) * (1 - 0.0)}><path d={`M${SX + 5 * 74 - 6},${300} v70`} stroke={C.red} strokeWidth={6} strokeLinecap="round" /></g> : null}
      {S.on('four', 20) ? <path d={`M${SX + 4 * 74 - 6},${448} v70`} stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={S.ease('four', 8, 20)} /> : null}
    </Svg>
    {S.on('four') ? <Lab x={SX} y={404} s={28} c={C.dim} o={S.ease('four', 12)}>another run</Lab> : null}
    {f >= end ? <Lab x={x + 70} y={y + 22 + 13 * g.lh + 34} s={30} c={C.gold} o={cl01((f - end) / 12)}>main ends, so the program ends</Lab> : null}
    {S.on('shut') ? <Lab x={SX} y={542} s={26} c={C.dim} o={S.ease('shut', 12)}>1,000 runs on one laptop:<br />it reached 5 in 782, and 4 in 218</Lab> : null}
    {S.on('mid') ? <>
      <TerminalCard x={SX} y={640} w={680} s={25} at="mid" cmd="" title="one run; yours will differ" lines={SPAWN_CUT.split('\n').slice(5).map((t, i) => ({t, at: 'mid', d: 4 + i * 4}))}>
        <TermTabs geom={termGeom(0, 0, 25)} tabs={SPAWN_CUT.split('\n').slice(5).map((t, i) => ({row: i, color: colOf(t), at: 'mid', d: 4 + i * 4}))} />
        <div style={{position: 'absolute', left: termGeom(0, 0, 25).colX(10) + 4, top: termGeom(0, 0, 25).lineTop(3) + 2, width: 4, height: 34, background: C.red, opacity: S.ease('mid', 8, 18)}} />
        <div style={{position: 'absolute', left: termGeom(0, 0, 25).colX(10) + 24, top: termGeom(0, 0, 25).lineTop(3) + 2, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.red, opacity: S.ease('mid', 8, 18)}}>cut off here</div>
      </TerminalCard>
    </> : null}
    {back > 0 ? <Lab x={x + 70} y={y + 22 + 13 * g.lh + 90} s={30} c={TH.one} o={back}>and nothing promises that the new thread starts at all</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0301 A handle to wait on
/** Half of a split tally stick, 700 long. top: the upper half. The split line and the notches are the same for both halves of one stick (seed). */
const TallyHalf: React.FC<{x: number; y: number; top: boolean; seed: string; col: string; rot?: number; o?: number; face?: string; open?: number}> = ({x, y, top, seed, col, rot = 0, o = 1, face = '#d9b483', open = 1}) => {
  const W = 680, N = 22, cut = Array.from({length: N + 1}, (_, i) => [i / N * W, (rnd(seed + 'z' + i) - 0.5) * 22 * (i === 0 || i === N ? 0.2 : 1)]);
  const H0 = 56, nt = [0.16, 0.22, 0.28, 0.46, 0.63, 0.69, 0.86].map((v, i) => (v + (rnd(seed + 'n' + i) - 0.5) * 0.06) * W);
  const id = useUid(), sg = top ? -1 : 1;
  const edge = cut.map(p => p.join(',')).join(' L');
  const body = top ? `M0,0 L${edge} L${W - 6},-${H0 - 8} Q${W - 8},-${H0} ${W - 26},-${H0} L22,-${H0 - 2} Q2,-${H0 - 4} 0,-${H0 - 16} Z` : `M0,0 L${edge} L${W - 4},${H0 - 10} Q${W - 8},${H0} ${W - 26},${H0} L22,${H0 - 2} Q2,${H0 - 6} 0,${H0 - 18} Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot},340,0)`} opacity={o}>
      <defs><clipPath id={id}><path d={body} /></clipPath></defs>
      <path d={body} fill="#000" opacity={top ? 0.4 * open : 0.4} transform="translate(6,14)" />
      <path d={body} fill={face} stroke={dk(face, 0.45)} strokeWidth={lerp(1.4, 3, open)} />
      <g clipPath={`url(#${id})`}>
        <rect x={0} y={top ? -H0 : H0 - 18} width={W} height={18} fill="#6b4c38" /><rect x={0} y={top ? -H0 + 18 : 0} width={W} height={10} fill="#fff" opacity={0.14} />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${W * rnd(seed + 'g' + i)},${sg * (6 + 30 * rnd(seed + 'h' + i))} h${50 + 90 * rnd(seed + 'k' + i)}`} stroke={dk(face, 0.25)} strokeOpacity={0.5} strokeWidth={2} />)}
        {nt.map((n, i) => <path key={i} d={`M${n - 9},${sg * -14} L${n - 5},${sg * (30 + (i % 3) * 6)} L${n + 5},${sg * (30 + (i % 3) * 6)} L${n + 9},${sg * -14} Z`} fill="#4a3222" />)}
        <rect x={W - 96} y={-H0} width={34} height={2 * H0} fill={col} />
      </g>
    </g>
  );
};
export const S0301: React.FC = () => {
  const S = useS(), f = S.f, s = 24, x = 60, y = 232, g = rustGeom(0, 0, s), W = 1010;
  const TX0 = 1110, TY = 420, drop = S.sp('gives', 4), op = S.ease('handle', 26);
  const wrong = seg(f, S.at('that', 4), S.at('that', 30)) * (1 - seg(f, S.at('that', 74), S.at('that', 96)));
  const home = seg(f, S.at('fin', 22), S.at('fin', 52)), gap = 92 * op * (1 - home);
  const fin = S.at('fin');
  const main: Step[] = [{at: 'so', d: 8, line: 0}, {at: 'gives', line: 1}, {at: 'handle', d: 24, line: 8}, ...loopSteps(S.at('handle', 44), S.at('stops', -30), [9, 10], 22), {at: 'stops', d: -8, line: 13}, {at: 'stops', d: 4, line: 13, blocked: true}, {at: fin + 54, line: 13}, {at: fin + 62, line: 14, move: 10}];
  const one: Step[] = [{at: 'gives', d: 30, line: 2}, ...loopSteps(S.at('handle'), fin - 8, [3, 4], 18), {at: fin - 4, line: 6}];
  return (<>
    <H at="so">A handle to wait on</H>
    <RustCard x={x} y={y} s={s} w={W} code={JOIN_MAIN} hl={[{line: 1, at: 'handle', from: 4, to: 14, color: C.gold}, {line: 13, at: 'stops', from: 4, to: 27, color: C.gold}]}>
      <RunMark geom={g} steps={main} ring={interpolate(f, [S.at('stops', 4), S.at('stops', 14), fin + 40, fin + 54], [0, 1, 1, 0], CL)} />
      <RunMark geom={g} color={TH.one} steps={one} out={fin} outD={14} />
    </RustCard>
    <Svg>
      {S.on('gives', 4) ? <g opacity={Math.min(1, drop * 2)} transform={`translate(0,${(1 - drop) * -120})`}>
        {wrong > 0 ? <g opacity={cl01(wrong * 3)}><TallyHalf x={TX0} y={lerp(760, TY + gap * 0.55, wrong)} top={false} seed="other" col={C.slate} face="#b7aa98" /></g> : null}
        <TallyHalf x={TX0} y={TY + gap + 190 * wrong + (home >= 1 ? 0 : 0)} top={false} seed="tally" open={op * (1 - home)} col={TH.one} o={1 - 0.6 * wrong} />
        <TallyHalf x={TX0} y={TY - gap * 0.35} top seed="tally" open={op * (1 - home)} col={TH.main} />
      </g> : null}
      {wrong > 0.95 ? <g stroke={C.red} strokeWidth={10} strokeLinecap="round"><path d={`M${TX0 + 700},${TY + 2} l34,34 m0,-34 l-34,34`} /></g> : null}
      {home >= 1 ? <path d={`M${TX0 + 312},${TY + 92} l20,22 l42,-46`} stroke={C.green} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl01((f - fin - 52) / 8)} /> : null}
    </Svg>
    {S.on('handle') ? <Lab x={TX0} y={TY - 152} s={34} c={TH.main} mono o={S.ease('handle', 12, 12)}>handle</Lab> : null}
    {S.on('handle') && home < 1 ? <Lab x={TX0} y={TY + 162 + 190 * wrong} s={32} c={TH.one} o={S.ease('handle', 12, 18) * (1 - home)}>stays with the new thread</Lab> : null}
    {S.on('that') && home <= 0 ? <Lab x={TX0 + 190} y={TY - 150} s={30} c={C.dim} o={S.ease('that', 12)}>fits one thread, and no other</Lab> : null}
    {S.on('stops') ? <Svg>
      <g opacity={S.ease('stops', 12)}><rect x={TX0} y={650} width={680} height={86} rx={16} fill={C.panel} stroke={C.line} strokeWidth={2} /><polygon points={`${TX0 + 34},${672} ${TX0 + 70},${693} ${TX0 + 34},${714}`} fill={TH.main} /><Tx x={TX0 + 104} y={705} s={34} a="start">running</Tx></g>
      {S.on('blocked') || true ? <g opacity={S.ease('stops', 12, 6)}><rect x={TX0} y={756} width={680} height={128} rx={16} fill={rgba(C.gold, S.on('blocked') ? 0.12 * S.ease('blocked', 10) : 0)} stroke={mix(C.line, C.gold, S.ease('blocked', 10))} strokeWidth={3} /><rect x={TX0 + 34} y={781} width={13} height={44} fill={TH.main} /><rect x={TX0 + 57} y={781} width={13} height={44} fill={TH.main} /><Tx x={TX0 + 104} y={815} s={34} a="start">blocked</Tx>
        <Tx x={TX0 + 104} y={860} s={28} c={C.dim} w={600} a="start" o={S.ease('blocked', 12, 12)}>can’t do any work, and can’t leave</Tx></g> : null}
    </Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 All nine, every time
export const S0302: React.FC = () => {
  const S = useS(), f = S.f, s = 23, x = 60, y = 250, g = rustGeom(0, 0, s), W = 972, G = rustGeom(x, y, s);
  const ts = 26, tx = 1180, ty = 214, tg = termGeom(tx, ty, ts), out = JOIN_OUT.split('\n');
  const t0 = S.at('now', 24), per = 7; // an even pace
  const at = (i: number) => t0 + i * per;
  const mixP = S.ease('mix', 18), br = S.ease('nothing', 26), wait = S.ease('wait', 18);
  const joinY = G.lineY(13), bx = tx - 34, b0 = tg.lineTop(7) + 4, b1 = tg.lineTop(13) - 4, jx = G.colX(27) + 14;
  const main: Step[] = [{at: 0, line: 9}, {at: at(7), line: 13, blocked: true}];
  const one: Step[] = [{at: 0, line: 3}, ...loopSteps(t0, at(13), [3, 4], per)];
  return (<>
    <H at="now" color={C.green}>All nine, every time</H>
    <RustCard x={x} y={y} s={s} w={W} code={JOIN_MAIN} hl={[{line: 13, at: 'wait', from: 4, to: 27, color: C.gold}]}>
      <RunMark geom={g} steps={main} ring={wait} /><RunMark geom={g} color={TH.one} steps={one} out={at(13)} outD={6} />
    </RustCard>
    <TerminalCard x={tx} y={ty} w={640} s={ts} cmd="" at={0} d={4} title="one run; yours will differ" lines={out.map((t, i) => ({t, at: at(i)}))}>
      <TermTabs geom={termGeom(0, 0, ts)} tabs={out.map((t, i) => ({row: i, color: colOf(t), at: at(i)}))} />
    </TerminalCard>
    <Svg>
      {mixP > 0 ? <g opacity={mixP * (1 - S.ease('fourth', 14))}><rect x={tx + 8} y={tg.lineTop(0) - 2} width={624} height={8 * tg.lh + 4} rx={12} fill="none" stroke={C.blue} strokeWidth={4} /></g> : null}
      {S.on('fourth') ? <rect x={tx + 8} y={tg.lineTop(6) + 1} width={624} height={tg.lh - 2} rx={8} fill={rgba(TH.main, 0.1)} stroke={TH.main} strokeWidth={3} opacity={S.ease('fourth', 12)} /> : null}
      {br > 0 ? <path d={`M${bx + 22},${b0} H${bx} V${lerp(b0, b1, br)} ${br >= 1 ? `H${bx + 22}` : ''}`} stroke={C.gold} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" /> : null}
      {wait > 0 ? (() => { const my = (b0 + b1) / 2, p1 = cl01(wait * 1.6), p2 = cl01(wait * 1.6 - 0.6); return <g><path d={`M${bx},${my} H${lerp(bx, bx - 60, p1)} ${p2 > 0 ? `V${lerp(my, joinY, p2)} ` : ''}${p2 >= 1 ? `H${jx + 12}` : ''}`} stroke={C.gold} strokeWidth={5} fill="none" strokeLinejoin="round" />{p2 >= 1 ? <path d={`M${jx},${joinY} l20,-11 v22 Z`} fill={C.gold} /> : null}</g>; })() : null}
    </Svg>
    {mixP > 0 ? <Lab x={tx} y={ty + 650} w={640} center s={30} c={C.blue} o={mixP * (1 - S.ease('fourth', 12))}>mixed, and the mix changes</Lab> : null}
    {S.on('nothing') ? <Lab x={tx} y={ty + 650} w={640} center s={30} c={C.gold} o={S.ease('nothing', 14)}>nothing from main after its fourth line</Lab> : null}
    {wait > 0 ? <Lab x={x + 70} y={y + 590} s={32} c={C.gold} o={S.ease('wait', 12, 14)}>main waits here, until the other thread is done</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Join, one line higher (pause)
export const S0303: React.FC = () => {
  const S = useS(), f = S.f, s = 23, x = 60, y = 222, g = rustGeom(0, 0, s), W = 972;
  const L = JOIN_MAIN.split('\n'), up = S.at('move', 6);
  const side = seg(f, up, up + 14) * (1 - seg(f, up + 44, up + 60)), rise = seg(f, up + 12, up + 46), shift = seg(f, up + 14, up + 42);
  const dim = useGapDim(0.13), aft = useAfterGap();
  const ts = 24, tx = 1180, ty = 222, g0 = termGeom(0, 0, ts), out = JOIN_OUT.split('\n');
  const n0 = S.at('nine', 2), car = seg(f, n0, n0 + 56);
  const ors = out.map((t, i) => ({t, i})).filter(o => /spawned/.test(o.t)), mns = out.map((t, i) => ({t, i})).filter(o => /main/.test(o.t));
  const aw = S.at('after');
  const main: Step[] = f < n0 ? [{at: 0, line: 0}] : [{at: n0, line: 8, blocked: true}, {at: aw, line: 8}, {at: aw + 8, line: 10}, ...loopSteps(aw + 22, aw + 22 + 4 * 24, [11, 12], 12), {at: aw + 22 + 100, line: 14}];
  const tw = 600, th = 13 * g0.lh + 90, row = (r: number) => g0.lineTop(r);
  const ln = (t: string, top: number, c: string, key: React.Key, card = 0) => <React.Fragment key={key}>{card > 0 ? <div style={{position: 'absolute', left: g0.colX(0) - 26, top: top - 2, width: tw - 2 * (g0.colX(0) - 26), height: g0.lh + 4, background: '#1d2029', borderRadius: 6, opacity: card, boxShadow: `0 8px 18px rgba(0,0,0,${0.5 * card})`}} /> : null}<div style={{position: 'absolute', left: g0.colX(0), top, height: g0.lh, lineHeight: `${g0.lh}px`, fontFamily: mono, fontSize: ts, whiteSpace: 'pre', color: R.termText}}>{t}</div><div style={{position: 'absolute', left: g0.colX(0) - 18, top: top + g0.lh * 0.13, width: 8, height: g0.lh * 0.74, borderRadius: 3, background: c}} /></React.Fragment>;
  const lvl = S.ease('over', 22);
  return (<>
    <H at="where">Join, one line higher</H>
    <div style={{opacity: 1}}>
      <div style={{position: 'absolute', left: x, top: y, width: W, height: 2 * 22 + 15 * g.lh, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      <div style={{position: 'absolute', left: x, top: y}}>
        {L.map((l, i) => { if (!l) return null; const join = i === 13, moved = i >= 8 && i <= 11; const top = g.lineTop(0) + (join ? lerp(13, 8, rise) : moved ? i + 2 * shift : i) * g.lh;
          return <div key={i} style={{position: 'absolute', left: g.colX(0) - (join ? 12 : 0) + (join ? 46 * side : 0), top, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident, zIndex: join ? 2 : 1, paddingLeft: join ? 12 : 0, paddingRight: join ? 16 : 0, borderRadius: 8, background: join ? rgba('#4a4130', Math.max(side, S.on('move') ? 0.75 : 0)) : undefined, boxShadow: join && side > 0.02 ? `0 ${14 * side}px ${26 * side}px rgba(0,0,0,.6)` : undefined}}>{paintRust(l)}</div>; })}
        {f >= n0 ? <RunMark geom={g} steps={main} /> : null}
        {f >= n0 ? <RunMark geom={g} color={TH.one} steps={[{at: n0, line: 2}, ...loopSteps(n0 + 8, aw - 10, [3, 4], 10), {at: aw - 8, line: 6}]} out={aw} outD={4} /> : null}
      </div>
    </div>
    <div style={{opacity: f < n0 ? dim : 1}}>
      <div style={{position: 'absolute', left: tx, top: ty, width: tw, height: th, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, boxSizing: 'border-box', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: tx, top: ty, width: tw, height: 46, borderBottom: `1px solid ${rgba(C.slate, 0.2)}`, boxSizing: 'border-box', paddingLeft: 24, lineHeight: '44px', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>{car > 0 ? 'now the same, every time' : 'before the move: one run; yours will differ'}</div>
      <div style={{position: 'absolute', left: tx, top: ty}}>{ors.map((o, k) => ln(o.t, row(lerp(o.i, k, seg(f, n0 + 14 + k * 2, n0 + 50 + k * 2))), TH.one, k))}</div>
    </div>
    <Fx x={tx} y={ty} w={tw} h={th} effects={[xyTranslate({x: 0, y: 9 * g0.lh * car})]}>
      <div style={{position: 'absolute', inset: 0, opacity: f < n0 ? dim : 1}}>{mns.map((o, k) => ln(o.t, row(lerp(o.i, k, car)), TH.main, k, Math.sin(car * Math.PI) > 0.02 ? 1 : 0))}</div>
    </Fx>
    <Svg>
      {lvl > 0 ? <line x1={tx + 14} x2={tx + 14 + (tw - 28) * lvl} y1={ty + g0.lineTop(9)} y2={ty + g0.lineTop(9)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" /> : null}
    </Svg>
    <Question at="q" x={60} y={838} w={972}>What does the output look like now?</Question>
    <Ring x={1480} y={862} r={58} />
    {aft > 0 && S.on('gain') ? <In at="gain" x={60} y={850} w={972} from="up"><div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.gold}}>two threads, and no gain at all</div></In> : null}
  </>);
};
void interpolate; void smooth; void lt;
