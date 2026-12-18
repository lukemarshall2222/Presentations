// "Jobs down a channel": the plan in the shop, one receiver for four, and Arc around Mutex (outline).
import React from 'react';
import {outline} from '@remotion/effects/outline';
import {C, FONT, H, Svg, Arrow, useS, rgba} from '../kit';
import {Fx, Lab, Illus} from '../motifs';
import {RustCard, CompilerMessage, rustGeom, msgGeom, ADV} from '../rustkit';
import {Shop, Person, Bench, Bell, BELL_SPOT, CHAIR_SIT, BENCH_SIT, benchSeats, shopLayout, WORKER} from '../shop';
import {Loc, Move, mv, where} from './d';
import {lerp, cl01, smooth, path, mono, Say, Hl, IdGuard, WK, CREAM, WBadge, JobCard, RoomClip} from '../world';
import {UNROLLED, CHANNEL_LINE, E0382_HEAD, E0382_TAIL, ARC_LINE, CLONE_LINE, WORKER_NEW_SIG} from '../code';

/** A label chip on the rail above a picture, with a leader line down to what it names. */
const Tag: React.FC<{x: number; y: number; o: number; c?: string; lit?: number; children: React.ReactNode}> = ({x, y, o, c = C.text, lit = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: o, padding: '5px 16px', borderRadius: 10, background: '#151820', border: `2px solid ${rgba(c, 0.45 + 0.55 * lit)}`, boxShadow: lit > 0 ? `0 0 ${18 * lit}px ${rgba(c, 0.35)}` : undefined, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{children}</div>
);
/** Two words that swap at a frame: the first fades out as the second fades in. */
const Swap: React.FC<{a: React.ReactNode; b: React.ReactNode; t: number}> = ({a, b, t}) => (
  <span style={{display: 'inline-grid'}}>
    <span style={{gridArea: '1/1', opacity: 1 - t}}>{a}</span><span style={{gridArea: '1/1', opacity: t}}>{b}</span>
  </span>
);

// ------------------------------------------------------------------ S0601 A queue between them
const RW6 = 2000, SX6 = 60, SY6 = 850, SS6 = 0.64;
const L6 = shopLayout(4, {stations: [900, 1200, 1500, 1800]});
const SEAT4 = benchSeats(4).map(s => L6.bench + s);
const sx6 = (l: number) => SX6 + l * SS6;
const DR: Loc = {x: L6.door, k: 'door', i: 0};
const B4 = (i: number): Loc => ({x: SEAT4[i], k: 'bench', i});
const CH = (i: number): Loc => ({x: L6.stations[i], k: 'chair', i});
const RAIL = 286;
const PLAN = ['the pool keeps the sender', 'the workers share the receiver', 'execute sends a job', 'each worker: receive, run, repeat'];
const PLAN_CUE = ['sender', 'recv', 'exec', 'loop'];
export const S0601: React.FC = () => {
  const S = useS();
  const o = S.at('order'), lp = S.at('loop'), ex = S.at('exec');
  // in order: the first in sits nearest the chairs, the next beside them, and so on
  const people: Move[][] = [
    [mv(o, DR, B4(3)), mv(lp + 8, B4(3), CH(0)), mv(lp + 66, CH(0), DR, 30)],
    [mv(o + 22, DR, B4(2)), mv(lp + 14, B4(2), B4(3))],
    [mv(o + 44, DR, B4(1)), mv(lp + 20, B4(1), B4(2))],
    [mv(ex + 4, DR, B4(0)), mv(lp + 26, B4(0), B4(1))],
  ];
  const at = people.map(M => where(S.f, M));
  const c0 = at[0]?.mode === 'chair';
  const seatedAt = lp + 8 + 14;
  const trim = c0 ? Math.sin((S.f - seatedAt) / 2.4) * 10 : 0;
  const room = S.ease('now', 16);
  const recv = S.ease('recv', 24);
  const sendT = S.ease('sender', 12), recvT = S.ease('recv', 12);
  return (<>
    <IdGuard />
    <H at="now">A queue between them</H>
    <Svg>
      <g opacity={room}>
        <RoomClip x={SX6} y={SY6} s={SS6} w={RW6}><Shop x={SX6} y={SY6} s={SS6} w={RW6} chairs={4} layout={{stations: L6.stations}} lamps={[1, 1, 1, 1]}
          sitters={[c0 ? <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /> : null]}
          benchItems={<>{at.map((a, i) => a?.mode === 'bench' ? <React.Fragment key={i}>
            <Person x={a.x - L6.bench} y={BENCH_SIT.feet} sit={1} seat={BENCH_SIT.seat} />
            <JobCard x={a.x - L6.bench} y={-420} n={i + 1} />
          </React.Fragment> : null)}</>}>
          {/* the receiving end, handed to each worker */}
          {recv > 0 ? L6.stations.map((st, k) => {
            const x0 = SEAT4[3] + 70, x1 = st + 140, dip = 16 + k * 12, p = cl01(recv * 1.6 - k * 0.2);
            return <path key={k} d={`M${x0},14 C${x0 + 60},${14 + dip * 2} ${x1 - 60},${14 + dip * 2} ${x1},14`} fill="none" stroke={WK[k]} strokeWidth={5} strokeDasharray="14 10" pathLength={1000} style={{strokeDashoffset: 0}} opacity={0.85 * p} />;
          }) : null}
          {L6.stations.map((st, k) => {
            const busy = k === 0 && c0;
            return <Person key={k} x={st + 140} y={-6} view="side" flip c={WORKER[k]} hl={[60, -230]} hr={busy ? [128 + trim, -300] : [40, -160]} />;
          })}
          {at.map((a, i) => a?.mode === 'walk' ? <React.Fragment key={i}>
            <Person x={a.x} y={a.y} view="side" walk={a.phase} flip={a.left} o={a.o} />
            {/* the job travels with its customer; it's spent once they've had their turn in the chair */}
            {!(i === 0 && S.f > lp + 60) ? <JobCard x={a.x} y={a.y - 440} n={i + 1} o={a.o} /> : null}
          </React.Fragment> : null)}
          {/* in the chair, the job is in the barber's hand until it's done */}
          {c0 ? <JobCard x={L6.stations[0] + 140 - 62} y={-236} n={1} w={60} h={44} o={1 - cl01((S.f - (lp + 50)) / 10)} /> : null}
        </Shop></RoomClip>
      </g>
      {/* leader lines from the rail */}
      <g stroke={rgba(C.slate, 0.7)} strokeWidth={2.5}>
        <line x1={sx6(L6.door)} y1={RAIL + 44} x2={sx6(L6.door)} y2={SY6 - 650 * SS6} opacity={S.ease('ends', 12)} />
        <line x1={sx6(L6.bench)} y1={RAIL + 44} x2={sx6(L6.bench)} y2={SY6 - 500 * SS6} opacity={S.ease('chan', 12)} />
        <path d={`M${sx6(L6.stations[0] - 60)},${RAIL + 74} L${sx6(L6.stations[0] - 60)},${RAIL + 62} L${sx6(L6.stations[3] + 200)},${RAIL + 62} L${sx6(L6.stations[3] + 200)},${RAIL + 74}`} fill="none" opacity={S.ease('ends', 12)} />
      </g>
      {/* one end sends, the other receives: the way the jobs go */}
      <Arrow x1={sx6(L6.door) + 40} y1={SY6 + 104} x2={sx6(L6.stations[3] + 140)} y2={SY6 + 104} at="ends" d={10} color={rgba(CREAM, 0.7)} w={4} dur={30} />
    </Svg>
    <Tag x={sx6(L6.door)} y={RAIL} o={S.ease('ends', 12)} c={sendT > 0 ? C.teal : C.text} lit={sendT}><Swap a="sends" b="sender" t={sendT} /></Tag>
    <Tag x={sx6(L6.bench)} y={RAIL} o={S.ease('chan', 12)}>the channel</Tag>
    <Tag x={sx6((L6.stations[0] + L6.stations[3] + 140) / 2)} y={RAIL} o={S.ease('ends', 12, 8)} c={recvT > 0 ? C.blue : C.text} lit={recvT}><Swap a="receives" b="workers" t={recvT} /></Tag>
    {/* the plan */}
    <div style={{position: 'absolute', left: 1380, top: RAIL, width: 480, opacity: S.ease('plan', 14), borderRadius: 16, background: '#151820', border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '18px 24px 8px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, marginBottom: 10}}>the plan</div>
      {PLAN.map((t, i) => {
        const p = S.ease(PLAN_CUE[i], 12);
        const now = p * (1 - (i < 3 ? S.ease(PLAN_CUE[i + 1], 12) : 0));
        return <div key={i} style={{display: 'flex', gap: 14, alignItems: 'baseline', opacity: 0.25 + 0.75 * p, marginBottom: 14, fontFamily: FONT, fontSize: 28, fontWeight: 700, lineHeight: 1.25, color: now > 0.5 ? C.text : rgba(C.text, 0.85)}}>
          <span style={{fontFamily: mono, color: now > 0.5 ? C.gold : C.dim, width: 20, flex: 'none'}}>{i + 1}</span><span>{t}</span>
        </div>;
      })}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0602 One receiver, four workers
const CHL = {x: 90, y: 222, s: 28};
const CHG = rustGeom(CHL.x, CHL.y, CHL.s);
const UN = {x: 220, y: 410, s: 28};
const UNG = rustGeom(UN.x, UN.y, UN.s);
const UNL = UNROLLED.split('\n');
const UNW = Math.round(Math.max(...UNL.map(l => l.length)) * UN.s * ADV + 64);
const SLOT_C = UNL[0].indexOf('receiver');
const SLOT = {w: Math.round(8 * UN.s * ADV + 6), h: 40};
const slotX = UNG.colX(SLOT_C) - 3, slotY = (i: number) => UNG.lineTop(i) + 1;
const MSG = {x: 60, y: 668, s: 22};
const E382 = E0382_HEAD + '\n' + E0382_TAIL;
const E382L = E382.split('\n');
const MG = msgGeom(MSG.x, MSG.y, MSG.s);
const MSGW = Math.round(Math.max(...E382L.map(l => l.length)) * MSG.s * ADV + 64);
const PIPE = {x: 1250, y: 390, w: 330, h: 74};
const RCHIP = 'receiver';
const Chip: React.FC<{x: number; y: number; t: string; c?: string; o?: number; dash?: boolean; s?: number; flat?: number}> = ({x, y, t, c = C.teal, o = 1, dash, s = 28, flat = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: `${2 + 2 * flat}px ${10 * (1 - flat)}px`, borderRadius: 9 - 5 * flat, background: dash ? 'transparent' : rgba(c, 0.14 + 0.08 * flat), border: `${2.5 * (1 - flat)}px ${dash ? 'dashed' : 'solid'} ${c}`, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.25}px`, color: c, whiteSpace: 'pre'}}>{t}</div>
);
export const S0602: React.FC = () => {
  const S = useS();
  const born = S.ease('first', 16, 26);
  // the one receiver: out of the channel line, waits above the first call, then is taken by it
  const rx0 = CHG.colX(CHANNEL_LINE.indexOf('receiver')) - 10, ry0 = CHG.lineTop(0) + 1;
  const took = smooth(S.lin('took', 16));
  const rx = lerp(lerp(rx0, slotX, born), UNG.colX(SLOT_C), took), ry = lerp(lerp(ry0, UN.y - 58, born), slotY(0), took) - Math.sin(Math.PI * took) * 30;
  const miss = S.on('nothing') ? Math.max(0, Math.sin((S.f - S.at('nothing')) / 2.2)) * cl01(1 - (S.f - S.at('nothing')) / 30) : 0;
  const right = S.ease('mpsc', 14) * (1 - S.lin('queue', 14));
  const clones = [0, 1].map(k => smooth(S.lin('clone', 18, k * 12)));
  const noClone = S.ease('clone', 14, 40);
  const q = S.ease('queue', 16, 10);
  const go = [smooth(S.lin('queue', 22, 46)), smooth(S.lin('changes', 22, 10))];
  const flow = (S.f / 40) % 1;
  return (<>
    <H at="first">One receiver, four workers</H>
    <RustCard code={CHANNEL_LINE} x={CHL.x} y={CHL.y} s={CHL.s} at="first" />
    <RustCard code={UNROLLED.replace(/receiver/g, '        ')} x={UN.x} y={UN.y} s={UN.s} w={UNW} at="pass" />
    <Illus x={UN.x + UNW + 20} y={UN.y + 10} o={S.ease('pass', 12, 10)} />
    <Svg>{[0, 1, 2, 3].map(k => <WBadge key={k} x={UN.x - 46} y={UNG.lineTop(k) + UN.s * 0.75} k={k} r={22} o={S.ease('pass', 12, 6 + k * 4)} />)}</Svg>
    {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: slotX, top: slotY(k), width: SLOT.w, height: SLOT.h, borderRadius: 9, border: `2.5px dashed ${k === 1 && S.on('nothing') ? C.red : rgba(C.slate, 0.7)}`, background: k === 1 ? rgba(C.red, 0.25 * miss) : undefined, transform: k === 1 ? `translateY(${-10 * miss}px)` : undefined, opacity: S.ease('pass', 12, 10 + k * 4)}} />)}
    <Hl x={slotX - 6} y={slotY(1) - 3} w={SLOT.w + 12} h={SLOT.h + 6} at="nothing" d={4} color={C.red} out="mpsc" />
    {born > 0 ? <Chip x={rx} y={ry} t={RCHIP} o={born} flat={took} /> : null}
    {/* the compiler's answer */}
    <CompilerMessage text={E382} x={MSG.x} y={MSG.y} s={MSG.s} at="stop" stagger={4} faded={[3]} />
    <Illus x={MSG.x + MSGW + 20} y={MSG.y + 12} t="output trimmed" o={S.ease('stop', 12, 20)} />
    <Hl x={MSG.x + 10} y={MG.lineTop(7)} w={MSGW - 20} h={MSG.s * 1.5} at="moved" color={C.red} out="mpsc" od={30} />
    {/* multiple producer, single consumer */}
    {right > 0 ? <div style={{opacity: right}}>
      <Lab x={1000} y={226} s={30} c={C.text}><span style={{fontFamily: mono, color: C.teal}}>mpsc</span>: multiple producer, single consumer</Lab>
      <div style={{position: 'absolute', left: PIPE.x, top: PIPE.y, width: PIPE.w, height: PIPE.h, borderRadius: 37, background: '#1a1e27', border: `2.5px solid ${rgba(C.slate, 0.6)}`, overflow: 'hidden'}}>
        <svg width={PIPE.w} height={PIPE.h}>{[0, 1, 2].map(k => <JobCard key={k} x={((k / 3 + flow) % 1) * (PIPE.w + 60) - 30} y={PIPE.h / 2} n={undefined} w={52} h={38} />)}</svg>
      </div>
      <Chip x={1010} y={PIPE.y + 12} t="sender" c={C.gold} />
      {clones.map((p, k) => p > 0 ? <Chip key={k} x={1010} y={PIPE.y + 12 + (k ? 1 : -1) * 92 * p} t="sender" c={C.gold} o={p} /> : null)}
      <Lab x={1010} y={PIPE.y + 12 + 92 + 56} s={28} c={C.green} o={clones[1]}>clone ✓</Lab>
      <Chip x={1630} y={PIPE.y + 12} t="receiver" />
      {noClone > 0 ? <Chip x={1630} y={PIPE.y + 12 + 92 * noClone} t="receiver" c={C.red} dash o={noClone * 0.9} /> : null}
      <Lab x={1640} y={PIPE.y + 12 + 92 + 56} s={28} c={C.red} o={S.ease('clone', 12, 56)}>no clone ✗</Lab>
      <Svg>
        {[-92, 0, 92].map((dy, k) => <line key={k} x1={1160} y1={PIPE.y + 37 + dy * (k === 1 ? 0 : clones[k ? 1 : 0])} x2={PIPE.x} y2={PIPE.y + 37} stroke={C.gold} strokeWidth={3} opacity={k === 1 ? 1 : clones[k ? 1 : 0]} />)}
        <line x1={PIPE.x + PIPE.w} y1={PIPE.y + 37} x2={1630} y2={PIPE.y + 37} stroke={C.teal} strokeWidth={3} />
      </Svg>
    </div> : null}
    {/* one queue: each job is taken by exactly one worker */}
    {q > 0 ? <>
      <Svg>
        <g opacity={q}>
          <Bench x={1350} y={640} s={0.62}>
            {[0, 1, 2].map(k => go[k] === undefined || go[k] < 0.02 ? <JobCard key={k} x={-110 + k * 110} y={-180} n={k + 1} /> : null)}
          </Bench>
          {[0, 1, 2, 3].map(k => <WBadge key={k} x={1780} y={346 + k * 90} k={k} r={34} ring={k === 2 ? S.ease('queue', 10, 66) * (1 - S.lin('changes', 10)) : k === 0 ? S.ease('changes', 10, 30) : 0} />)}
          {[0, 1, 2, 3].map(k => <line key={k} x1={1500} y1={560} x2={1736} y2={346 + k * 90} stroke={WK[k]} strokeWidth={3} strokeDasharray="8 8" opacity={0.6} />)}
        </g>
        {/* the first job goes to worker 2, the next to worker 0 */}
        {[0, 1].map(j => {
          const p = go[j]; if (p <= 0.02) return null;
          const bx = 1350 + (-110 + j * 110) * 0.62, by = 640 - 180 * 0.62, tx = 1696, ty = 346 + (j ? 0 : 2) * 90;
          return <JobCard key={j} x={lerp(bx, tx, p)} y={lerp(by, ty, p) - Math.sin(Math.PI * p) * 60} n={j + 1} w={46} h={34} o={1 - cl01((p - 0.9) * 10) * 0.0} />;
        })}
      </Svg>
      <Lab x={1000} y={226} s={30} c={C.text} o={q}>one queue: each job to exactly one worker</Lab>
    </> : null}
    <Say x={1000} y={276} at="changes" s={30} c={C.gold}>taking a job changes it: share it safely</Say>
  </>);
};

// ------------------------------------------------------------------ S0603 Shared, and one at a time (outline)
const ARCP = {x: 60, y: 222, w: 860, h: 270};
const MUTP = {x: 960, y: 222, w: 900, h: 270};
const AL = {x: 60, y: 520, s: 26};
const ALG = rustGeom(AL.x, AL.y, AL.s);
const CLN = {x: 900, y: 520, s: 24};
const CLG = rustGeom(CLN.x, CLN.y, CLN.s);
const OUT_A = {x: 90, y: 650, w: 690, h: 236};      // the Arc's plate
const OUT_M = {x: 140, y: 700, w: 590, h: 150};     // the Mutex's plate, inside it
const RTYPE = 'mpsc::Receiver<Job>';
const PARAM = WORKER_NEW_SIG.slice(WORKER_NEW_SIG.indexOf('receiver:'), WORKER_NEW_SIG.indexOf(')'));   // receiver: Arc<Mutex<mpsc::Receiver<Job>>>
const BAD = {y: 724, x: [1010, 1200, 1390, 1580], r: 40};
const BENCH3 = {x: 1300, y: 975, s: 0.55};
/** A padlock (SVG), shackle closed at shut = 1. */
const Lock: React.FC<{x: number; y: number; shut: number; c?: string}> = ({x, y, shut, c = C.teal}) => (
  <g transform={`translate(${x},${y})`}>
    <g transform={`translate(0,${-12 * (1 - shut)}) rotate(${-28 * (1 - shut)},-12,-2)`}><path d="M-12,-2 L-12,-18 A12,12 0 0 1 12,-18 L12,-2" fill="none" stroke={c} strokeWidth={6} /></g>
    <rect x={-20} y={-6} width={40} height={32} rx={6} fill={c} />
    <circle cx={0} cy={8} r={4} fill="#10131a" />
  </g>
);
/** One plate with its outline traced round it. The plain plate is drawn first; over it, the same plate through the outline
    effect, uncovered by a clockwise sweep, so that what's seen moving round is the outline. */
const Traced: React.FC<{P: {x: number; y: number; w: number; h: number}; p: number; draw: number; color: string; fill: string; label: string; lo: number}> = ({P, p, draw, color, fill, label, lo}) => {
  const M = 20, deg = 360 * draw;
  const mask = `conic-gradient(from -90deg at ${P.w / 2 + M}px ${P.h / 2 + M}px, #000 ${deg}deg, transparent ${deg}deg)`;
  return (<>
    <div style={{position: 'absolute', left: P.x, top: P.y, width: P.w, height: P.h, borderRadius: 26, background: fill, opacity: p}} />
    {draw > 0 ? <Fx x={P.x - M} y={P.y - M} w={P.w + 2 * M} h={P.h + 2 * M} effects={[outline({width: 6, color})]} style={{WebkitMaskImage: draw < 1 ? mask : undefined, maskImage: draw < 1 ? mask : undefined}}>
      <div style={{position: 'absolute', left: M, top: M, width: P.w, height: P.h, borderRadius: 26, background: fill}} />
    </Fx> : null}
    <div style={{position: 'absolute', left: P.x + 26, top: P.y - 20, padding: '0 10px', background: '#12151c', borderRadius: 8, fontFamily: mono, fontSize: 28, lineHeight: '38px', color, opacity: lo}}>{label}</div>
  </>);
};
export const S0603: React.FC = () => {
  const S = useS();
  // Arc: three owners, a count, and the value freed when the last lets go
  const arcO = S.ease('arc', 14);
  const own = [0, 1, 2].map(k => S.ease('arc', 12, 20 + k * 14) * (1 - S.lin('frees', 10, (2 - k) * 16)));
  const count = own.filter(v => v > 0.5).length;
  const cntO = S.ease('counts', 12);
  const freed = S.ease('frees', 12, 50);
  // Mutex: one thread at a time reaches the value
  const mutO = S.ease('mutex', 14);
  const t0 = smooth(S.lin('lockit', 16)) * (1 - smooth(S.lin('released', 16, 10)));
  const t1 = smooth(S.lin('released', 16, 26));
  const shut = Math.max(S.ease('lockit', 8, 16) * (1 - S.ease('released', 8)), S.ease('released', 8, 42));
  const dimTop = 1 - 0.55 * S.ease('inmutex', 16);
  // the nested type, inside out
  const rcv = S.ease('inmutex', 12, -8);
  const mDraw = smooth(S.lin('inmutex', 30, 8)), aDraw = smooth(S.lin('inarc', 30, 4));
  const cl = [0, 1, 2, 3].map(k => smooth(S.lin('clone', 14, 30 + k * 18)));
  const cnt = 1 + cl.filter(v => v > 0.9).length;
  const bell = S.ease('bell', 16);
  const lift = smooth(S.lin('only', 22, 6));
  const bellSeat = {x: BENCH3.x + (BELL_SPOT[0] + 150) * BENCH3.s, y: BENCH3.y + BELL_SPOT[1] * BENCH3.s};
  const bellHand = {x: (BAD.x[0] + BAD.x[1]) / 2, y: BAD.y - 14};
  const owner = (k: number) => ({x: 150, y: ARCP.y + 76 + k * 66});
  const thr = (k: number) => ({x: 1050, y: MUTP.y + 70 + k * 52});
  const vbox = {x: 1480, y: MUTP.y + 110};
  return (<>
    <IdGuard />
    <H at="pair">Shared, and one at a time</H>
    {/* the pair, each with its own small picture */}
    <div style={{opacity: dimTop}}>
      <div style={{position: 'absolute', left: ARCP.x, top: ARCP.y, width: ARCP.w, height: ARCP.h, borderRadius: 18, background: '#151820', border: `2px solid ${rgba(C.blue, 0.4)}`, opacity: arcO}} />
      <Lab x={ARCP.x + 24} y={ARCP.y + 16} s={32} c={C.blue} mono o={arcO}>Arc</Lab>
      <div style={{position: 'absolute', left: 470, top: ARCP.y + 96, width: 180, height: 78, borderRadius: 14, background: freed > 0 ? 'transparent' : CREAM, border: `3px ${freed > 0 ? 'dashed' : 'solid'} ${freed > 0 ? C.slate : CREAM}`, opacity: arcO * (1 - 0.4 * freed), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: freed > 0 ? C.dim : '#1d2230'}}>{freed > 0.5 ? 'freed' : 'value'}</div>
      <Svg>
        {[0, 1, 2].map(k => { const p = own[k], o = owner(k); return <g key={k} opacity={arcO}>
          <circle cx={o.x} cy={o.y} r={20} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} />
          {p > 0 ? <line x1={o.x + 22} y1={o.y} x2={lerp(o.x + 22, 466, p)} y2={lerp(o.y, ARCP.y + 135, p)} stroke={C.blue} strokeWidth={4} /> : null}
        </g>; })}
      </Svg>
      <Lab x={210} y={ARCP.y + 210} s={24} c={C.dim} o={arcO}>threads</Lab>
      <div style={{position: 'absolute', left: 690, top: ARCP.y + 108, padding: '4px 14px', borderRadius: 10, border: `2px solid ${C.blue}`, fontFamily: mono, fontSize: 30, color: C.blue, opacity: cntO}}>count {count}</div>
      {/* Mutex */}
      <div style={{position: 'absolute', left: MUTP.x, top: MUTP.y, width: MUTP.w, height: MUTP.h, borderRadius: 18, background: '#151820', border: `2px solid ${rgba(C.teal, 0.4)}`, opacity: mutO}} />
      <Lab x={MUTP.x + 24} y={MUTP.y + 16} s={32} c={C.teal} mono o={mutO}>Mutex</Lab>
      <div style={{position: 'absolute', left: vbox.x, top: vbox.y, width: 180, height: 78, borderRadius: 14, background: CREAM, opacity: mutO, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: '#1d2230', boxShadow: shut > 0.5 ? `0 0 26px ${rgba(C.teal, 0.5)}` : undefined}}>value</div>
      <Svg>
        <g opacity={mutO}>
          <Lock x={vbox.x + 90} y={vbox.y - 30} shut={shut} />
          {[0, 1, 2, 3].map(k => {
            const h = thr(k), p = k === 0 ? t0 : k === 1 ? t1 : 0;
            const x = lerp(h.x, vbox.x - 34, p), y = lerp(h.y, vbox.y + 39, p);
            return <circle key={k} cx={x} cy={y} r={18} fill={WK[k]} opacity={p > 0 || !(S.on('lockit') && S.f < S.at('released', 26)) ? 1 : 0.45} />;
          })}
        </g>
      </Svg>
      <Lab x={MUTP.x + 300} y={MUTP.y + 206} s={26} c={C.dim} o={S.ease('lockit', 12, 16)}>lock, use, unlock: one at a time</Lab>
    </div>
    {/* the receiver goes in a Mutex, and that in an Arc */}
    <RustCard code={ARC_LINE} x={AL.x} y={AL.y} s={AL.s} at="inmutex" d={-10} />
    <Hl x={ALG.colX(ARC_LINE.indexOf('Mutex::new')) - 4} y={ALG.lineTop(0)} w={'Mutex::new(receiver)'.length * AL.s * ADV + 8} h={AL.s * 1.5} at="inmutex" d={6} color={C.teal} out="inarc" />
    <Hl x={ALG.colX(ARC_LINE.indexOf('Arc::new')) - 4} y={ALG.lineTop(0)} w={'Arc::new(Mutex::new(receiver))'.length * AL.s * ADV + 8} h={AL.s * 1.5} at="inarc" d={4} color={C.blue} out="clone" />
    {S.on('inarc', -4) ? <Traced P={OUT_A} p={S.ease('inarc', 10, -4)} draw={aDraw} color={C.blue} fill="#161b25" label="Arc<…>" lo={S.ease('inarc', 10, 26)} /> : null}
    {S.on('inmutex', 4) ? <Traced P={OUT_M} p={S.ease('inmutex', 10, 4)} draw={mDraw} color={C.teal} fill="#1b2331" label="Mutex<…>" lo={S.ease('inmutex', 10, 30)} /> : null}
    <div style={{position: 'absolute', left: OUT_M.x + (OUT_M.w - 380) / 2, top: OUT_M.y + (OUT_M.h - 64) / 2 + 14, width: 380, height: 64, borderRadius: 12, background: '#232a38', border: `2px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 28, color: C.text, opacity: rcv}}>{RTYPE}</div>
    <Lab x={OUT_A.x} y={OUT_A.y + OUT_A.h + 18} s={26} c={C.dim} mono o={S.ease('inarc', 12, 40)}>{PARAM}</Lab>
    {/* a clone of the Arc for each worker: one more owner each */}
    <RustCard code={CLONE_LINE} x={CLN.x} y={CLN.y} s={CLN.s} at="clone" d={-6} />
    <Hl x={CLG.colX(CLONE_LINE.indexOf('Arc::clone')) - 4} y={CLG.lineTop(0)} w={'Arc::clone(&receiver)'.length * CLN.s * ADV + 8} h={CLN.s * 1.5} at="clone" d={14} color={C.blue} out="bell" />
    <Svg>
      {/* each line runs under the badges before it, to its own badge's foot */}
      {[0, 1, 2, 3].map(k => { const x0 = OUT_A.x + OUT_A.w + 6, y0 = OUT_A.y + 110 + k * 30, x1 = BAD.x[k], y1 = BAD.y + BAD.r + 4;
        return cl[k] > 0 ? <line key={k} x1={x0} y1={y0} x2={lerp(x0, x1, cl[k])} y2={lerp(y0, y1, cl[k])} stroke={C.blue} strokeWidth={3} /> : null; })}
      {[0, 1, 2, 3].map(k => <WBadge key={k} x={BAD.x[k]} y={BAD.y} k={k} r={BAD.r} o={S.ease('clone', 12, 18 + k * 18)} ring={k === 0 ? lift : 0} />)}
      {/* one bench, one bell */}
      <g opacity={bell}>
        <Bench x={BENCH3.x} y={BENCH3.y} s={BENCH3.s}>
          {[0, 1].map(k => <JobCard key={k} x={-120 + k * 110} y={-170} n={k + 1} />)}
        </Bench>
      </g>
      {bell > 0 ? <Bell x={lerp(bellSeat.x, bellHand.x, lift)} y={lerp(bellSeat.y, bellHand.y, lift) - Math.sin(Math.PI * lift) * 40} s={0.62} tilt={lift > 0.95 ? Math.sin((S.f - S.at('only', 28)) / 3) * 12 * cl01(1 - (S.f - S.at('only', 28)) / 40) : 0} o={bell} shine={lift} /> : null}
    </Svg>
    <div style={{position: 'absolute', left: OUT_A.x + OUT_A.w - 168, top: OUT_A.y - 20, padding: '0 12px', background: '#12151c', borderRadius: 8, border: `2px solid ${C.blue}`, fontFamily: mono, fontSize: 28, lineHeight: '36px', color: C.blue, opacity: S.ease('clone', 12, 24)}}>count {cnt}</div>
    <Lab x={BENCH3.x + 170} y={BENCH3.y - 80} s={28} c={C.gold} o={S.ease('bell', 12, 20)}>the bell: the lock</Lab>
  </>);
};
