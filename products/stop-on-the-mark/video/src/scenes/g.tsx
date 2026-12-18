// What goes wrong (S0601 to S0604) and the close (S0701): the crash off the end of the table (Matter.js, baked),
// the late edge and the stack built from the bottom, the bridge in slow motion, the ladder of points, and the last run.
import React from 'react';
import {random} from 'remotion';
import {starburst} from '@remotion/effects/starburst';
import {C, FONT, MONO, H, Svg, rgba, useS, T} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Loco, Track, BufferStop, Layout, Semaphore, RX, ride, view, toScreen, clamp01, lerp, smooth, mix} from '../rail';
import {Controller, Chip} from '../parts';
import {Pane, Code, ez, since, SLabel, warp, profAt} from '../motifs';
import {bakeMatter, snapAt, Matter, type Snap} from '../lib3d';
import {CR, LOCO_BOX, WAGON_BOX, BUFFER_BOX, startLayout, buildCrash} from '../crash.mjs';
import {Wagon} from './f';
import {HBridge, HB, Flow} from './d';

const PF = V.profiles;

// ================================================================ S0601 Off the end of the table
// The sketch types out; -20 reads as 65,516; R2 jumps to 100% and R1, with three loaded wagons, races down the siding
// into the buffer stop. From the impact a baked Matter.js run takes over (crash.mjs). Physics for looks only.
const CODE1 = 'int16_t out = -20;';
const CODE2a = 'pwm_set((uint16_t)out);';
const CODE2b = ' // 65,516 → clipped to 100%';
const BAKE_FRAMES = 330;
let CRASH: Snap[] | null = null;
const crash = () => CRASH ??= bakeMatter(BAKE_FRAMES, (e) => buildCrash(Matter, e, random), 4);
const LAYOUT0 = startLayout();
const Crate: React.FC<{s: number}> = ({s}) => <g>
  <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={2} fill="#9a7346" stroke="#5a4028" strokeWidth={2} />
  <path d={`M ${-s / 2 + 3} ${-s / 2 + 3} L ${s / 2 - 3} ${s / 2 - 3} M ${s / 2 - 3} ${-s / 2 + 3} L ${-s / 2 + 3} ${s / 2 - 3}`} stroke="#5a4028" strokeWidth={2} />
</g>;
const Barrel: React.FC<{r: number}> = ({r}) => <g>
  <circle r={r} fill="#7a5032" stroke="#3a2414" strokeWidth={2} />
  <circle r={r * 0.62} fill="none" stroke="#b9c0c6" strokeWidth={2.5} /><circle r={r * 0.2} fill="#3a2414" />
</g>;
const Lump: React.FC<{r: number}> = ({r}) => {
  const pts = Array.from({length: 5}, (_, i) => { const a = i * 2 * Math.PI / 5; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ');
  return <polygon points={pts} fill="#1c1d1f" stroke="#3a3c40" strokeWidth={1.5} />;
};
export const S0601: React.FC = () => {
  const S = useS();
  const {RY, TE, BS, LS, WS} = CR;
  // the code types out: line one at {cmd}, the call at {neg}, its comment at {huge}
  const n1 = S.on('cmd') ? since(S, 'cmd') * 0.9 : 0;
  const n2 = S.on('neg', 6) ? since(S, 'neg', 6) * 1.0 : 0;
  const n3 = S.on('huge') ? since(S, 'huge') * 1.2 : 0;
  const line2 = CODE2a.slice(0, Math.floor(n2)) + (n2 >= CODE2a.length ? CODE2b.slice(0, Math.floor(n3)) : '');
  // the value: -20, then (at {huge}) the same bits read as unsigned, 65,516
  const flip = S.on('huge') ? smooth(clamp01(since(S, 'huge') / 10)) : 0;
  const duty = S.on('huge', 4) ? 100 * smooth(clamp01(since(S, 'huge', 4) / 5)) : 0;
  // the race: full power from rest, timed to reach the buffer stop at {fly}
  const f0 = S.at('huge', 4), f1 = S.at('fly');
  const tau = V.pid.plant.tau_s, Tf = Math.max(0.5, (f1 - f0) / 30);
  const D = 638;                                                  // from the start (front at 760) to the buffer stop
  const vmax = D / (Tf - tau * (1 - Math.exp(-Tf / tau)));
  const t = Math.max(0, Math.min(S.f - f0, f1 - f0) / 30);
  const run = vmax * (t - tau * (1 - Math.exp(-t / tau)));
  const shift = run - D;                                            // 0 at the impact; negative before it
  const crashed = S.f >= f1;
  const snap = crashed ? snapAt(crash(), S.f - f1) : null;
  // where each body is drawn: the bake after the impact, the start layout shifted along the siding before it
  const pose = (i: number) => snap ? snap[i] : {x: (LAYOUT0[i][1] as number) + (i === 4 ? 0 : shift), y: LAYOUT0[i][2] as number, a: 0};
  const wheel = (run + (crashed ? (S.f - f1) * 16 : 0)) / LS;         // the motor never stops: no emergency stop
  return <>
    <H>Off the end of the table</H>
    <Svg>
      {/* the table: baize top, its front edge, and its right-hand end (no leg: it would run behind R2 and the progress bar) */}
      <rect x={-20} y={RY - 96} width={TE + 20} height={126} fill={C.baize} />
      <rect x={-20} y={RY + 30} width={TE + 20} height={40} fill={C.wood} /><rect x={-20} y={RY + 30} width={TE + 20} height={6} fill={C.woodHi} />
      <rect x={TE - 4} y={RY - 96} width={8} height={166} fill="#2a1e15" />
      <Track x1={-20} x2={BS + 74} y={RY} s={0.8} />
      {/* the buffer stop */}
      {(() => { const p = pose(4); return <g transform={`translate(${p.x},${p.y}) rotate(${p.a * 180 / Math.PI})`}><BufferStop x={-BUFFER_BOX[0] / 2} y={BUFFER_BOX[1] / 2 - 2} s={1.2} dent={crashed ? 1 : 0} /></g>; })()}
      {/* three wagons */}
      {[1, 2, 3].map(i => { const p = pose(i); return <g key={i} transform={`translate(${p.x},${p.y}) rotate(${p.a * 180 / Math.PI})`}>
        <Wagon x={-WAGON_BOX[0] / 2} y={WAGON_BOX[1] / 2} s={WS} k={-1} lit={0} />
      </g>; })}
      {/* R1 */}
      {(() => { const p = pose(0); return <g transform={`translate(${p.x},${p.y}) rotate(${p.a * 180 / Math.PI})`}>
        <Loco x={LOCO_BOX[0] / 2} y={LOCO_BOX[1] / 2} s={LS} dist={wheel} shadow={!crashed} />
      </g>; })()}
      {/* the loads, in front */}
      {LAYOUT0.map((L, i) => {
        if (i < 5) return null;
        const p = pose(i); const sz = L[3] as number;
        return <g key={i} transform={`translate(${p.x},${p.y}) rotate(${p.a * 180 / Math.PI})`}>
          {L[0] === 'crate' ? <Crate s={sz} /> : L[0] === 'barrel' ? <Barrel r={sz} /> : <Lump r={sz} />}
        </g>;
      })}
    </Svg>
    <Code x={120} y={236} w={1000} at="cmd" title="sketch" s={28} lines={[{t: CODE1, n: n1}, {t: line2 || ' '}]} />
    {/* the value tile: -20, rolling over to 65,516 */}
    {S.on('neg') ? <div style={{position: 'absolute', left: 1180, top: 236, width: 340, height: 132, borderRadius: 14, background: 'rgba(10,12,14,0.9)', border: `2px solid ${rgba(C.red, 0.6)}`, opacity: S.lin('neg', 10)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 8, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim, whiteSpace: 'nowrap'}}>{flip < 0.5 ? 'out, signed' : 'the same bits, unsigned'}</div>
      <div style={{position: 'absolute', left: 10, right: 10, top: 44, height: 72, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 6 - 72 * flip, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.red}}>{V.negative.signed < 0 ? '−' : ''}{Math.abs(V.negative.signed)}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 78 - 72 * flip, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.red}}>{V.negative.unsigned.toLocaleString('en-US')}</div>
      </div>
    </div> : null}
    <Pane at="estop" x={120} y={880} s={30} c={C.amber}><span style={{whiteSpace: 'nowrap'}}><i>no emergency stop unless you build one</i></span></Pane>
    <Controller duty={duty} />
    <Illus x={1180} y={400} />
  </>;
};

// ================================================================ S0602 A late edge
// The processor's timeline: neat PWM pulses with their edges on time. A debug interrupt drops in; one falling edge is
// pushed late; the FET under the table turns orange, then black, with a curl of smoke. Then the camera pulls down to a
// stack of three blocks, built from the bottom.
const TLN = {x0: 160, x1: 1760, hi: 420, lo: 540, P: 160, w: 80, late: 5};
const STACK = [
  {t: 'drive and protection', y: 770},
  {t: 'PID', y: 625},
  {t: 'motion profile', y: 480},
];
export const S0602: React.FC = () => {
  const S = useS();
  const draw = clamp01(since(S, 't0', 10) / 40);
  const drop = S.on('debug') ? smooth(clamp01(since(S, 'debug') / 14)) : 0;
  const late = S.on('debug', 14) ? smooth(clamp01(since(S, 'debug', 14) / 10)) : 0;
  const heat = S.on('debug', 26) ? clamp01(since(S, 'debug', 26) / 26) : 0;
  const burnt = S.on('debug', 56) ? clamp01(since(S, 'debug', 56) / 24) : 0;
  const smoke = S.on('debug', 66) ? clamp01(since(S, 'debug', 66) / 60) : 0;
  const pan = S.on('bottom') ? smooth(clamp01(since(S, 'bottom') / 36)) : 0;
  // the pulse train as one path; pulse `late` keeps its falling edge until the end of the interrupt block
  const blk = {a: TLN.x0 + TLN.late * TLN.P + 50, b: TLN.x0 + TLN.late * TLN.P + 150};
  let d = `M ${TLN.x0 - 40} ${TLN.lo}`;
  for (let k = 0; k * TLN.P + TLN.x0 < TLN.x1; k++) {
    const r = TLN.x0 + k * TLN.P;
    const f = r + TLN.w + (k === TLN.late ? (blk.b + 4 - r - TLN.w) * late : 0);
    d += ` H ${r} V ${TLN.hi} H ${f} V ${TLN.lo}`;
  }
  d += ` H ${TLN.x1 + 40}`;
  const lateR = TLN.x0 + TLN.late * TLN.P;
  // the block stack: the bottom one built brick by brick, checked, then the other two lowered on
  const bricks = S.on('bottom', 36) ? clamp01(since(S, 'bottom', 36) / Math.max(12, S.at('lowest') - S.at('bottom', 42))) : 0;
  const tick = S.on('lowest') ? ez(S, 'lowest', 12) : 0;
  const lower = (i: number) => i === 0 ? 1 : S.on('lowest', i === 1 ? 16 : 46) ? smooth(clamp01(since(S, 'lowest', i === 1 ? 16 : 46) / 22)) : 0;
  const SX = 600, SW = 720, SH = 130;
  return <>
    <H>A late edge</H>
    <Svg>
      <g transform={`translate(0,${-1080 * pan})`} opacity={1 - clamp01(pan * 2.5)}>
        <text x={TLN.x0} y={TLN.hi - 40} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>PWM output, edge by edge</text>
        {/* where each edge should fall */}
        {Array.from({length: 10}, (_, k) => [TLN.x0 + k * TLN.P, TLN.x0 + k * TLN.P + TLN.w]).flat().filter(x => x < TLN.x1).map(x => <line key={x} x1={x} x2={x} y1={TLN.lo + 14} y2={TLN.lo + 34} stroke={C.dim} strokeWidth={2} opacity={draw} />)}
        <path d={d} fill="none" stroke={C.out} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
        {late > 0 ? <g opacity={late}>
          <rect x={lateR} y={TLN.hi} width={blk.b + 4 - lateR} height={TLN.lo - TLN.hi} fill={rgba(C.red, 0.22)} />
          <line x1={lateR + TLN.w} x2={lateR + TLN.w} y1={TLN.hi} y2={TLN.lo + 34} stroke={C.text} strokeWidth={2.5} strokeDasharray="6 6" />
          <SLabel x={(lateR + TLN.w + blk.b) / 2 + 2} y={TLN.lo + 70} t="late" s={26} c={C.red} />
        </g> : null}
        {/* the debug interrupt drops into the timeline */}
        {drop > 0 ? <g transform={`translate(0,${-260 * (1 - drop)})`} opacity={clamp01(drop * 2)}>
          <rect x={blk.a} y={TLN.hi - 18} width={blk.b - blk.a} height={TLN.lo - TLN.hi + 36} rx={8} fill="#5a5f66" stroke="#8a9096" strokeWidth={2} opacity={0.92} />
          <SLabel x={(blk.a + blk.b) / 2} y={TLN.hi - 36} t="debug interrupt" s={26} c={C.text} />
        </g> : null}
        {/* the table and the FET under it */}
        <rect x={0} y={660} width={1920} height={50} fill={C.baize} />
        <rect x={0} y={710} width={1920} height={36} fill={C.wood} /><rect x={0} y={710} width={1920} height={6} fill={C.woodHi} />
        <path d={`M ${TLN.x1 + 40} ${TLN.lo} H ${TLN.x1 + 80} V 640 M ${TLN.x1 + 80} 760 V 800 H 1450`} fill="none" stroke={C.steel} strokeWidth={3} />
        <Chip x={1270} y={760} w={180} h={110} label="FET" heat={heat} burnt={burnt} />
        {smoke > 0 ? <path d={`M 1360 756 c -20 -30 20 -50 0 -80 c -20 -30 20 -50 0 -80 c -20 -30 20 -50 0 -80`} fill="none" stroke="#9a9ea3" strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - smoke} opacity={0.75} /> : null}
      </g>
      {/* the stack, below */}
      <g transform={`translate(0,${1080 * (1 - pan)})`} opacity={clamp01(pan * 2.5 - 1.2)}>
        {STACK.map((b, i) => {
          const y = i === 0 ? b.y : lerp(-200, b.y, lower(i));
          if (i > 0 && lower(i) <= 0) return null;
          return <g key={i}>
            {i > 0 && lower(i) < 1 ? <line x1={SX + SW / 2} x2={SX + SW / 2} y1={-400} y2={y} stroke="#8a9096" strokeWidth={3} /> : null}
            {i === 0 ? Array.from({length: 6}, (_, k) => {
              const o = clamp01(bricks * 6 - k);
              const bx = SX + (k % 3) * (SW / 3), by = y + (k < 3 ? SH / 2 : 0);
              return o > 0 ? <rect key={k} x={bx + 3} y={by + 3 - 16 * (1 - o)} width={SW / 3 - 6} height={SH / 2 - 6} rx={6} fill={mix('#2a3a44', '#3f6a7a', 0.6)} stroke="#6fa0b0" strokeWidth={2} opacity={o} /> : null;
            }) : <rect x={SX} y={y} width={SW} height={SH} rx={10} fill={i === 1 ? '#3a3350' : '#33402e'} stroke={i === 1 ? C.D : C.out} strokeWidth={3} />}
            {(i > 0 || bricks >= 1) ? <text x={SX + SW / 2} y={y + SH / 2 + 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.text}>{b.t}</text> : null}
          </g>;
        })}
        {tick > 0 ? <g opacity={tick}>
          <path d={`M ${SX + SW + 40} ${STACK[0].y + 66} l 22 24 l 44 -52`} fill="none" stroke={C.out} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tick} />
          <SLabel x={SX + SW + 170} y={STACK[0].y + 140} t="checked first" s={26} c={C.out} />
        </g> : null}
      </g>
    </Svg>
    <Pane at="team" out="bottom" x={120} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}>one team: a FET blown, because a debug interrupt was still on during motor control</span></Pane>
    <Pane at="bottom" x={120} y={236} s={30}><span style={{whiteSpace: 'nowrap'}}>build from the <b style={{color: C.out}}>bottom</b> up</span></Pane>
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0603 Nothing is instant
// The H from S3-3 in slow motion with a microsecond clock. The top-left switch is still letting go when the bottom-left
// closes: a straight red path from supply to ground. Replayed with a pause between the two: no path. Then a brush on a
// commutator bounces, and every bounce throws off a crackle mark.
const COMM = {x: 1380, y: 800, r: 92};
export const S0603: React.FC = () => {
  const S = useS();
  const fTop = S.at('top'), fBot = S.at('bot'), fShort = S.at('short'), fFix = S.at('fix');
  // first run: TL barely moves until it lets go (just before {fix}); BL closes from {bot}, touching at {short}
  let tl = 1, bl = 0;
  if (S.f < fFix) {
    tl = S.f < fTop ? 1 : S.f < fFix - 14 ? 1 - 0.1 * smooth(clamp01((S.f - fTop) / (fFix - 14 - fTop))) : 0.9 * (1 - clamp01((S.f - fFix + 14) / 10));
    bl = S.f < fBot ? 0 : smooth(clamp01((S.f - fBot) / Math.max(1, fShort - fBot)));
  } else {
    // the replay: reset, TL opens fully, a pause, then BL closes
    const k = S.f - fFix;
    tl = k < 8 ? 1 : 1 - smooth(clamp01((k - 8) / 18));
    bl = k < 46 ? 0 : smooth(clamp01((k - 46) / 16));
  }
  const both = tl > 0.85 && bl > 0.85;
  const replay = S.f >= fFix;
  const fwd = tl > 0.85 && !replay ? 1 : 0;
  // the clock: microseconds, counted from {top} (and again from {fix}); illustration
  const us = replay ? (S.f - fFix) / 30 * 0.25 : S.on('top') ? (S.f - fTop) / 30 * 0.25 : 0;
  // brush and commutator
  const bOn = S.on('brush');
  const bk = since(S, 'brush');
  const BP = 7;                                                   // frames a bounce
  const bn = Math.floor(Math.max(0, bk) / BP), bf = (Math.max(0, bk) % BP) / BP;
  const bounce = bOn ? (5 + 12 * random(`b${bn}`)) * Math.sin(Math.PI * bf) : 0;
  const rot = bOn ? bk * 9 : 0;
  const sparks = bOn ? Array.from({length: 4}, (_, j) => bn - j).filter(n => n >= 0).map(n => {
    const age = (bk - n * BP) / 22;
    const a = (-150 + 120 * random(`a${n}`)) * Math.PI / 180;
    const dist = 30 + 80 * age;
    return {n, age, x: COMM.x + Math.cos(a) * dist, y: COMM.y - COMM.r - 8 + Math.sin(a) * dist};
  }).filter(p => p.age < 1) : [];
  return <>
    <H>Nothing is instant</H>
    <Svg>
      <HBridge sw={{tl, tr: 0, bl, br: replay ? 0 : 1}}>
        <Flow pts={[[HB.m, HB.top], [HB.l, HB.top], [HB.l, HB.mid], [HB.m - 60, HB.mid]]} phase={S.f * 4} o={fwd} />
        <Flow pts={[[HB.m + 60, HB.mid], [HB.r, HB.mid], [HB.r, HB.bot], [HB.m, HB.bot]]} phase={S.f * 4} o={fwd} />
        {both ? <g>
          <path d={`M ${HB.m} ${HB.top - 46} V ${HB.top} H ${HB.l} V ${HB.bot} H ${HB.m} V ${HB.bot + 40}`} fill="none" stroke={rgba(C.red, 0.35)} strokeWidth={26} strokeLinejoin="round" />
          <path d={`M ${HB.m} ${HB.top - 46} V ${HB.top} H ${HB.l} V ${HB.bot} H ${HB.m} V ${HB.bot + 40}`} fill="none" stroke="#ff5a6e" strokeWidth={10} strokeLinejoin="round" />
        </g> : null}
      </HBridge>
      {S.on('short') && !replay ? <SLabel x={HB.l - 30} y={HB.mid + 10} t="short!" s={28} c={C.red} anchor="end" o={ez(S, 'short', 8)} /> : null}
      {replay && S.f - fFix >= 26 && S.f - fFix < 46 ? <SLabel x={HB.l - 30} y={HB.mid + 10} t="pause" s={28} c={C.out} anchor="end" /> : null}
      {replay ? <SLabel x={HB.m} y={HB.bot + 140} t="replay: a short pause between the two" s={26} c={C.out} o={ez(S, 'fix', 10)} /> : null}
      {/* the clock */}
      {S.on('top') ? <g opacity={ez(S, 'top', 10)}>
        <rect x={724} y={360} width={190} height={96} rx={12} fill="rgba(10,12,14,0.9)" stroke={rgba(C.steel, 0.5)} strokeWidth={2} />
        <text x={819} y={412} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={C.lamp}>{us.toFixed(2)}</text>
        <text x={819} y={444} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>µs, slowed</text>
      </g> : null}
      {/* the brush on its commutator */}
      {bOn ? <g opacity={ez(S, 'brush', 12)}>
        <g transform={`translate(${COMM.x},${COMM.y}) rotate(${rot})`}>
          {[0, 1, 2].map(k => <path key={k} d={`M 0 0 L ${Math.cos(k * 2.0944) * COMM.r} ${Math.sin(k * 2.0944) * COMM.r} A ${COMM.r} ${COMM.r} 0 0 1 ${Math.cos(k * 2.0944 + 1.95) * COMM.r} ${Math.sin(k * 2.0944 + 1.95) * COMM.r} Z`} fill={C.copper} stroke="#5a3a22" strokeWidth={3} />)}
          <circle r={18} fill="#b9c0c6" />
        </g>
        <g transform={`translate(0,${-bounce})`}>
          <rect x={COMM.x - 34} y={COMM.y - COMM.r - 86} width={68} height={86} rx={6} fill="#2b2b2b" stroke="#555" strokeWidth={2} />
          <path d={`M ${COMM.x} ${COMM.y - COMM.r - 86} v -14 l 16 8 l -32 10 l 32 10 l -32 10 l 16 8 v ${-20 + bounce}`} fill="none" stroke="#b9c0c6" strokeWidth={4} />
        </g>
        <rect x={COMM.x - 60} y={COMM.y - COMM.r - 180} width={120} height={16} rx={4} fill="#4a5056" />
        {sparks.map(p => <path key={p.n} d={`M ${p.x - 8} ${p.y} l 6 -8 l 4 8 l 6 -8`} fill="none" stroke="#ffe27a" strokeWidth={3} strokeLinecap="round" opacity={1 - p.age} />)}
        <SLabel x={COMM.x} y={COMM.y + COMM.r + 56} t="carbon brush on the commutator" s={24} c={C.dim} />
      </g> : null}
    </Svg>
    <Pane at="fet" x={940} y={236} s={27}><span style={{whiteSpace: 'nowrap'}}>a FET takes time to switch</span></Pane>
    <Pane at="short" x={940} y={306} s={27}><span style={{whiteSpace: 'nowrap'}}>top and bottom on one side both on → supply shorted to ground{S.on('crow') ? <>: <b style={{color: C.red}}>crowbar</b></> : null}</span></Pane>
    <Pane at="brush" x={940} y={376} s={27}><span style={{whiteSpace: 'nowrap'}}>brushes make and break contact, all the time</span></Pane>
    <Illus x={1640} y={972} />
  </>;
};

// ================================================================ S0604 The ladder of points
// A ladder of seven points fans out from one line into eight sidings (plan view). Each goal flicks its point; R1 rolls
// through into the last siding. On the next line over, a servo-worked signal drops to clear and a ready-made motor
// rolls straight through.
const GOALS = ['torque', 'speed', 'accuracy', 'precision', 'cost', 'lifespan', 'control'];
const LD = {y: 360, x0: 330, dx: 100, dy: 62, x1: 1180, start: 100};
/** R1 seen from above: maroon body, black smokebox and chimney, brass dome, cab roof at the back. Front at +x. */
const PlanLoco: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => <g transform={`translate(${x},${y}) rotate(${a})`}>
  <rect x={-98} y={-19} width={96} height={38} rx={5} fill={C.maroon} stroke={C.maroonLo} strokeWidth={2} />
  <rect x={-98} y={-21} width={30} height={42} rx={4} fill="#2a2523" />
  <rect x={-22} y={-15} width={18} height={30} rx={3} fill="#232120" />
  <circle cx={-13} cy={0} r={7} fill="#111" />
  <circle cx={-44} cy={0} r={8} fill={C.brass} />
  <rect x={-2} y={-17} width={5} height={8} fill={C.beam} /><rect x={-2} y={9} width={5} height={8} fill={C.beam} />
</g>;
export const S0604: React.FC = () => {
  const S = useS();
  const fan = smooth(clamp01(since(S, 't0', 20) / 70));
  const P = (i: number): [number, number] => [LD.x0 + LD.dx * i, LD.y + LD.dy * i * fan];
  const sidY = (j: number) => LD.y + LD.dy * j * fan;
  const lastEnd: [number, number] = [LD.x0 + LD.dx * 7, sidY(7)];
  const flick = (i: number) => S.on(`g${i}`) ? smooth(clamp01(since(S, `g${i}`) / 6)) : 0;
  const lit = (i: number) => S.on(`g${i}`) ? ez(S, `g${i}`, 8) : 0;
  // the route to the last siding: main line, the whole ladder, then the siding
  const route: [number, number][] = [[LD.start, LD.y], P(0), lastEnd, [LD.x1 - 30, sidY(7)]];
  const segL = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
  const total = segL.reduce((a, b) => a + b, 0);
  const s0 = 120;
  const go = S.on('g6', 10) ? smooth(clamp01(since(S, 'g6', 10) / Math.max(20, S.at('many') - S.at('g6', 20)))) : 0;
  let s = s0 + (total - s0) * go, k = 0;
  while (k < segL.length - 1 && s > segL[k]) { s -= segL[k]; k++; }
  const A = route[k], B = route[k + 1], u = Math.min(1, s / segL[k]);
  const loc: [number, number] = [lerp(A[0], B[0], u), lerp(A[1], B[1], u)];
  const ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
  // next line over: the servo signal drops, the ready-made motor rolls through
  const arm = S.on('servo') ? -40 * smooth(clamp01(since(S, 'servo') / 10)) : 0;
  const roll = S.on('servo', 12) ? clamp01(since(S, 'servo', 12) / 90) : 0;
  const ladderDir = Math.atan2(LD.dy * fan, LD.dx) * 180 / Math.PI;
  const rail = (d: string, key: string | number) => <g key={key}><path d={d} fill="none" stroke="#1b2620" strokeWidth={20} strokeLinecap="round" /><path d={d} fill="none" stroke={C.steel} strokeWidth={5} strokeLinecap="round" /></g>;
  return <>
    <H>The ladder of points</H>
    <Svg>
      <rect x={70} y={300} width={1140} height={570} rx={18} fill={rgba(C.baize, 0.55)} stroke={rgba(C.steel, 0.35)} strokeWidth={2} />
      {rail(`M ${LD.start - 10} ${LD.y} H ${LD.x1}`, 'main')}
      {rail(`M ${P(0)[0]} ${P(0)[1]} L ${lastEnd[0]} ${lastEnd[1]} H ${LD.x1}`, 'ladder')}
      {Array.from({length: 6}, (_, j) => rail(`M ${P(j + 1)[0]} ${P(j + 1)[1]} H ${LD.x1}`, j))}
      {/* the points: blades flick from their old setting to the route's */}
      {GOALS.map((g, i) => {
        const p = P(i);
        // P0 starts set for the main line and flicks onto the ladder; P1..P6 start set into their sidings and flick
        // to the ladder: every blade swings from level to the ladder's angle
        const a = lerp(0, ladderDir, flick(i));
        return <g key={g}>
          <line x1={p[0]} y1={p[1]} x2={p[0] + Math.cos(a * Math.PI / 180) * 46} y2={p[1] + Math.sin(a * Math.PI / 180) * 46} stroke={mix(C.steel, C.brass, lit(i))} strokeWidth={9} strokeLinecap="round" />
          <circle cx={p[0]} cy={p[1]} r={9} fill={mix('#2a2e32', C.brass, lit(i))} stroke={C.steel} strokeWidth={2} />
          {fan > 0.5 ? <text x={p[0] - 20} y={p[1] + 44} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={28} fill={mix(C.dim, C.brass, lit(i))} opacity={clamp01((fan - 0.5) * 2)}>{g}</text> : null}
        </g>;
      })}
      <PlanLoco x={loc[0]} y={loc[1]} a={ang} />
      {/* the next line over, seen from the side */}
      {S.on('servo') ? <g opacity={ez(S, 'servo', 10)}>
        <rect x={1250} y={560} width={600} height={340} rx={16} fill="rgba(12,14,17,0.6)" stroke={rgba(C.steel, 0.35)} strokeWidth={2} />
        <text x={1270} y={598} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>the next line over</text>
        <rect x={1252} y={790} width={596} height={70} fill={C.baize} />
        <Track x1={1252} x2={1848} y={840} s={0.7} />
        <Semaphore x={1700} y={830} a={arm} s={0.6} />
        {(() => { const x = lerp(1264, 1940, roll); return <g>
          <Wagon x={x} y={840} s={0.75} k={-1} lit={0} />
          <rect x={x + 18} y={762} width={110} height={36} rx={5} fill="#1c1f22" stroke={C.brass} strokeWidth={2} />
          <text x={x + 73} y={788} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill={C.brass}>servo</text>
        </g>; })()}
      </g> : null}
    </Svg>
    <Pane at="many" x={1250} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}>many options <b style={{color: C.out}}>(good news)</b></span></Pane>
    <Pane at="many2" x={1250} y={306} s={28}><span style={{whiteSpace: 'nowrap'}}>many options <b style={{color: C.red}}>(bad news)</b></span></Pane>
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0701 On the mark
// The layout of S0-1, wide, with R2 driven by the loop. The five lines, then R1 on the S-curve (capped at 4 cm/s): it
// eases off, climbs the gradient at steady speed and slows onto R3. On the stop, starburst opens soft rays from the mark,
// once, and fades as the title returns. The dent in the buffer stop is still there.
const CLOSE = ['Pick the motor for the job.', 'Find home, count the stripes.', 'Push through a transistor, with its own supply.', 'Close the loop, and tune it patiently.', 'Plan a smooth shape of speed.'];
const CAM = {x: 2100, y: 613, k: 0.6};
export const S0701: React.FC = () => {
  const S = useS();
  const tEnd = PF.scurve_capped4.arrive_s as number;
  const t = S.on('go', 8) ? warp(S.f, [[S.at('go', 8), 0], [S.at('stops'), tEnd]]) : 0;
  const q = profAt('scurve4', t);
  const x = RX.start + (q.x / (PF.distance_cm as number)) * (RX.mark - RX.start);
  const rd = ride(x);
  const onSlope = x - 110 > RX.grade;
  const duty = S.on('go', 8) && t < tEnd ? Math.min(100, q.v * 10 / 2 + (onSlope ? 10 : 0) + 6 * Math.max(0, q.v > 0 ? 1 : 0)) : 0;
  const listOut = S.on('go') ? 1 - ez(S, 'go', 18) : 1;
  const burst = S.on('stops') ? Math.min(ez(S, 'stops', 12), 1 - clamp01(since(S, 'stops', 30) / 40)) : 0;
  const mk = toScreen([RX.mark, ride(RX.mark).y - 60], CAM.x, CAM.y, CAM.k);
  const BX = {x: 880, y: 100, w: 1040, h: 680};
  // the backdrop's slow glow (chrome.tsx), redrawn over the box; the scene's own frame stands in for the video's
  const gx = 50 + 4 * Math.sin(S.f / 30 / 23), gy = 18 + 3 * Math.cos(S.f / 30 / 29);
  const tIn = S.on('stops', 14) ? S.sp('stops', 14, {damping: 14, stiffness: 90}) : 0;
  return <>
    {/* the rays, under the layout, so they show only in the dark behind it, from a point behind the platform; the
        starburst's dark rays are the backdrop's own colour, and the backdrop's glow, vignette and a soft fall-off
        towards the box edges are laid back over them, so the box has no edges */}
    {burst > 0 ? <>
      <Fx x={BX.x} y={BX.y} w={BX.w} h={BX.h} effects={[starburst({rays: 18, colors: [mix(C.bg, '#ffd9a0', 0.6 * burst), mix(C.bg, C.bg, 0)], rotation: 8 + 0.12 * since(S, 'stops'), smoothness: 0.35, origin: [(mk[0] - BX.x) / BX.w, (mk[1] - BX.y) / BX.h]})]}>
        <div style={{position: 'absolute', inset: 0}} />
      </Fx>
      <div style={{position: 'absolute', left: BX.x, top: BX.y, width: BX.w, height: BX.h, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -BX.x, top: -BX.y, width: 1920, height: 1080}}>
          <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${mk[0]}px ${mk[1]}px, ${rgba(C.bg, 0)} 0px, ${rgba(C.bg, 0)} 140px, ${rgba(C.bg, 1)} 600px)`}} />
          <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1300px 900px at ${gx}% ${gy}%, ${rgba('#ffd9a0', 0.075)}, transparent 70%), radial-gradient(900px 600px at 50% 105%, ${rgba('#2e4a3b', 0.22)}, transparent 70%)`}} />
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.55) 100%)'}} />
        </div>
      </div>
    </> : null}
    <Svg>
      <g transform={view(CAM.x, CAM.y, CAM.k)}>
        <Layout lamp={1} lit={1} dent={1} />
      </g>
    </Svg>
    {/* R1, in front of the layout */}
    <Svg>
      <g transform={view(CAM.x, CAM.y, CAM.k)}>
        <Loco x={x} y={rd.y} rot={-rd.rot} dist={x - RX.start} />
      </g>
    </Svg>
    {listOut > 0 ? <div style={{position: 'absolute', left: 940, top: 150, opacity: listOut}}>
      {CLOSE.map((l, i) => S.on(`l${i}`) ? <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12, opacity: S.lin(`l${i}`, 10)}}>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.bg, background: C.brass, borderRadius: 999, width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span>
        <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.text, whiteSpace: 'nowrap', background: 'rgba(12,14,17,0.8)', borderRadius: 10, padding: '4px 14px'}}>{l}</span>
      </div> : null)}
    </div> : null}
    {/* the title sits right of the lamp's cord, where the list was */}
    {tIn > 0 ? <div style={{position: 'absolute', left: 900, right: 20, top: 150 - (1 - tIn) * 60, textAlign: 'center', opacity: Math.min(1, tIn * 1.4)}}>
      <T s={110} w={800} center style={{letterSpacing: -2, textShadow: '0 10px 40px rgba(0,0,0,0.8)'}}>Stop on the Mark</T>
    </div> : null}
    <Controller duty={duty} label="PID loop" />
    <Illus x={100} y={972} />
  </>;
};
