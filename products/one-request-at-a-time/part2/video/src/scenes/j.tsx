// "Running it" and the close: four at once, four slow ones (pause), and the whole design laid over the shop.
import React from 'react';
import {C, FONT, H, Svg, Ring, useS, rgba} from '../kit';
import {Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {TerminalCard} from '../rustkit';
import {Shop, Person, Token, Bell, BELL_SPOT, CHAIR_SIT, BENCH_SIT, benchSeats, shopLayout, WORKER} from '../shop';
import {CurlChip} from './a';
import {lerp, cl01, smooth, path, mono, Say, IdGuard, WK, CREAM, RoomClip, JobCard} from '../world';
import {W_WORKERS, W_ID_THREAD, RUN6, CURL_SLEEP, CURL_ROOT, ANS_5, ANS_UNDER1, SENDER_FIELD, WORKER_NEW_SIG, EXEC_CALL} from '../code';

const T5 = ANS_5.replace('--- answered after ', '');               // 5 s
const T1 = ANS_UNDER1.replace('--- answered in ', '');            // under 1 s
/** A check mark (SVG). */
const Check: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.green, o = 1}) => (
  <path d={`M${x - 10 * s},${y} L${x - 3 * s},${y + 8 * s} L${x + 11 * s},${y - 9 * s}`} fill="none" stroke={c} strokeWidth={5 * s} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);

// ------------------------------------------------------------------ S0701 Four at once
const RW7 = 2300, SS7 = 0.42, SX7 = 1860 - RW7 * SS7, SY7 = 700;
const L7 = shopLayout(4, {stations: [900, 1200, 1500, 1800]});
const st7 = (k: number) => SX7 + L7.stations[k] * SS7;
const RUNL = RUN6.split('\n');
const RUNW = RUNL.map(l => Number(l.match(/Worker (\d)/)![1]));    // which worker printed each line
export const S0701: React.FC = () => {
  const S = useS();
  const z = S.at('zero');
  const printAt = RUNL.map((_, k) => z + k * 14);
  const ss = S.at('ss');
  const dial = 5 * cl01((S.f - (ss + 8)) / 150);                    // five real seconds
  const rIn = ss + 20, rOut = ss + 44;                              // `/` in and out inside a second
  const four = S.ease('four', 14);
  return (<>
    <IdGuard />
    <H at="works">Four at once</H>
    <TerminalCard x={60} y={222} w={790} s={22} cmd="cargo build" at="works" lines={[{t: W_WORKERS, at: 'never', c: C.gold}, {t: W_ID_THREAD, at: 'never', d: 10, c: C.gold}]} />
    <Illus x={622} y={230} t="output trimmed" o={S.ease('never', 12, 16)} />
    <TerminalCard x={60} y={430} w={790} s={22} cmd="cargo run" at="few" d={-30} lines={RUNL.map((t, k) => ({t, at: printAt[k], c: WK[RUNW[k]]}))} />
    <Illus x={500} y={438} t="one run: yours will differ" o={S.ease('yours', 12)} />
    <Svg>
      <g opacity={S.ease('works', 16, 6)}>
        <RoomClip x={SX7} y={SY7} s={SS7} w={RW7}>
          <Shop x={SX7} y={SY7} s={SS7} w={RW7} chairs={4} layout={{stations: L7.stations}} lamps={[1, 1, 1, 1]}
            sitters={[0, 1, 2, 3].map(k => {
              const busy = (k === 0 && S.f >= ss + 8 && dial < 5) || (k === 1 && S.f >= rIn && S.f < rOut) || printAt.some((f, i) => RUNW[i] === k && S.f >= f && S.f < f + 18);
              return busy ? <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /> : null;
            })}>
            {L7.stations.map((st, k) => <Person key={k} x={st + 140} y={-6} view="side" flip c={WORKER[k]} hl={[60, -230]} hr={[40, -160]} />)}
            {/* each printed line: a request in that worker's chair, briefly */}
            {printAt.map((f, i) => S.f >= f && S.f < f + 18 ? <Token key={i} x={L7.stations[RUNW[i]] - 150} y={-430} r={34} kind="root" o={cl01((f + 18 - S.f) / 6)} /> : null)}
            {S.f >= ss + 8 ? <Token x={L7.stations[0] - 150} y={-430} r={40} kind="sleep" dial={dial} o={1 - cl01((S.f - (ss + 160)) / 8)} /> : null}
            {S.f >= rIn && S.f < rOut + 6 ? <Token x={L7.stations[1] - 150} y={-430} r={40} kind="root" o={cl01((rOut + 6 - S.f) / 6)} /> : null}
            {four > 0 ? L7.stations.map((st, k) => <ellipse key={k} cx={st + 140} cy={4} rx={90} ry={16} fill={WK[k]} opacity={0.4 * four} />) : null}
          </Shop>
        </RoomClip>
      </g>
      {/* a tick over the chair for each line printed */}
      {RUNL.map((_, i) => { const k = RUNW[i], nth = RUNL.slice(0, i).filter((__, j) => RUNW[j] === k).length; return S.f >= printAt[i] ? <Check key={i} x={st7(k) - 16 + nth * 32} y={SY7 - 790 * SS7 - 22} c={WK[k]} o={S.ease(printAt[i], 6)} /> : null; })}
    </Svg>
    <CurlChip x={SX7} y={782} w={RW7 * SS7} cmd={CURL_SLEEP} kind="sleep" at={S.at('ss', 4)} tAt={ss + 160} t={S.f >= ss + 160 ? T5 : ''} />
    <CurlChip x={SX7} y={852} w={RW7 * SS7} cmd={CURL_ROOT} kind="root" at={S.at('ss', 16)} tAt={rOut} t={S.f >= rOut ? T1 : ''} lit={S.ease('fast', 10) * (1 - S.lin('four', 10))} />
    <Illus x={SX7} y={928} o={S.ease('ss', 12, 20)} />
    <Lab x={SX7 + 200} y={924} s={30} c={C.text} o={four}>never more than four worker threads</Lab>
  </>);
};

// ------------------------------------------------------------------ S0702 Four slow ones (pause)
const RW2 = 2000, SX2 = 60, SY2 = 690, SS2 = 0.6;
const L2 = shopLayout(4, {stations: [900, 1200, 1500, 1800]});
const SEAT2 = benchSeats(3).map(s => L2.bench + s);
const BELL2 = {x: L2.bench + BELL_SPOT[0] + 150, y: BELL_SPOT[1]};
export const S0702: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const fv = S.at('five');
  const run = cl01((S.f - (fv + 4)) / 96);
  const dial = 5 * run;
  const free = fv + 100;                                            // all four done at once
  const seatedO = (k: number) => S.ease('four', 10, k * 5) * (1 - cl01((S.f - free) / 8));
  // the bell: picked up by the first barber free, rung, and set back down once the call is answered
  const callF0 = free + 24;
  const bell = smooth(S.lin(free + 4, 14)) * (1 - smooth(S.lin(callF0 + 30, 14)));
  const ring = S.f >= free + 18 && S.f < free + 40 ? Math.sin((S.f - free - 18) / 2) * 14 : 0;
  // the one on the bench: called at last, into chair 0
  const callF = free + 24;
  const bx = path(S.f, [[callF, SEAT2[0]], [callF + 30, L2.stations[0]]]);
  const bOnBench = S.on('slash', 18) && S.f < callF, bWalk = S.f >= callF && S.f < callF + 30, bSeated = S.f >= callF + 30;
  const bArr = S.at('slash');
  const bInX = path(S.f, [[bArr, L2.door], [bArr + 18, SEAT2[0]]]);
  const hand: [number, number] = [84, -300];
  const b0hand = bell > 0.05 ? hand : [40, -160] as [number, number];
  return (<>
    <IdGuard />
    <div style={{opacity: dim}}>
      <H at="one">Four slow ones</H>
      <Svg>
        <g opacity={S.ease('one', 16)}>
          <RoomClip x={SX2} y={SY2} s={SS2} w={RW2}>
            <Shop x={SX2} y={SY2} s={SS2} w={RW2} chairs={4} layout={{stations: L2.stations}} lamps={[1, 1, 1, 1]}
              sitters={[0, 1, 2, 3].map(k => seatedO(k) > 0 ? <g opacity={seatedO(k)}><Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /></g> : k === 0 && bSeated ? <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /> : null)}
              benchItems={bOnBench ? <><Person x={SEAT2[0] - L2.bench} y={BENCH_SIT.feet} sit={1} seat={BENCH_SIT.seat} /><Token x={SEAT2[0] - L2.bench} y={-400} r={36} kind="root" /></> : null}>
              {L2.stations.map((st, k) => { const busy = seatedO(k) > 0.5 || (k === 0 && bSeated); const tr = busy ? Math.sin(S.f / 2.4 + k) * 10 * (S.f >= fv ? 1 : 0) : 0;
                return <Person key={k} x={st + 140} y={-6} view="side" flip c={WORKER[k]} hl={k === 0 && bell > 0.05 && !bSeated ? hand : [60, -230]} hr={busy ? [128 + tr, -300] : k === 0 ? b0hand : [40, -160]} />; })}
              {[0, 1, 2, 3].map(k => seatedO(k) > 0 ? <Token key={k} x={L2.stations[k] - 150} y={-440} r={42} kind="sleep" dial={dial} o={seatedO(k)} /> : null)}
              {S.on('slash') && !bOnBench && S.f < callF ? <><Person x={bInX} y={0} view="side" walk={(S.f - bArr) / 3} /><Token x={bInX} y={-420} r={36} kind="root" /></> : null}
              {bWalk ? <><Person x={bx} y={0} view="side" walk={(S.f - callF) / 3} /><Token x={bx} y={-420} r={36} kind="root" /></> : null}
              {bSeated ? <Token x={L2.stations[0] - 150} y={-440} r={42} kind="root" /> : null}
              {/* the bell: on the bench, until the first free barber takes it up and calls the next */}
              <Bell x={lerp(BELL2.x, L2.stations[0] + 140 - hand[0], bell)} y={lerp(BELL2.y, hand[1] + 92, bell) - Math.sin(Math.PI * bell) * 40} tilt={ring} />
            </Shop>
          </RoomClip>
        </g>
      </Svg>
      <TerminalCard x={1300} y={222} w={560} s={22} cmd={CURL_SLEEP} cmdAt="four" at="four" d={-6}
        lines={[...[1, 2, 3].map(k => ({t: '$ ' + CURL_SLEEP, at: 'four', d: 4 + k * 4})), {t: '$ ' + CURL_ROOT, at: 'slash'}, {t: ANS_5, at: free, c: C.gold}]} />
      <Illus x={1300 + 560 - 196} y={230} t="for example" o={S.ease('four', 12, 20)} />
    </div>
    <Question at="ask" y={786} w={1000}>How long does <span style={{fontFamily: mono}}>/</span> take?</Question>
    <Ring x={1600} y={840} />
    {/* the answer */}
    <div style={{opacity: after}}>
      <Say x={1300} y={590} at="five" s={60} c={C.gold}>{T5}</Say>
      <Say x={1300} y={680} at="waits" s={30} c={C.text}><span style={{fontFamily: mono}}>/</span> waited for a free worker</Say>
      <Say x={1300} y={726} at="limit" s={30} c={C.text}>the limit is still there</Say>
      <Say x={1300} y={772} at="choose" s={30} c={C.green}>you chose it: four threads</Say>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0801 Next, please (the design over the shop)
const RW8 = 2000, SX8 = 330, SY8 = 820, SS8 = 0.7;
const L8 = shopLayout(4, {stations: [900, 1200, 1500, 1800]});
const at8 = (l: number) => SX8 + l * SS8, y8 = (l: number) => SY8 + l * SS8;
const SENDER_T = SENDER_FIELD.slice(SENDER_FIELD.indexOf('mpsc'), -1);                       // mpsc::Sender<Job>
const RECV_T = WORKER_NEW_SIG.slice(WORKER_NEW_SIG.indexOf('Arc<'), WORKER_NEW_SIG.indexOf(')'));   // Arc<Mutex<mpsc::Receiver<Job>>>
const BELL8 = {x: L8.bench + BELL_SPOT[0] + 150, y: BELL_SPOT[1]};
/** The labels, in the order the pieces were built, each with where its leader meets the picture. */
const LABS = [
  {t: EXEC_CALL, x: 60, y: y8(-330), w: 250, ax: 60 + 250, ay: y8(-330) + 20, code: true, c: CREAM},
  {t: SENDER_T, x: at8(L8.door) - 140, y: y8(-700), w: 280, ax: at8(L8.door), ay: y8(-330) + 20, code: true, c: C.gold},
  {t: 'the channel', x: at8(L8.bench) - 90, y: y8(40), w: 180, ax: at8(L8.bench), ay: y8(-120), code: false, c: C.text},
  {t: RECV_T, x: at8(BELL8.x) - 230, y: y8(150), w: 460, ax: at8(BELL8.x), ay: y8(-60), code: true, c: C.teal},
];
const WORKER_LAB = (k: number) => ({x: at8(L8.stations[k]), y: y8(-355)});
export const S0801: React.FC = () => {
  const S = useS();
  const o = S.at('out');
  // the trace: execute, the sender at the door, the channel, the shared receiver, and on to the four workers
  const pts: [number, number][] = [[LABS[0].ax, LABS[0].ay], [LABS[1].ax, LABS[1].ay], [LABS[1].ax, LABS[1].y + 40], [LABS[1].ax, LABS[1].ay],
    [LABS[2].ax, LABS[2].ay], [LABS[3].ax, LABS[3].ay], ...[0, 1, 2, 3].map(k => [WORKER_LAB(k).x, WORKER_LAB(k).y + 30] as [number, number])];
  const segLen = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segLen.reduce((a, b) => a + b, 0);
  const tr = smooth(cl01((S.f - o) / 150)) * total;
  const reached = (i: number) => segLen.slice(0, i).reduce((a, b) => a + b, 0) <= tr + 0.5;
  const litAt = [0, 2, 4, 5, 6, 7, 8, 9];                         // the point index each label is lit at
  const lit = (li: number) => S.f >= o && reached(litAt[li]);
  const crate = smooth(S.lin('exec', 40, 10));
  const shares = S.ease('share', 20);
  const take = smooth(S.lin('takes', 30, 6));
  const sx = path(S.f, [[S.at('takes', 6), benchSeats(3)[2] + L8.bench], [S.at('takes', 36), L8.stations[1]]]);
  const seated = S.f >= S.at('takes', 36);
  return (<>
    <IdGuard />
    <H at="so">Next, please</H>
    <Svg>
      <g opacity={S.ease('so', 16)}>
        <RoomClip x={SX8} y={SY8} s={SS8} w={RW8}>
          <Shop x={SX8} y={SY8} s={SS8} w={RW8} chairs={4} layout={{stations: L8.stations}} lamps={[1, 1, 1, 1]}
            sitters={[0, 1, 2, 3].map(k => (k === 1 && seated) || k === 3 ? <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /> : null)}
            benchItems={<>
              {[0, 1].map(k => <Person key={k} x={benchSeats(3)[k]} y={BENCH_SIT.feet} sit={1} seat={BENCH_SIT.seat} />)}
              {!S.on('takes', 6) ? <Person x={benchSeats(3)[2]} y={BENCH_SIT.feet} sit={1} seat={BENCH_SIT.seat} /> : null}
            </>}>
            {/* each worker's share of the receiving end */}
            {shares > 0 ? L8.stations.map((st, k) => <path key={k} d={`M${BELL8.x},${BELL8.y - 60} Q${(BELL8.x + st + 140) / 2},${-640 + k * 30} ${st + 140 - 30},-300`} fill="none" stroke={WK[k]} strokeWidth={4} strokeDasharray="12 10" opacity={0.75 * cl01(shares * 1.5 - k * 0.15)} />) : null}
            <Bell x={BELL8.x} y={BELL8.y} shine={S.ease('share', 12) * 0.7} />
            {L8.stations.map((st, k) => { const busy = (k === 1 && seated) || k === 3; const t = busy ? Math.sin(S.f / 2.4 + k) * 10 : 0;
              return <Person key={k} x={st + 140} y={-6} view="side" flip c={WORKER[k]} hl={[60, -230]} hr={busy ? [128 + t, -300] : [40, -160]} />; })}
            {S.on('takes', 6) && !seated ? <Person x={sx} y={0} view="side" walk={(S.f - S.at('takes', 6)) / 3} /> : null}
            {/* a boxed closure, sent: in at the door and down onto the bench */}
            {crate > 0 && crate < 1 ? <JobCard x={lerp(L8.door - 120, L8.bench + 230, crate)} y={-260 - Math.sin(Math.PI * crate) * 120} w={96} h={60} c="#a77b4f" /> : null}
            {crate >= 1 ? <JobCard x={L8.bench + 230} y={-176} w={96} h={60} c="#a77b4f" o={1 - take} /> : null}
          </Shop>
        </RoomClip>
      </g>
      {/* leaders from each label to its part of the shop */}
      <g stroke={rgba(C.slate, 0.8)} strokeWidth={2.5}>
        <line x1={LABS[1].ax} y1={LABS[1].y + 40} x2={LABS[1].ax} y2={y8(-650)} opacity={S.ease('so', 12, 10)} />
        <line x1={LABS[3].ax} y1={LABS[3].y} x2={LABS[3].ax} y2={y8(30)} opacity={S.ease('share', 12)} />
      </g>
      {/* from the outside in */}
      {S.f >= o ? <polyline points={(() => { const out: string[] = []; let left = tr; for (let i = 0; i < pts.length; i++) { if (i === 0) { out.push(pts[0].join(',')); continue; } const L = segLen[i - 1]; if (left >= L) { out.push(pts[i].join(',')); left -= L; } else { const t = left / L; out.push([lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t)].join(',')); break; } } return out.join(' '); })()}
        fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" opacity={0.9} style={{filter: `drop-shadow(0 0 6px ${rgba(C.gold, 0.7)})`}} /> : null}
    </Svg>
    {/* the labels */}
    {LABS.map((L, i) => {
      const show = [S.ease('exec', 12), S.ease('so', 12, 10), S.ease('so', 12, 34), S.ease('share', 12)][i];
      const on = lit(i);
      return <div key={i} style={{position: 'absolute', left: L.x, top: L.y, width: L.w, textAlign: 'center', padding: '4px 0', borderRadius: 10, background: '#12151c', border: `2.5px solid ${on ? C.gold : rgba(L.c, 0.6)}`, boxShadow: on ? `0 0 18px ${rgba(C.gold, 0.5)}` : undefined, fontFamily: L.code ? mono : FONT, fontWeight: L.code ? 400 : 700, fontSize: L.code ? 24 : 26, color: L.c, opacity: show, whiteSpace: 'pre'}}>{L.t}</div>;
    })}
    <Illus x={60} y={LABS[0].y + 50} t="trimmed" o={S.ease('exec', 12, 10)} />
    {[0, 1, 2, 3].map(k => { const P = WORKER_LAB(k), on = lit(4 + k);
      return <div key={k} style={{position: 'absolute', left: P.x - 62, top: P.y - 18, width: 124, textAlign: 'center', borderRadius: 8, background: rgba('#0d0f14', 0.85), border: `2px solid ${on ? C.gold : WK[k]}`, boxShadow: on ? `0 0 16px ${rgba(C.gold, 0.5)}` : undefined, fontFamily: mono, fontSize: 22, lineHeight: '32px', color: WK[k], opacity: S.ease('so', 12, 58 + k * 4)}}>Worker {k}</div>; })}
  </>);
};
