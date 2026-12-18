// Following the data, second half (S0604 to S0607): the mill as a pipeline, and the delay each stage adds.
import React from 'react';
import {C, H, Ring, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {M} from '../palette';
import {V, n0} from '../values';
import {CX, Mill, view} from '../mill';
import {Bobbin, Head, Lab, MillPlan, Slip, Term, Tx, clamp01, ez, io, lerp, lin, mix, pulse, since, win} from '../motifs';

// ================================================================ S0604 A pipeline
export const S0604: React.FC = () => {
  const S = useS();
  const X = 100, Y = 236, W = 1720, HH = 584;
  // the camera follows the thread from machine to machine, then steps back
  const stops: [string | number, number, number, number][] = [['pipe', 1010, 790, 0.92], ['n', 1330, 800, 0.92], ['sm', 1760, 800, 0.92], ['pick', 2180, 760, 0.92], ['sto', 2790, 640, 0.86], ['thin', 2790, 800, 0.86], ['test', 1900, 622, 0.463]];
  let cam: [number, number, number] = [1900, 622, 0.463];
  for (const [k, x, y, z] of stops) { const p = io(S, k, k === 'test' ? 46 : 34, k === 'pipe' ? 20 : -8); cam = [lerp(cam[0], x, p), lerp(cam[1], y, p), lerp(cam[2], z, p)]; }
  const links = lin(S, 'in', 34) * 0.2 + lin(S, 'n', 34) * 0.2 + lin(S, 'sm', 34) * 0.2 + lin(S, 'pick', 34) * 0.2 + lin(S, 'spl', 40) * 0.2;
  const solo = (i: number) => S.on('test') ? pulse(S, 'test', 34, 44 + i * 24) : 0;
  const back = ez(S, 'test', 20);
  const on = (k: string, i: number) => Math.min(1, ez(S, k, 14) * lerp(1, 0.45, back) + solo(i) * 0.6);
  const part = (k: string, t: string, c: string, d = 0) => <span style={{color: S.on(k, d) ? c : rgba(C.dim, 0.45)}}>{t}</span>;
  const arrow = (k: string) => <span style={{color: S.on(k) ? C.dim : rgba(C.dim, 0.3)}}>{'  →  '}</span>;
  return <>
    <H>A pipeline</H>
    <svg width={W} height={HH} style={{position: 'absolute', left: X, top: Y, borderRadius: 10}}>
      <rect width={W} height={HH} fill="#141823" />
      <g transform={view(cam[0], cam[1], cam[2], W / 2, HH / 2)}>
        <Mill t={S.f} lever={1} on={{sensor: on('in', 0), comb: on('n', 1), spin: on('sm', 2), gate: on('pick', 3), store: on('sto', 4), screen: on('thin', 5)}} links={links} shelf={ez(S, 'sto', 10) * Math.min(10, 1.5 + since(S, 'sto') / 45)} shown={lin(S, 'thin', 50)} shut={io(S, 'pick', 20, 6)} dark={0.2}>
          {S.on('thin') ? <Tx x={CX.screen - 10} y={1112} s={50} c={C.text} o={ez(S, 'thin', 14, 30)}>drawn, not recorded</Tx> : null}
          {S.on('thin') ? <Tx x={2500} y={1066} s={48} c={M.tealHi} o={win(S, 'thin', 'test', 14, 20)}>{`1 in ${V.pipeline.thin}`}</Tx> : null}
        </Mill>
      </g>
    </svg>
    <Lab x={110} y={846} s={33} wt={700}>{part('in', `${V.pipeline.channels} channels`, C.gold)}{arrow('n')}{part('n', 'take out noise', C.text)}{arrow('sm')}{part('sm', 'low-pass filter', C.text)}{arrow('pick')}{part('pick', `keep ${V.pipeline.keep} channels`, C.teal)}</Lab>
    <Lab x={110} y={898} s={33} wt={700}>{arrow('sto')}{part('sto', 'store', C.teal)}<span style={{color: rgba(C.dim, S.on('thin') ? 1 : 0.3)}}>{'  /  '}</span>{part('thin', 'thin out and draw', C.teal)}</Lab>
    <Lab x={110} y={958} s={28} c={C.dim} o={ez(S, 'test', 14, 20)}>test each stage alone</Lab>
    <MillPlan lit={S.on('thin') ? ['processor', 'flash', 'screen'] : S.on('sto') ? ['processor', 'flash'] : S.on('n') ? 'processor' : 'sensor'} />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0605 Nothing is instant
const Chair: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => <g transform={`translate(${x},${y})`} opacity={o}><path d="M -24 -78 V 0 M -24 -34 H 24 V 0" fill="none" stroke={M.woodHi} strokeWidth={7} strokeLinecap="round" /><path d="M -24 -70 h 6 M -24 -56 h 6" stroke={M.wood} strokeWidth={6} /></g>;
/** A bobbin with its sample number on it. */
const Num: React.FC<{x: number; y: number; n: number; c: string; walk?: boolean; f?: number; s?: number; o?: number}> = ({x, y, n, c, walk, f = 0, s = 0.8, o = 1}) => <g opacity={o}><Bobbin x={x} y={y} s={s} c={c} walk={walk} step={f * 0.5} /><circle cx={x} cy={y - 66 * s} r={19 * s + 3} fill={M.linen} stroke={M.ink} strokeWidth={2} /><Tx x={x} y={y - 66 * s + 9} s={n > 9 ? 24 : 27} mono c={M.ink}>{n}</Tx></g>;
export const S0605: React.FC = () => {
  const S = useS();
  const L = V.latency, up = io(S, 'win', 30, -14);
  const FY = lerp(760, 940, up), top = FY - 250, pitch = 62;
  const r1 = {x: 270, w: L.a * pitch + 50}, r2 = {x: 270 + L.a * pitch + 50 + 110, w: L.b * pitch + 30};
  const seat1 = (j: number) => r1.x + 56 + j * pitch, seat2 = (j: number) => r2.x + 46 + j * pitch;
  // the arrivals: 0 walks in on f3, 1 and 2 on two; then one more tick each, and each sends a result to the next room
  const t16 = S.at('f16'), per = 8, walk = 26;
  const emitted = S.f < t16 ? 0 : Math.min(L.b, 1 + Math.floor((S.f - t16) / per));
  const inAt = (n: number) => n === 0 ? S.at('f3', 10) : n < L.a ? S.at('two', (n - 1) * 14) : t16 + (n - L.a + 1) * per;
  const doorOpen = Math.max(win(S, 'f16', 'lat', 10, -12, 20), 0), exit = ez(S, 'lat', 16);
  const out0 = lin(S, 'lat', 40, 12);
  const room = (x: number, w: number, o: number) => <g><rect x={x} y={top} width={w} height={250} fill="#2f2a31" stroke={M.iron} strokeWidth={6} /><path d={`M ${x} ${top + 60} H ${x + w}`} stroke="#3c363e" strokeWidth={5} /><rect x={x + w - 4} y={FY - 140} width={lerp(16, 60, 0)} height={140} rx={3} fill={M.wood} stroke={M.woodLo} strokeWidth={4} transform={`translate(${x + w},0) scale(${lerp(1, 0.15, o)},1) translate(${-x - w},0)`} opacity={lerp(1, 0.6, o)} /></g>;
  const TX = 110, TW = 1290, TY = 250, TH = 290, kx = TW / V.heart.ms, base = TY + 214;
  const tr = V.heart.trace, pts = tr.map((v, i) => `${i ? 'L' : 'M'} ${(TX + i * V.heart.step * kx).toFixed(1)} ${(base - v * 140).toFixed(1)}`).slice(0, Math.max(2, Math.round(tr.length * lin(S, 'win', 60)))).join(' ');
  const w0 = V.heart.windows, slide = io(S, 'm240', 60, 6);
  const frameX = lerp(w0[0][0], w0[1][0], slide), cut = ez(S, 'm240', 14, 78), ov = io(S, 'ov', 34);
  const seen = S.on('win');
  return <>
    <H>Nothing is instant</H>
    <Svg>
      <rect x={110} y={FY} width={1650} height={16} fill={M.floor} />
      {room(r1.x, r1.w, doorOpen)}{room(r2.x, r2.w, exit)}
      {Array.from({length: L.a}, (_, j) => <Chair key={j} x={seat1(j)} y={FY - 6} />)}{Array.from({length: L.b}, (_, j) => <Chair key={j} x={seat2(j)} y={FY - 6} />)}
      {/* room one: a window of three samples that moves along by one each tick */}
      {Array.from({length: L.b + L.a - 1}, (_, n) => { const a = inAt(n); if (S.f < a) return null; const seat = n - Math.max(0, Math.min(emitted, L.b - 1)); if (n < L.a && n < emitted && emitted < L.b + 1 && seat < 0) return null; if (seat < 0 || seat >= L.a) return null; const dur = n < L.a ? walk : per, u = clamp01((S.f - a) / dur); return <Num key={n} n={n} c={M.gold} x={lerp(150, seat1(Math.min(seat, L.a - 1)), u)} y={FY - 4 - (u >= 1 ? 22 : 0)} walk={u < 1} f={S.f} />; })}
      {/* room two: the first filter's results, teal */}
      {Array.from({length: emitted}, (_, n) => { const a = t16 + n * per, dur = n === 0 ? 36 : 14, u = clamp01((S.f - a) / dur); const leave = n === 0 ? out0 : 0; return <Num key={n} n={n} c={M.teal} x={leave > 0 ? lerp(seat2(0), r2.x + r2.w + 70, leave) : lerp(seat1(0) + (n === 0 ? 0 : 120), seat2(n), u)} y={FY - 4 - (u >= 1 && leave === 0 ? 22 : 0)} walk={u < 1 || (leave > 0 && leave < 1)} f={S.f} />; })}
      <Tx x={r1.x + r1.w / 2} y={top + 42} s={30} c={C.gold}>{`${L.a} chairs`}</Tx><Tx x={r2.x + r2.w / 2} y={top + 42} s={30} c={C.teal}>{`${L.b} chairs`}</Tx>
      {/* the heartbeat, cut into windows of time */}
      {seen ? <g>
        <rect x={TX - 8} y={TY} width={TW + 16} height={TH} rx={10} fill="#161b27" stroke={C.line} strokeWidth={4} opacity={ez(S, 'win', 12)} />
        <path d={pts} fill="none" stroke={M.teal} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
        {S.on('m240') ? <g>
          <rect x={TX + frameX * kx} y={TY + 20} width={V.heart.minGap * kx} height={TH - 62} rx={6} fill={rgba(M.gold, 0.12)} stroke={M.gold} strokeWidth={6} opacity={ez(S, 'm240', 12)} />
          <Tx x={TX + (frameX + 58) * kx} y={TY + 62} s={30} c={C.gold} o={ez(S, 'm240', 12)}>{`${V.heart.minGap} ms`}</Tx>
          {cut > 0 ? <g opacity={cut}><path d={`M ${TX + V.heart.cut * kx} ${TY + 12} V ${TY + TH - 34}`} stroke={C.red} strokeWidth={9} strokeDasharray="16 10" /></g> : null}
          {ov > 0 ? <g opacity={ov}><rect x={TX + lerp(frameX, V.heart.caught[0], ov) * kx} y={TY + 44} width={V.heart.minGap * kx} height={TH - 60} rx={6} fill={rgba(M.teal, 0.16)} stroke={M.tealHi} strokeWidth={6} /></g> : null}
        </g> : null}
      </g> : null}
    </Svg>
    {!seen ? <><Lab x={r1.x} y={top - 76} s={32} wt={700} o={ez(S, 'two', 12)}>{`filter of ${L.a} → wait for ${L.waitA} more`}</Lab><Lab x={r2.x + 340} y={top - 76} s={32} wt={700} c={C.teal} o={ez(S, 'f16', 12, 10)}>{`filter of ${L.b} → wait for ${L.waitB} more`}</Lab></> : null}
    <Term x={110} y={262} at="lat" word="latency" def="how long after it goes in does it come out?" out={S.at('win', -14)} />
    {seen ? <><Lab x={1440} y={258} w={390} s={29} wt={700} o={ez(S, 'm240', 12)}>{`${V.heart.bpm} beats a minute at most: at least `}<span style={{color: C.gold}}>{`${V.heart.minGap} ms`}</span> apart</Lab><Lab x={1440} y={382} w={390} s={29} c={C.red} wt={700} o={cut * (1 - ov * 0.5)}>this beat falls on the edge</Lab><Lab x={1440} y={466} w={390} s={29} c={C.teal} wt={700} o={ov}>an overlapping window catches it whole</Lab><Lab x={110} y={548} s={25} c={C.dim} o={ez(S, 'win', 12)}>drawn, not recorded</Lab></> : null}
    <MillPlan lit="processor" y={lerp(850, 640, 0)} o={1 - up} />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0606 and S0607: the rooms from above
const CELL = 104, FX = 130, FY0 = 300;
/** Three floor squares and sixteen, with a clock over the exit. fill = [in the first room, in the second]. */
const Floor: React.FC<{fill: [number, number]; clock: string; hot?: number; door?: number; pop?: number; oA?: number; oB?: number}> = ({fill, clock, hot = 0, door = 0, pop = 0, oA = 1, oB = 1}) => {
  const A = V.latency.a, B = V.latency.b, bx = FX + A * CELL + 130, cols = B / 2, rx = bx + cols * CELL;
  const sq = (x: number, y: number, on: boolean, c: string, k: string, last: boolean) => <g key={k}><rect x={x + 5} y={y + 5} width={CELL - 10} height={CELL - 10} rx={8} fill="#222838" stroke={M.iron} strokeWidth={3} />{on ? <g transform={`translate(${x + CELL / 2},${y + CELL / 2}) scale(${last ? 1 + 0.18 * pop : 1})`}><circle r={35} fill={M.woodHi} stroke={M.woodLo} strokeWidth={4} /><circle r={26} fill={c} />{[9, 16, 22].map(r => <circle key={r} r={r} fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth={2.5} />)}<circle r={5} fill={M.woodLo} /></g> : null}</g>;
  return <g>
    <g opacity={oA}><rect x={FX - 14} y={FY0 + CELL / 2 - 14} width={A * CELL + 28} height={CELL + 28} rx={10} fill="#191e2b" stroke={M.ironHi} strokeWidth={6} />{Array.from({length: A}, (_, i) => sq(FX + i * CELL, FY0 + CELL / 2, i < fill[0], M.gold, 'a' + i, i === fill[0] - 1))}<Tx x={FX + A * CELL / 2} y={FY0 + CELL / 2 - 34} s={34} c={C.gold}>{`filter of ${A}`}</Tx></g>
    <g opacity={oA}><Head x={FX - 52} y={FY0 + CELL} a={0} s={22} /></g>
    <path d={`M ${FX + A * CELL + 24} ${FY0 + CELL} H ${bx - 40}`} stroke={M.teal} strokeWidth={8} strokeDasharray="14 10" opacity={oB} /><Head x={bx - 34} y={FY0 + CELL} a={0} s={22} c={M.teal} o={oB} />
    <g opacity={oB}><rect x={bx - 14} y={FY0 - 14} width={cols * CELL + 28} height={2 * CELL + 28} rx={10} fill="#191e2b" stroke={M.ironHi} strokeWidth={6} />{Array.from({length: B}, (_, i) => sq(bx + (i % cols) * CELL, FY0 + Math.floor(i / cols) * CELL, i < fill[1], M.teal, 'b' + i, i === fill[1] - 1))}<Tx x={bx + cols * CELL / 2} y={FY0 - 34} s={34} c={C.teal}>{`filter of ${B}`}</Tx></g>
    {/* the exit and its clock */}
    <rect x={rx + 8} y={FY0 + CELL - 52} width={16} height={104} fill={M.wood} stroke={M.woodLo} strokeWidth={3} transform={`translate(0,${-98 * door})`} />
    {door > 0 ? <Head x={rx + 48} y={FY0 + CELL + 30} a={0} s={22 * door} c={M.tealHi} /> : null}
    <g transform={`translate(${rx + 190},${FY0 + 84})`}><circle r={112} fill={M.linen} stroke={hot ? mix(M.wood, M.gold, hot) : M.wood} strokeWidth={14} />{Array.from({length: 12}, (_, i) => <rect key={i} x={-3} y={-96} width={6} height={14} fill={M.inkDim} transform={`rotate(${i * 30})`} />)}<Tx x={0} y={-22} s={32} c={M.inkDim}>tick</Tx><Tx x={0} y={50} s={80} mono c={hot ? M.red : M.ink}>{clock}</Tx></g>
  </g>;
};
export const S0606: React.FC = () => {
  const S = useS();
  return <>
    <H>How late is sample zero?</H>
    <Svg><Floor fill={[0, 0]} clock="?" oA={1} oB={1} />
      {S.on('a') ? <rect x={FX - 14} y={FY0 + CELL / 2 - 14} width={V.latency.a * CELL + 28} height={CELL + 28} rx={10} fill="none" stroke={M.goldHi} strokeWidth={9} opacity={pulse(S, 'a', 30)} /> : null}
      {S.on('b') ? <rect x={FX + V.latency.a * CELL + 116} y={FY0 - 14} width={V.latency.b / 2 * CELL + 28} height={2 * CELL + 28} rx={10} fill="none" stroke={M.tealHi} strokeWidth={9} opacity={pulse(S, 'b', 30)} /> : null}
    </Svg>
    <Lab x={130} y={640} s={38} wt={700} o={ez(S, 'tick', 12)}>one new sample each tick</Lab>
    <Lab x={130} y={706} s={38} wt={700} o={ez(S, 'tick', 12, 50)}>sample 0 arrives at tick 0</Lab>
    <Lab x={130} y={772} s={38} wt={700} o={ez(S, 'a', 12)}><span style={{color: C.gold}}>{`filter of ${V.latency.a}`}</span><span style={{opacity: ez(S, 'b', 12)}}>, then <span style={{color: C.teal}}>{`filter of ${V.latency.b}`}</span></span></Lab>
    <Lab x={130} y={868} s={40} wt={800} c={C.gold} o={ez(S, 'b', 12, 50)}>When does the first result come out?</Lab>
    <Ring x={1330} y={760} r={84} />
    <MillPlan lit="processor" />
    <Illus x={1640} y={170} />
  </>;
};
export const S0607: React.FC = () => {
  const S = useS();
  const L = V.latency;
  // ticks 0 to 2 run under "Two for the first filter", 3 to 17 under "fifteen more"
  const t1 = S.at('two'), t2 = S.at('fif'), pa = 12, pb = 5;
  const tick = S.f < t1 ? -1 : S.f < t2 ? Math.min(L.waitA, Math.floor((S.f - t1) / pa)) : Math.min(L.tick, L.waitA + Math.floor((S.f - t2) / pb));
  const fill: [number, number] = tick < 0 ? [0, 0] : [L.fill[tick][0], L.fill[tick][1]];
  const phase = S.f < t1 ? 0 : S.f < t2 ? ((S.f - t1) % pa) / pa : ((S.f - t2) % pb) / pb;
  const doneAt = t2 + (L.tick - L.waitA) * pb, door = tick >= L.tick ? clamp01((S.f - doneAt) / 14) : 0;
  const cart = ez(S, 'st', 14), N = V.cart.track.length, go = S.on('st') ? clamp01((S.f - S.at('st')) / (S.dur - 14 - S.at('st'))) : 0, at = Math.min(N - 1, Math.round(go * (N - 1) * 0.98));
  const CX0 = 900, CW = 600, TY = 606, LH = 128, amp = 40;
  const px = (i: number) => CX0 + i / (N - 1) * CW, line = (a: number[], k: number, n = N) => a.slice(0, Math.max(2, n)).map((v, i) => `${i ? 'L' : 'M'} ${px(i).toFixed(1)} ${(TY + k * LH + 78 - v * amp).toFixed(1)}`).join(' ');
  return <>
    <H>Seventeen</H>
    <Svg>
      <Floor fill={fill} clock={String(Math.max(0, tick))} hot={tick >= L.tick ? 1 : 0} door={door} pop={tick >= 0 && tick < L.tick ? Math.sin(Math.PI * phase) : 0} />
      {/* a toy cart steering by a delayed reading: one lane for each length of corridor */}
      {cart > 0 ? <g opacity={cart}>{V.cart.delays.map((d, k) => { const r = V.cart.runs[k], y = TY + k * LH, v = r[at], w = r[Math.max(0, at - 3)], ang = Math.atan2(-(v - w) * amp, 3 / (N - 1) * CW) * 180 / Math.PI; return <g key={d}>
        <rect x={CX0 - 10} y={y} width={CW + 20} height={LH - 12} rx={8} fill="#1a2030" stroke={C.line} strokeWidth={3} />
        <path d={line(V.cart.track, k)} fill="none" stroke={M.linen} strokeWidth={10} strokeLinejoin="round" opacity={0.85} />
        <path d={line(r, k, at + 1)} fill="none" stroke={[M.teal, M.gold, M.red][k]} strokeWidth={5} strokeDasharray="12 7" />
        <g transform={`translate(${px(at)},${y + 78 - v * amp}) rotate(${ang})`}><rect x={-24} y={-15} width={48} height={30} rx={7} fill={[M.teal, M.gold, M.red][k]} stroke={M.ink} strokeWidth={3} />{[-13, 13].map(a => [-18, 18].map(b => <rect key={`${a}${b}`} x={a - 8} y={b - 4} width={16} height={8} rx={2} fill={M.ink} />))}<rect x={8} y={-9} width={9} height={18} rx={2} fill={M.linen} /></g>
        {Array.from({length: k + 1}, (_, j) => <rect key={j} x={CX0 - 60 - j * 40} y={y + 42} width={32} height={32} rx={5} fill="none" stroke={[M.teal, M.gold, M.red][k]} strokeWidth={5} />)}
      </g>; })}</g> : null}
    </Svg>
    <Slip x={120} y={610} w={560} s={38} at="two" lines={[{t: <>{`${L.waitA}`}<span style={{opacity: ez(S, 'fif', 8)}}>{` + ${L.waitB}`}</span><span style={{opacity: door}}>{` = ${L.tick} ticks`}</span></>, big: true}, {t: `÷ ${n0(L.rate)} a second`, at: 'hz', d: 20}, {t: `= ${L.ms} ms`, at: 'hz', d: 60, big: true, rule: true, c: M.red}]} />
    <Lab x={120} y={834} w={560} s={27} o={ez(S, 'ev', 14)}>each extra room, and the cart reacts later</Lab>
    <Lab x={640} y={946} w={250} s={22} c={C.dim} o={0}>for example</Lab>
    <MillPlan lit="processor" />
    <Illus x={1640} y={170} />
  </>;
};
