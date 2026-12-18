// "A pool": four chairs and one bench, then the call written first (longShadows).
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {Fx, Lab} from '../motifs';
import {RustCard, rustGeom, paintRust, ADV} from '../rustkit';
import {Shop, Person, CHAIR_SIT, BENCH_SIT, benchSeats, shopLayout, WORKER} from '../shop';
import {lerp, cl01, smooth, mono, IdGuard, Say, Hl, RoomClip} from '../world';
import {LOOP_POOL, LOOP_SPAWN} from '../code';

// ------------------------------------------------------------------ S0301 Four chairs, one bench (front view)
const RW = 2000, SX = 60, SY = 812, SS = 0.72;
export const LY4 = shopLayout(4, {stations: [900, 1200, 1500, 1800]});
export const SEATS = benchSeats(3).map(s => LY4.bench + s);
export type Loc = {x: number; k: 'door' | 'bench' | 'chair'; i: number};
export const D: Loc = {x: LY4.door, k: 'door', i: 0};
export const Bn = (i: number): Loc => ({x: SEATS[i], k: 'bench', i});
export const Ch = (i: number): Loc => ({x: LY4.stations[i], k: 'chair', i});
export type Move = {f0: number; f1: number; a: Loc; b: Loc};
export const mv = (f0: number, a: Loc, b: Loc, speed = 20): Move =>
  ({f0, f1: f0 + (a.k === 'bench' && b.k === 'bench' ? 12 : Math.max(14, Math.round(Math.abs(b.x - a.x) / speed))), a, b});
/** Where a customer is at frame f, and how they're drawn. */
export const where = (f: number, M: Move[]) => {
  if (f < M[0].f0) return null;
  for (const m of M) {
    if (f >= m.f0 && f < m.f1) {
      const t = (f - m.f0) / (m.f1 - m.f0);
      if (m.a.k === 'bench' && m.b.k === 'bench') return {mode: 'bench' as const, x: lerp(m.a.x, m.b.x, smooth(t)), o: 1};
      const o = m.a.k === 'door' ? cl01(t * 4) : m.b.k === 'door' ? cl01((1 - t) * 4) : 1;
      return {mode: 'walk' as const, x: lerp(m.a.x, m.b.x, t), y: 34 * Math.sin(Math.PI * t), phase: (f - m.f0) / 3, left: m.b.x < m.a.x, o};
    }
  }
  const last = [...M].reverse().find(m => f >= m.f1)!;
  if (last.b.k === 'door') return null;
  return last.b.k === 'bench' ? {mode: 'bench' as const, x: last.b.x, o: 1} : {mode: 'chair' as const, i: last.b.i, o: 1};
};
export const S0301: React.FC = () => {
  const S = useS();
  const q = S.at('queue'), t = S.at('takes'), F = S.at('four'), L = S.at('first');
  const people: Move[][] = [
    [mv(q, D, Bn(0)), mv(t, Bn(0), Ch(0)), mv(t + 80, Ch(0), D)],
    [mv(q + 12, D, Bn(1)), mv(t + 8, Bn(1), Bn(0)), mv(t + 86, Bn(0), Ch(0))],
    [mv(q + 24, D, Bn(2)), mv(t + 12, Bn(2), Bn(1)), mv(t + 94, Bn(1), Bn(0)), mv(F, Bn(0), Ch(1))],
    [mv(t + 24, D, Bn(2)), mv(t + 100, Bn(2), Bn(1)), mv(F + 4, Bn(1), Ch(2))],
    [mv(t + 104, D, Bn(2)), mv(F + 8, Bn(2), Ch(3)), mv(L, Ch(3), D, 30)],
    [mv(F + 30, D, Bn(1)), mv(L + 8, Bn(1), Ch(3), 30)],
  ];
  const at = people.map(M => where(S.f, M));
  const inChair = [0, 1, 2, 3].map(k => at.findIndex(a => a?.mode === 'chair' && a.i === k));
  const room = S.ease('pool', 16);
  const fifth = at[5]?.mode === 'bench' ? S.ease('fifth', 12) : 0;
  const allFour = inChair.every(i => i >= 0) && S.on('four');
  const fourO = allFour ? cl01((S.f - (F + 64)) / 10) * (1 - S.lin('shop', 10)) : 0;
  const sitter = (k: number) => inChair[k] >= 0 ? <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /> : null;
  return (<>
    <IdGuard />
    <H at="pool">A thread pool</H>
    <Svg>
      <g opacity={room}>
        <RoomClip x={SX} y={SY} s={SS} w={RW}><Shop x={SX} y={SY} s={SS} w={RW} chairs={4} layout={{stations: LY4.stations}} lamps={[1, 1, 1, 1]} sitters={[0, 1, 2, 3].map(sitter)}
          benchItems={<>{at.map((a, i) => a?.mode === 'bench' ? <Person key={i} x={a.x - LY4.bench} y={BENCH_SIT.feet} sit={1} seat={BENCH_SIT.seat} /> : null)}</>}>
          {/* the barbers: the pool's four threads, each in its worker colour */}
          {LY4.stations.map((sx, k) => {
            const busy = inChair[k] >= 0, tr = busy ? Math.sin(S.f / 2.4 + k) * 10 : 0;
            return <Person key={k} x={sx + 140} y={-6} view="side" flip c={WORKER[k]} hl={[60, -230]} hr={busy ? [128 + tr, -300] : [40, -160]} />;
          })}
          {fifth > 0 ? <ellipse cx={SEATS[1]} cy={10} rx={90} ry={18} fill={C.gold} opacity={0.35 * fifth} /> : null}
          {at.map((a, i) => a?.mode === 'walk' ? <Person key={i} x={a.x} y={a.y} view="side" walk={a.phase} flip={a.left} o={a.o} /> : null)}
        </Shop></RoomClip>
      </g>
    </Svg>
    {/* the three ideas, as a key beside the room */}
    <div style={{position: 'absolute', left: 1530, top: 300, width: 320, opacity: S.ease('early', 14), borderLeft: `5px solid ${C.blue}`, paddingLeft: 18}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.25}}>a pool: N threads, started early</div>
      <div style={{display: 'flex', gap: 10, marginTop: 12}}>{WORKER.map((c, k) => <div key={k} style={{width: 26, height: 26, borderRadius: 13, background: c}} />)}</div>
    </div>
    <div style={{position: 'absolute', left: 1530, top: 480, width: 320, opacity: S.ease('queue', 14), borderLeft: `5px solid ${C.slate}`, paddingLeft: 18, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>one queue</div>
    <div style={{position: 'absolute', left: 1530, top: 570, width: 320, opacity: S.ease('takes', 14), borderLeft: `5px solid ${C.gold}`, paddingLeft: 18, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.3}}>take the next job<br />⇒ do it<br />⇒ come back</div>
    {fifth > 0 ? <Lab x={SX + SEATS[1] * SS - 160} w={320} center y={SY - 400 * SS} s={30} c={C.gold} o={fifth * (1 - S.lin('first', 8, 4))}>a fifth waits</Lab> : null}
    <Lab x={SX + 880 * SS} w={(1940 - 880) * SS} center y={912} s={30} c={C.gold} o={fourO}>four at once</Lab>
    <Say x={SX + 880 * SS} w={(1940 - 880) * SS} center y={912} at="shop" s={30} c={C.text}>four chairs: four threads</Say>
    <Say x={SX + (LY4.bench - 260) * SS} w={520 * SS} center y={912} at="shop" d={12} s={30} c={C.text}>one bench: the queue</Say>
  </>);
};

// ------------------------------------------------------------------ S0302 Write the call first (longShadows)
const PS = 32, PX = 90, PY = 260;
const PW = Math.round(Math.max(...LOOP_POOL.split('\n').map(l => l.length)) * PS * ADV + 32 + 24);
const PG = rustGeom(PX, PY, PS);
const PL = LOOP_POOL.split('\n');
const ROW_NEW = 0, ROW_EXEC = 5;
const OLD = LOOP_SPAWN.split('\n')[3];                  // "    thread::spawn(|| {"
const NEW_CALL = 'ThreadPool::new(4)', EXEC_CALL = 'pool.execute';
const cNew = PL[ROW_NEW].indexOf(NEW_CALL), cExec = PL[ROW_EXEC].indexOf(EXEC_CALL);
const colX = (c: number) => PX + 32 + c * PS * ADV;
const PANEL = {x: 960, y: PY, w: 880, h: 2 * 22 + 9 * PS * 1.5};
const FXB = {x: PX, y: PG.lineTop(0) - 6, w: 1860 - PX, h: PG.lineTop(ROW_EXEC) + PS * 1.5 + 12 - (PG.lineTop(0) - 6)};
/** One row of code drawn loose, in the card's own grid. */
const Row: React.FC<{r: number; c: number; t: string; o?: number; dy?: number; top?: number; left?: number}> = ({r, c, t, o = 1, dy = 0, top = 0, left = 0}) => (
  <div style={{position: 'absolute', left: colX(c) - left, top: PG.lineTop(r) + dy - top, height: PS * 1.5, lineHeight: `${PS * 1.5}px`, fontFamily: mono, fontSize: PS, whiteSpace: 'pre', opacity: o}}>{paintRust(t)}</div>
);
export const S0302: React.FC = () => {
  const S = useS();
  const w0 = S.at('write');
  // thread::spawn gives way to pool.execute in place; the pool's line types in above the loop
  const swap = smooth(cl01((S.f - w0) / 14));
  const typeN = Math.floor(PL[ROW_NEW].length * cl01((S.f - (w0 + 12)) / 30));
  const shown = (s: string, from: number) => s.slice(0, Math.max(0, Math.min(s.length, typeN - from)));
  const shadow = S.on('wish') ? smooth(S.lin('wish', 44)) : 0;
  const hide = PL.map((_, i) => (i === ROW_NEW || i === ROW_EXEC || i === 1) ? 1e9 : undefined);
  const cmp = S.ease('same', 16), small = S.ease('small', 14);
  const squig = S.ease('wont', 14);
  const nameO = S.ease('one', 16);
  const tpX = colX(cNew + 4) , tpW = 'ThreadPool'.length * PS * ADV;
  return (<>
    <H at="before">Write the call first</H>
    {/* the empty panel the shadows fall on: a file not yet written */}
    <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h, borderRadius: 18, background: '#2b3242', border: `2px dashed ${rgba(C.slate, 0.8)}`, opacity: S.ease('before', 16, 10)}} />
    {/* on "one error at a time" the panel gets its name, as a file tab above it */}
    <div style={{position: 'absolute', left: PANEL.x + 24, top: PANEL.y - 44, height: 44, padding: '0 20px', borderRadius: '12px 12px 0 0', background: '#2b3242', border: `2px dashed ${rgba(C.slate, 0.8)}`, borderBottom: 'none', boxSizing: 'border-box', display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 26, color: C.text, opacity: nameO, transform: `translateY(${(1 - nameO) * 12}px)`}}>src/lib.rs</div>
    <RustCard code={LOOP_POOL} x={PX} y={PY} w={PW} s={PS} at="before" lineAt={hide} />
    <Hl x={PX + 10} y={PG.lineTop(ROW_NEW)} w={PW - 20} h={PS * 1.5} at="new" out="exec" />
    <Hl x={PX + 10} y={PG.lineTop(ROW_EXEC)} w={PW - 20} h={PS * 1.5} at="exec" out="same" />
    {/* the old call, leaving */}
    {swap < 1 ? <Row r={ROW_EXEC} c={0} t={OLD} o={1 - swap} dy={-14 * swap} /> : null}
    {/* the rows around the two calls, drawn loose so that only the calls cast shadows */}
    <Row r={ROW_NEW} c={0} t={shown(PL[ROW_NEW].slice(0, cNew), 0)} />
    {swap > 0 ? <Row r={ROW_EXEC} c={0} t={PL[ROW_EXEC].slice(0, cExec)} o={swap} dy={14 * (1 - swap)} /> : null}
    <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.h} effects={[longShadows({length: 1500 * shadow, angle: 0, color: '#0b0d12', opacity: 0.85 * shadow})]}>
      <Row r={ROW_NEW} c={cNew} t={shown(NEW_CALL, cNew)} left={FXB.x} top={FXB.y} />
      {swap > 0 ? <Row r={ROW_EXEC} c={cExec} t={EXEC_CALL} o={swap} dy={14 * (1 - swap)} left={FXB.x} top={FXB.y} /> : null}
    </Fx>
    {/* what follows each call is drawn over its shadow */}
    <Row r={ROW_NEW} c={cNew + NEW_CALL.length} t={shown(PL[ROW_NEW].slice(cNew + NEW_CALL.length), cNew + NEW_CALL.length)} />
    {swap > 0 ? <Row r={ROW_EXEC} c={cExec + EXEC_CALL.length} t={PL[ROW_EXEC].slice(cExec + EXEC_CALL.length)} o={swap} dy={14 * (1 - swap)} /> : null}
    {/* "won't compile yet": the type it names doesn't exist */}
    {squig > 0 ? <svg style={{position: 'absolute', left: tpX, top: PG.lineTop(ROW_NEW) + PS * 1.5 - 12, overflow: 'visible'}} width={tpW} height={14}>
      <path d={Array.from({length: Math.ceil(tpW / 12)}, (_, i) => `${i ? 'L' : 'M'}${i * 12},${i % 2 ? 10 : 2}`).join(' ')} fill="none" stroke={C.red} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - squig} />
    </svg> : null}
    {/* the same shape as thread::spawn */}
    {cmp > 0 ? <div style={{position: 'absolute', left: PX, top: PY + PANEL.h + 30, opacity: cmp}}>
      <div style={{fontFamily: mono, fontSize: 30, lineHeight: '44px', whiteSpace: 'pre', color: C.dim}}>{'thread::spawn'}<span style={SHARED}>{'(|| {'}</span></div>
      <div style={{fontFamily: mono, fontSize: 30, lineHeight: '44px', whiteSpace: 'pre', color: C.text}}>{' pool.execute'}<span style={SHARED}>{'(|| {'}</span></div>
    </div> : null}
    <Lab x={PX + 19 * 30 * ADV + 40} y={PY + PANEL.h + 54} s={32} c={C.teal} o={small}>the same shape: a small change</Lab>
    <Say x={PANEL.x + PANEL.w - 290} y={PY + PANEL.h + 54} at="wont" s={32} c={C.red}>won't compile yet</Say>
  </>);
};
const SHARED: React.CSSProperties = {color: C.teal, background: rgba(C.teal, 0.16), borderRadius: 4};
