// "Building your own": the timeout's signature, the race against a timer, blocking work, retries; and the close.
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {C, FONT, H, Svg, useS, rgba, In, Ring} from '../kit';
import {RustCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim} from '../motifs';
import {TimeTerm} from '../timeterm';
import {NOON, MORNING, EVENING, Sky, SkyBand, SeaBand, Pier, Angler, Rod, Bell, Float, Line, Rest, LampPost, DeckShadow, Chalk, Snap, Weight, Lure, FlowCard,
  Pt, lerp, smooth, clamp01, knots, mono, mix, useUid} from '../world';
import {castFloat} from './a';
import {SIG, TIMEOUT_FN, TIMEOUT_R, TIMEOUT_OK_R, ZERO_R, BLOCKING, BLOCKING_R, RETRY, RETRY_R, MOVE_R, parse} from '../code';

const ADV = 0.6, LH = 1.5;
const mixSky = (a: Sky, b: Sky, k: number): Sky => {
  const o: Record<string, string> = {};
  (Object.keys(a) as (keyof Sky)[]).forEach(key => { const va = a[key] ?? b[key], vb = b[key] ?? a[key]; if (va && vb) o[key] = mix(va, vb, k); });
  return o as unknown as Sky;
};
/** A side-view strip of pier, sky and sea inside a box (drawn in frame coordinates). */
const Panel: React.FC<{box: {x: number; y: number; w: number; h: number}; p: Sky; hor: number; top: number; front: number; fb: number; x0: number; x1: number; f: number; seed: string; sun?: Pt; rail?: boolean; children?: React.ReactNode}> = ({box, p, hor, top, front, fb, x0, x1, f, seed, sun, rail = true, children}) => {
  const id = useUid();
  return (
    <g>
      <defs><clipPath id={id}><rect x={box.x} y={box.y} width={box.w} height={box.h} rx={20} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <SkyBand p={p} hor={hor} x={box.x} w={box.w} y0={box.y} sunX={sun?.[0]} sunY={sun?.[1]} sunR={36} />
        <SeaBand p={p} hor={hor} x={box.x} w={box.w} y1={box.y + box.h} t={f / 30} seed={seed} />
        <Pier p={p} x0={x0} x1={x1} top={top} front={front} fb={fb} rail={rail} pileTo={box.y + box.h + 10} />
        {children}
      </g>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={20} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={2} />
    </g>
  );
};
const Badge: React.FC<{x: number; y: number; n: string; c?: string; o?: number; r?: number}> = ({x, y, n, c = C.gold, o = 1, r = 15}) => (
  <g opacity={o}><circle cx={x} cy={y} r={r} fill={c} /><text x={x} y={y + r * 0.42} textAnchor="middle" fontFamily={FONT} fontSize={r * 1.25} fontWeight={800} fill={C.bg}>{n}</text></g>
);

// ------------------------------------------------------------------ S0401 The signature, as a rig
const RY = 370;           // the line's height
export const S0401: React.FC = () => {
  const S = useS();
  const tip: Pt = [210, RY - 20];
  const lineEnd = lerp(tip[0], 1380, S.ease('sig', 40, 4));
  const snapS = S.sp('any'), wtIn = smooth(S.lin('dur', 14, 2)), split = smooth(S.lin('res', 18, 2));
  // three different futures held up to the snap, one after the other; the last one stays on
  const lures = [0, 1, 2].map(k => {
    const t0 = S.at('any', 10 + k * 26), up = smooth((S.f - t0) / 12), down = k < 2 ? smooth((S.f - t0 - 20) / 8) : 0;
    const click = clamp01(1 - Math.abs(S.f - t0 - 12) / 4);
    return {k, on: S.f >= t0, y: lerp(RY + 300, RY + 162, up) + down * 120, o: Math.min(up * 2, 1) * (1 - down), click};
  });
  const open = Math.max(...lures.map(l => l.click));
  const OKY = RY - 70, ERY = RY + 70, SX = 1380, EX = 1580;
  return (<>
    <H at="tools">A time limit</H>
    {S.on('limit') ? <Lab x={560} y={560} w={800} center s={34} c={C.text} o={S.ease('limit', 14) * (1 - S.lin('sig', 12))}>run this, but give up after <span style={{color: C.gold}}>2 seconds</span></Lab> : null}
    <Svg>
      <g opacity={S.ease('tools', 16, 10)}><Rod bx={70} by={640} tx={tip[0]} ty={tip[1]} bend={14} /></g>
      {S.on('sig') ? <Line a={tip} b={[lineEnd, RY]} sag={4} c="#e8ecf2" w={3} o={0.95} /> : null}
      {S.on('any') ? <g transform={`translate(640,${RY}) scale(${snapS}) translate(-640,${-RY})`}><Snap x={640} y={RY} s={1.8} open={open} /></g> : null}
      {lures.map(l => l.on && l.o > 0 ? <g key={l.k} opacity={l.o}>
        <Lure x={640} y={l.y} k={l.k} s={1.4} />
        {l.click > 0 ? <circle cx={640} cy={RY + 162} r={14 + 26 * (1 - l.click)} fill="none" stroke={C.teal} strokeWidth={3} opacity={l.click} /> : null}
      </g> : null)}
      {S.on('dur') ? <g opacity={wtIn}><Weight x={1060} y={lerp(RY + 160, RY, wtIn)} s={1.7} />
        {S.on('dur', 16) ? [-1, 1].map(k => <path key={k} d={`M${1060 + k * 16},${RY - 6} l${-k * 6},12`} stroke="#e8ecf2" strokeWidth={3} opacity={S.ease('dur', 8, 16)} />) : null}</g> : null}
      {S.on('res') ? <g>
        <circle cx={SX} cy={RY} r={9} fill="none" stroke="#c9ccd4" strokeWidth={4} />
        <path d={`M${SX + 8},${RY - 3} Q${SX + 90},${OKY + 10} ${lerp(SX + 8, EX, split)},${lerp(RY, OKY, split)}`} fill="none" stroke={C.green} strokeWidth={3} />
        <path d={`M${SX + 8},${RY + 3} Q${SX + 90},${ERY - 10} ${lerp(SX + 8, EX, split)},${lerp(RY, ERY, split)}`} fill="none" stroke={C.red} strokeWidth={3} opacity={0.4 + 0.6 * S.ease('err', 10)} />
      </g> : null}
    </Svg>
    {S.on('sig') ? <Lab x={230} y={RY - 82} s={30} mono o={S.ease('sig', 14, 8)}><span style={{color: C.violet}}>async fn</span> <span style={{color: C.blue}}>timeout</span></Lab> : null}
    {S.on('any') ? <Lab x={540} y={RY - 82} w={200} center s={28} mono o={S.ease('any', 14)}><span style={{color: C.text}}>{'<'}</span><span style={{color: C.teal}}>F</span><span style={{color: C.text}}>: </span><span style={{color: C.teal}}>Future</span><span style={{color: C.text}}>{'>'}</span></Lab> : null}
    {S.on('any') ? <Lab x={720} y={RY + 200} s={24} c={C.dim} o={S.ease('any', 14, 60)}>any future clicks in</Lab> : null}
    {S.on('dur') ? <Lab x={900} y={RY - 82} w={320} center s={28} mono o={wtIn}><span style={{color: C.text}}>max_time: </span><span style={{color: C.teal}}>Duration</span></Lab> : null}
    {S.on('res') ? <Lab x={EX + 16} y={OKY - 18} s={28} mono o={S.ease('res', 12, 14)}>{paintRust('Ok(F::Output)')}</Lab> : null}
    {S.on('err') ? <Lab x={EX + 16} y={ERY - 18} s={28} mono o={S.ease('err', 12)}>{paintRust('Err(Duration)')}</Lab> : null}
    <RustCard x={100} y={740} s={30} code={SIG} at="sig" d={10} lineAt={[undefined, 'any', 'dur', 'res']}
      hl={[{line: 0, at: 'any', from: 16, to: 27, color: C.teal}, {line: 2, at: 'dur', from: 4, to: 22, color: C.gold}, {line: 3, at: 'res', from: 5, to: 32, color: C.green}]} />
  </>);
};

// ------------------------------------------------------------------ S0402 A race against a timer
const TS = 24, TX = 100, TY = 210;
const TL = TIMEOUT_FN.split('\n');
const BOX2 = {x: 60, y: 650, w: 1800, h: 350};
export const S0402: React.FC = () => {
  const S = useS();
  const p = MORNING, top = 880, front = 916, fb = 966, foot = (top + front) / 2;
  const L0 = S.at('left', 2), R0 = S.at('right', 4), Z0 = S.at('zero', 4);
  const mode = S.f >= Z0 ? 'zero' : S.f >= R0 ? 'right' : S.f >= L0 ? 'left' : 'idle';
  // seconds of the run on screen: 1 s = 30 frames
  const rt = mode === 'left' ? clamp01((S.f - L0) / 30) : mode === 'right' ? Math.min(2, (S.f - R0) / 30) : 0;
  const lampX = 260, chalk0 = 860;
  const chalkX = mode === 'zero' ? lerp(chalk0, lampX + 80, S.ease('zero', 16, 4)) : chalk0;
  const shadow = mode === 'zero' ? 20 + 70 * S.ease('zero', 16, 4) : 20 + (chalk0 - lampX - 20) * rt / 2;
  const fl0: Pt = [1560, 832], rodTip: Pt = [1250, 700];
  const reel = mode === 'right' ? smooth((S.f - R0 - 66) / 30) : 0;
  const dip = mode === 'left' ? smooth((S.f - L0 - 30) / 6) : mode === 'zero' ? smooth((S.f - Z0 - 24) / 6) : 0;
  const flO = mode === 'right' ? 1 - smooth((S.f - R0 - 86) / 10) : mode === 'zero' ? S.ease('zero', 10) : 1;
  const fl: Pt = [lerp(fl0[0], rodTip[0] + 30, reel), lerp(fl0[1], rodTip[1] + 60, reel) - Math.sin(reel * Math.PI) * 40];
  const lit = S.ease('race', 14);
  // the arms
  const litL = (mode === 'left' ? smooth((S.f - L0 - 30) / 8) : 0) + (mode === 'zero' ? smooth((S.f - Z0 - 26) / 8) * (1 - smooth((S.f - Z0 - 66) / 12)) : 0);
  const litR = mode === 'right' ? smooth((S.f - R0 - 60) / 8) * (1 - S.lin('first', 12)) : 0;
  const gapOpen = smooth(S.lin('first', 16));
  const row = (i: number) => i <= 4 ? i : i + gapOpen;
  const top4 = 22 + 4 * TS * LH;
  const hlDiv = (r: number, from: number, to: number, c: string, o: number) => o > 0.01 ? <div style={{position: 'absolute', left: 32 + from * TS * ADV - 6, top: 22 + r * TS * LH, width: (to - from) * TS * ADV + 12, height: TS * LH, background: rgba(c, 0.18 * o), borderLeft: `5px solid ${rgba(c, o)}`, borderRadius: 6}} /> : null;
  const ul = (from: number, to: number, c: string, o: number) => <div style={{position: 'absolute', left: 32 + from * TS * ADV, top: top4 + TS * LH - 4, width: (to - from) * TS * ADV, height: 4, borderRadius: 2, background: c, opacity: o}} />;
  const b1x = 32 + 29.5 * TS * ADV, b2x = 32 + 48.5 * TS * ADV, by = top4 + TS * LH + 18;
  const terms = [
    {y: 210, title: 'work 1 s · limit 2 s', run: TIMEOUT_OK_R, at: L0, d: 32},
    {y: 352, title: 'work 5 s · limit 2 s', run: TIMEOUT_R, at: R0, d: 62},
    {y: 494, title: 'ready · limit 0', run: ZERO_R, at: Z0, d: 28},
  ];
  return (<>
    <H at="there">A race against a timer</H>
    <In at="there" d={4} x={TX} y={TY}>
      <FlowCard x={0} y={0} s={TS} w={1050} rows={9 + gapOpen} items={TL.map((t, i) => ({t, row: row(i)}))}>
        {hlDiv(4, 4, 68, C.blue, 0.5 * S.ease('race', 12) * (1 - S.lin('left', 10)))}
        {hlDiv(row(5), 8, 43, C.green, litL)}{hlDiv(row(6), 8, 37, C.red, litR)}
        {ul(23, 36, C.blue, lit)}{ul(38, 59, C.orange, lit)}
        {gapOpen > 0.01 ? <svg width={1050} height={500} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {[[b1x, '1', C.blue], [b2x, '2', C.orange]].map(([x, n, c]) => <g key={n as string}>
            <line x1={x as number} x2={x as number} y1={top4 + TS * LH} y2={by - 15} stroke={c as string} strokeWidth={2.5} opacity={gapOpen} />
            <Badge x={x as number} y={by} n={n as string} c={C.gold} o={gapOpen} /></g>)}
        </svg> : null}
      </FlowCard>
    </In>
    {terms.map((t, k) => <TimeTerm key={k} x={1190} y={t.y} w={670} s={22} at={t.at} d={-2} cmd="" title={t.title} rows={1}
      lines={parse(t.run).map(l => ({...l, at: t.at, d: t.d, c: l.t.startsWith('Failed') ? C.red : C.green}))} />)}
    <Svg>
      <g opacity={S.ease('there', 18, 8)}>
        <Panel box={BOX2} p={p} hor={770} top={top} front={front} fb={fb} x0={40} x1={1250} f={S.f} seed="t">
          <Chalk x={chalkX} top={top} front={front} label="max_time" c={mix('#f4f1e8', C.orange, 0.35 * lit)} />
          <DeckShadow x={lampX} top={top} front={front} len={shadow} o={0.5} />
          <LampPost x={lampX} y={foot} h={190} p={p} />
          <Rest x={1150} y={top - 96} />
          <Rod bx={1090} by={top + 8} tx={rodTip[0]} ty={rodTip[1]} bend={10} reel={reel > 0 && reel < 1 ? S.f * 0.8 : 0} />
          {flO > 0 ? <g opacity={flO}><Line a={rodTip} b={fl} sag={reel > 0 ? 10 : 40} /><Float x={fl[0]} y={fl[1]} dip={dip} s={1.2} c={mix('#e8553f', C.blue, 0.6 * lit)} /></g> : null}
          {flO > 0 && lit > 0 && reel < 0.05 ? <circle cx={fl[0]} cy={fl[1] - 10} r={34} fill="none" stroke={C.blue} strokeWidth={3} opacity={0.6 * lit} /> : null}
          {S.on('first') ? <><Badge x={1440} y={760} n="1" o={S.ease('first', 12)} /><Badge x={360} y={700} n="2" o={S.ease('first', 12)} /></> : null}
        </Panel>
      </g>
    </Svg>
    {S.on('race') ? <Lab x={1466} y={744} s={24} mono c={C.blue} o={lit} style={{background: rgba(C.bg, 0.7), padding: '2px 10px', borderRadius: 8}}>future_to_try</Lab> : null}
    {S.on('race') ? <Lab x={384} y={684} s={24} mono c={C.orange} o={lit} style={{background: rgba(C.bg, 0.7), padding: '2px 10px', borderRadius: 8}}>trpl::sleep(max_time)</Lab> : null}
    {mode !== 'idle' ? <Lab x={1600} y={940} s={24} mono c={C.text} style={{background: rgba(C.bg, 0.7), padding: '2px 10px', borderRadius: 8}}>{`t = ${rt.toFixed(1)} s`}</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 Two seconds, or else (pause)
const BOX3 = {x: 60, y: 640, w: 1800, h: 360};
const NoonPier: React.FC<{k: number; rt: number; f: number; up: number; round: number}> = ({k, rt, f, up, round}) => {
  const p = mixSky(NOON, EVENING, k), top = 880, front = 916, fb = 966, foot = (top + front) / 2;
  const lampX = 240, chalkX = 760, len = 20 + 250 * rt;
  const ax = 1650, AS = 0.6;
  const lean = lerp(28, 0, up), back = round < 0.5;
  const hb: Pt = [ax + 30, foot - 150 * AS + 20 * (1 - up)], ht: Pt = [ax + 190, foot - 150 * AS - 150 + 60 * (1 - up)];
  const fig = (q: Pt): Pt => [(q[0] - ax) / AS, (q[1] - foot) / AS];
  return (
    <Panel box={BOX3} p={p} hor={770} top={top} front={front} fb={fb} x0={40} x1={1880} f={f} seed="n" sun={[lerp(1500, 1180, k), lerp(690, 790, k)]}>
      <Chalk x={chalkX} top={top} front={front} label="2 s" />
      <DeckShadow x={lampX} top={top} front={front} len={len} o={lerp(0.45, 0.3, k)} />
      <LampPost x={lampX} y={foot} h={200} p={p} on={smooth((k - 0.5) * 2)} />
      <Line a={ht} b={[ht[0] + 20, 800]} sag={6} />
      <Rod bx={hb[0]} by={hb[1]} tx={ht[0]} ty={ht[1]} bend={30 * (1 - up) + 10} />
      <Angler x={ax} y={foot} s={AS} back={back} turn={back ? 1 : -1} lean={lean} hl={fig([hb[0] + 30, hb[1] - 26])} hr={fig(hb)} crouch={0.25 * (1 - up)} />
    </Panel>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.12);
  const H0 = S.at('held', 10);
  const rt = S.on('held', 10) ? Math.min(5, (S.f - H0) / 30) : 0;
  const k = smooth(S.lin('held', 150, 10));
  const up = smooth((S.f - H0 - 150) / 14), round = smooth((S.f - H0 - 162) / 8);
  const crossed = clamp01((S.f - H0 - 60) / 6) * (1 - clamp01((S.f - H0 - 84) / 10));
  const fx = {x: BOX3.x, y: BOX3.y, w: BOX3.w, h: BOX3.h};
  const pier = <NoonPier k={k} rt={rt} f={S.f} up={up} round={round} />;
  return (<>
    <div style={{opacity: dim}}><H at="bad">Two seconds, or else</H></div>
    <RustCard x={100} y={210} s={22} code={BLOCKING} at="bad" d={6}
      hl={[{line: 1, at: 'blocks', from: 4, to: 47, color: C.red}, {line: 5, at: 'limit', from: 20, to: 42, color: C.gold}, {line: 6, at: 'prints', d: 8, color: C.green}]} />
    <Illus x={820} y={176} t="for example" o={S.ease('bad', 12, 6)} />
    {S.on('blocks') ? <Lab x={1060} y={230} s={26} c={C.red} o={S.ease('blocks', 14) * (1 - S.lin('q', 10))}>blocks the thread for 5 s: no await inside</Lab> : null}
    {S.on('limit') ? <Lab x={1060} y={276} s={26} c={C.gold} o={S.ease('limit', 14) * (1 - S.lin('q', 10))}>the limit: 2 s</Lab> : null}
    <div style={{opacity: dim}}>
      {!S.on('held') ? <Svg>{pier}</Svg> : <Fx {...fx} effects={[curves({points: [[0, 0], [0.25, lerp(0.25, 0.1, k)], [0.6, lerp(0.6, 0.32, k)], [1, lerp(1, 0.7, k)]], channel: 'rgb'})]}>
        <svg width={fx.w} height={fx.h} viewBox={`${fx.x} ${fx.y} ${fx.w} ${fx.h}`}>{pier}</svg>
      </Fx>}
    </div>
    {S.on('held', 10) ? <Lab x={100} y={656} s={24} mono c={C.text} style={{background: rgba(C.bg, 0.7), padding: '2px 10px', borderRadius: 8}}>{`t = ${rt.toFixed(1)} s`}</Lab> : null}
    {crossed > 0 ? <Lab x={690} y={800} s={24} c={C.orange} o={crossed} style={{background: rgba(C.bg, 0.7), padding: '2px 10px', borderRadius: 8}}>2 s: nobody looks</Lab> : null}
    <TimeTerm x={1060} y={210} w={800} s={24} at="prints" d={-2} cmdAt={S.at('prints', -60)} lines={parse(BLOCKING_R).map(l => ({...l, at: 'prints', d: 8, c: C.green}))} rows={2} />
    {S.on('held') ? <Lab x={1060} y={404} s={28} c={C.text} o={S.ease('held', 14)}>the work held the thread: the timer never got a turn</Lab> : null}
    {S.on('only') ? <Lab x={1060} y={456} s={30} c={C.gold} o={S.ease('only', 14)}>a timeout can only stop something that gives way</Lab> : null}
    <Question at="q" x={1060} y={440} w={800}>What does the program print?</Question>
    <Ring x={1460} y={300} r={70} />
  </>);
};

// ------------------------------------------------------------------ S0404 Retries
const BOX4 = {x: 1060, y: 500, w: 800, h: 500};
export const S0404: React.FC = () => {
  const S = useS();
  const p = MORNING, top = 900, front = 934, fb = 980, foot = (top + front) / 2;
  const T0 = S.at('two', 20);
  // three casts: [cast start, sits until, outcome frame]; tries 1 and 2 are wound back at 0.5 s and 1.0 s, the third dips at 1.1 s
  const casts = [{c: T0, w: T0 + 30, dip: -1}, {c: T0 + 34, w: T0 + 64, dip: -1}, {c: T0 + 68, w: 1e9, dip: T0 + 80}];
  const lampX = 1100, chalkX = 1236;
  const ax = 1352, AS = 0.55;
  const tip: Pt = [1490, 650], hb: Pt = [ax + 22, foot - 140 * AS];
  const target = (k: number): Pt => [1700 + k * 40, 860];
  const cur = casts.findIndex((c, k) => S.f >= c.c && (k === 2 || S.f < casts[k + 1].c));
  // the shadow: each try starts a new 0.5 s sleep
  const tryT = cur < 0 ? 0 : Math.min(cur < 2 ? 0.5 : 0.1, (S.f - casts[cur].c) / 60);
  const len = 16 + (chalkX - lampX - 16) * tryT / 0.5;
  const fig = (q: Pt): Pt => [(q[0] - ax) / AS, (q[1] - foot) / AS];
  const arcs = [0, 1, 2].map(k => {
    const c = casts[k];
    if (S.f < c.c) return null;
    const q = clamp01((S.f - c.c) / 7), back = clamp01((S.f - c.w) / 5);
    const to = target(k), fl = castFloat(tip, to, q);
    const pos: Pt = back > 0 ? [lerp(to[0], tip[0], back), lerp(to[1], tip[1] + 40, back)] : fl;
    const mid: Pt = [(tip[0] + to[0]) / 2, Math.min(tip[1], to[1]) - 150];
    const live = cur === k && back < 1;
    const dip = c.dip > 0 ? smooth((S.f - c.dip) / 5) : 0;
    return <g key={k}>
      {q >= 1 ? <path d={`M${tip[0]},${tip[1]} Q${mid[0]},${mid[1]} ${to[0]},${to[1]}`} fill="none" stroke={k === 2 ? C.green : '#e8ecf2'} strokeWidth={k === 2 ? 3 : 2} strokeDasharray={k === 2 ? undefined : '6 6'} opacity={live ? 0.25 : k === 2 ? 0.8 : 0.35} /> : null}
      {live ? <><Line a={tip} b={pos} sag={q >= 1 && back === 0 ? 30 : 4} /><Float x={pos[0]} y={pos[1]} dip={dip} s={1.1} c={k === 2 ? C.green : '#e8553f'} /></> : null}
    </g>;
  });
  const hlTry = (k: number) => {
    const c = casts[k];
    const out = k < 2 ? [{line: 2, at: c.c, out: c.c + 10, color: C.blue}, {line: 9, at: c.c + 6, out: c.w + 4, color: C.gold}, {line: 11, at: c.w, out: c.w + 8, color: C.red}]
      : [{line: 2, at: c.c, out: c.c + 10, color: C.blue}, {line: 9, at: c.c + 6, out: c.dip + 2, color: C.gold}, {line: 10, at: c.dip, color: C.green}, {line: 14, at: c.dip + 6, color: C.green}];
    return out;
  };
  const termAt = [casts[0].w, casts[1].w, casts[2].dip + 4];
  return (<>
    <H at="result">Then build on that</H>
    <RustCard x={100} y={210} s={22} code={RETRY} at="result" d={6}
      hl={[{line: 9, at: 'result', d: 20, out: 'loop', from: 10, to: 55, color: C.gold}, {line: 1, at: 'loop', from: 13, to: 19, color: C.violet}, ...hlTry(0), ...hlTry(1), ...hlTry(2)]} />
    <Illus x={820} y={176} t="for example" o={S.ease('result', 12, 6)} />
    <TimeTerm x={1060} y={210} w={800} s={24} at="loop" d={-4} cmdAt={S.at('two', 4)} rows={4}
      lines={parse(RETRY_R).map((l, i) => ({...l, at: termAt[i], c: i < 2 ? C.red : C.green}))} />
    <Svg>
      <g opacity={S.ease('result', 18, 10)}>
        <Panel box={BOX4} p={p} hor={760} top={top} front={front} fb={fb} x0={1040} x1={1420} f={S.f} seed="q">
          <Chalk x={chalkX} top={top} front={front} label="0.5 s" />
          <DeckShadow x={lampX} top={top} front={front} len={len} o={0.45} />
          <LampPost x={lampX} y={foot} h={200} p={p} />
          {arcs}
          <Rod bx={hb[0]} by={hb[1]} tx={tip[0]} ty={tip[1]} bend={14} reel={cur >= 0 && S.f >= casts[cur].w ? S.f : 0} />
          <Angler x={ax} y={foot} s={AS} hl={fig([hb[0] + 34, hb[1] - 30])} hr={fig(hb)} />
        </Panel>
      </g>
    </Svg>
    {cur >= 0 ? <Lab x={BOX4.x + 20} y={BOX4.y + 16} s={24} mono c={C.text} style={{background: rgba(C.bg, 0.7), padding: '2px 10px', borderRadius: 8}}>{`try ${cur + 1}`}</Lab> : null}
    {S.on('day') ? <Lab x={1060} y={456} s={26} c={C.text} o={S.ease('day', 14)}>day to day: <span style={{fontFamily: mono, color: C.violet}}>async</span> and <span style={{fontFamily: mono, color: C.violet}}>await</span>, with <span style={{fontFamily: mono, color: C.blue}}>join</span> or <span style={{fontFamily: mono, color: C.blue}}>select</span> outside</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0501 Whose turn (close)
const P5 = {HOR: 660, TOP: 880, FRONT: 930, FB: 1000};
const RB = [820, 1120, 1420];
const FEET5 = 905;
const LINES = [
  {at: 'order', el: <>one block: in order</>},
  {at: 'overlap', el: <><span style={{fontFamily: mono, color: C.blue}}>join</span>, <span style={{fontFamily: mono, color: C.blue}}>select</span>, a task: in turn</>},
  {at: 'move', el: <><span style={{fontFamily: mono, color: C.violet}}>move</span>: so it can end</>},
  {at: 'give', el: <><span style={{fontFamily: mono, color: C.violet}}>await</span>: give way</>},
];
export const S0501: React.FC = () => {
  const S = useS();
  const p = EVENING, AS = 0.6;
  const cues = ['order', 'overlap', 'move'];
  // each rod: lifted (0..0.2), reeled in (0.2..0.6), laid on the deck (0.6..1)
  const q = cues.map(c => S.lin(c, 66, 10));
  const stand = (i: number) => RB[i] - 60;
  const ax = knots(S.f, [[0, 560], [S.at('order', 2), 560], [S.at('order', 10), stand(0)], [S.at('overlap', 2), stand(0)], [S.at('overlap', 10), stand(1)], [S.at('move', 2), stand(1)], [S.at('move', 10), stand(2)]]);
  const walking = [['order', 2, 10], ['overlap', 2, 10], ['move', 2, 10]].some(([c, a, b]) => S.f > S.at(c as string, a as number) && S.f < S.at(c as string, b as number));
  const stepBack = smooth(S.lin('give', 24));
  const fig = (pt: Pt): Pt => [(pt[0] - ax) / AS, (pt[1] - FEET5) / AS];
  const pose = (i: number) => {
    const v = q[i];
    const rest = {b: [RB[i], P5.TOP + 8] as Pt, t: [RB[i] + 210, P5.TOP - 330] as Pt};
    const hand = {b: [ax + 24, FEET5 - 132 * AS] as Pt, t: [ax + 24 + 200, FEET5 - 132 * AS - 280] as Pt};
    const deck = {b: [RB[i] - 150, P5.TOP + 30] as Pt, t: [RB[i] + 240, P5.TOP + 22] as Pt};
    const a = smooth(v / 0.2), l = smooth((v - 0.6) / 0.4);
    const L = (x: Pt, y: Pt, z: Pt): Pt => [lerp(lerp(x[0], y[0], a), z[0], l), lerp(lerp(x[1], y[1], a), z[1], l)];
    return {b: L(rest.b, hand.b, deck.b), t: L(rest.t, hand.t, deck.t), held: v > 0 && v < 1, reel: smooth((v - 0.2) / 0.4), lay: l};
  };
  const poses = [0, 1, 2].map(pose);
  const holding = poses.findIndex(ps => ps.held);
  const ps = holding >= 0 ? poses[holding] : null;
  const hr: Pt = ps ? fig(ps.b) : [30, -140];
  const hl: Pt = ps ? fig([lerp(ps.b[0], ps.t[0], 0.2), lerp(ps.b[1], ps.t[1], 0.2)]) : [-30, -140];
  const run = parse(MOVE_R);
  return (<>
    <Svg>
      <SkyBand p={p} hor={P5.HOR} sunX={420} sunY={P5.HOR - 30} sunR={60} />
      <SeaBand p={p} hor={P5.HOR} t={S.f / 30} sunX={420} seed="e" />
      <Pier p={p} x0={-40} x1={1980} top={P5.TOP} front={P5.FRONT} fb={P5.FB} />
      {[0, 1, 2].map(i => {
        const r = poses[i], fl0: Pt = [RB[i] + 330, 790];
        const fl: Pt = [lerp(fl0[0], r.t[0], r.reel), lerp(fl0[1], r.t[1] + 50, r.reel)];
        return <g key={i}>
          {r.lay < 1 ? <Line a={r.t} b={fl} sag={lerp(40, 4, r.reel)} o={0.8 * (1 - r.lay)} /> : null}
          {r.reel < 1 ? <Float x={fl[0]} y={fl[1]} s={0.85} /> : null}
          <Rest x={RB[i] + 70} y={P5.TOP - 100} />
          <Rod bx={r.b[0]} by={r.b[1]} tx={r.t[0]} ty={r.t[1]} bend={12 * (1 - r.lay)} reel={r.held && r.reel > 0 && r.reel < 1 ? S.f * 0.7 : 0} />
          {r.lay < 0.5 ? <Bell x={r.t[0]} y={r.t[1]} s={1} /> : null}
        </g>;
      })}
      <Angler x={ax} y={FEET5 + 14 * stepBack} s={AS * (1 + 0.04 * stepBack)} turn={stepBack > 0.5 ? -1 : 1} back={false} walk={walking ? ax / 22 : undefined}
        hl={hl} hr={hr} crouch={ps ? 0.6 * ps.lay : 0} />
    </Svg>
    <H at="order" color={C.violet}>Whose turn</H>
    <div style={{position: 'absolute', left: 80, top: 214, padding: '14px 24px', borderRadius: 16, background: rgba(C.bg, 0.72 * S.ease('order', 14)), width: 820, height: 268}} />
    {LINES.map((ln, k) => S.on(ln.at) ? <Lab key={k} x={104} y={228 + k * 62} s={34} c={C.text} o={S.ease(ln.at, 14)}>{ln.el}</Lab> : null)}
    <TimeTerm x={1180} y={200} w={640} s={24} at="order" d={2} cmdAt={S.at('order', 6)} rows={6}
      lines={[...run.map(l => ({...l, at: S.at('order', 24 + +l.time * 40)})), {t: '$', time: '2.0', c: C.green, timeColor: C.green, at: S.at('order', 24 + 80)}]} />
  </>);
};
