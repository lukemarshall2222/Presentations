// "Closing time": S0501 (two requests, then closing), S0502 (printed isn't received), S0503 (one worker, one
// waiting, pause) and S0504 (graceful).
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, LH} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {RoomClip, Term, WC, MAINC, lerp, cl01, smooth, wob, mono, dk} from '../world';
import {Shop, Token, Person, Browser, Dial, CHAIR_SIT, BENCH_SIT, benchSeats, shopLayout, WORKER} from '../shop';
import {SHUTDOWN_RUN, REFUSED, HTTP_OK, CMD_ROOT, CMD_SLEEP, LINE_W0_DISC, LINE_W1_JOB, ONE_WORKER_NEW, ONE_WORKER_RUN, EMPTY_REPLY} from '../code';

const PAD_Y = 22, TAB_H = 46;
type K = string | number;

// ------------------------------------------------------------------ S0501 Two requests, then closing
// The run's eleven lines, each with its thread's colour tab. regionBlur, in two passes round a clear window,
// keeps soft every line except the ones being read; the window moves down with the narration.
const RUN_TAB = [WC[0], MAINC, MAINC, WC[3], WC[2], WC[0], WC[1], MAINC, WC[1], MAINC, MAINC];
export const S0501: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 214, TW = 760, TS = 26, N = 11, lh = TS * LH, TH = TAB_H + 2 * PAD_Y + N * lh;
  // the clear window: [first line, last line], eased between keyframes
  const keys: [number, number, number][] = [
    [S.at('w0'), 0, 0], [S.at('main'), 1, 1], [S.at('wait0'), 2, 2], [S.at('three'), 2, 3], [S.at('three', 14), 2, 4], [S.at('three', 28), 2, 5],
    [S.at('w1'), 6, 6], [S.at('wait1'), 7, 7], [S.at('stop1'), 8, 8], [S.at('last'), 9, 10], [S.at('last', 34), 0, 10],
  ];
  let wa = 0, wb = 0;
  for (let i = 0; i < keys.length; i++) {
    if (S.f < keys[i][0]) break;
    const p = smooth((S.f - keys[i][0]) / 12), prev = i > 0 ? keys[i - 1] : keys[0];
    wa = lerp(prev[1], keys[i][1], p); wb = lerp(prev[2], keys[i][2], p);
  }
  const blurOn = S.ease('w0', 12) * (1 - S.ease('last', 16, 34));
  const y0 = TAB_H + PAD_Y + wa * lh - 3, y1 = TAB_H + PAD_Y + (wb + 1) * lh + 3;
  const r = 7 * blurOn;
  const top = TAB_H + 4;
  const passes = [
    regionBlur({topLeft: [0, top / TH], bottomRight: [1, Math.max(top + 1, y0) / TH], blurRadius: r, feather: 6, disabled: r < 0.2 || y0 - top < 2}),
    regionBlur({topLeft: [0, y1 / TH], bottomRight: [1, 1], blurRadius: r, feather: 6, disabled: r < 0.2 || TH - y1 < 2}),
  ];
  // main's joins, in order, and which workers have stopped
  const stopAt = [S.at('three', 28), S.at('stop1'), S.at('three', 14), S.at('three')];
  const joinKeys: [number, number][] = [[S.at('wait0'), 0], [S.at('three', 36), 1], [S.at('last'), 2], [S.at('last', 10), 3]];
  let jx = 0;
  for (let i = 0; i < joinKeys.length; i++) { if (S.f < joinKeys[i][0]) break; const p = smooth((S.f - joinKeys[i][0]) / 10); jx = lerp(i > 0 ? joinKeys[i - 1][1] : 0, joinKeys[i][1], p); }
  const joinO = S.ease('wait0', 12) * (1 - S.ease('last', 12, 26));
  const CX = (i: number) => 1240 + i * 150, CY = 660;
  return (<>
    <H at="run" color={C.green}>Two requests, then closing</H>
    <Fx x={TX} y={TY} w={TW} h={TH} effects={passes}>
      <Term x={0} y={0} s={TS} w={TW} title="server" at="run" rows={N}
        lines={SHUTDOWN_RUN.map((t, i) => ({t, at: 'one', d: 4 + i * 4, tab: RUN_TAB[i]}))} />
    </Fx>
    <Illus x={TX} y={TY + TH + 14} t="one run; yours will differ" o={S.ease('one', 10, 30)} />
    {/* the three requests */}
    <TerminalCard x={960} y={214} s={22} title="curl" cmd={CMD_ROOT} at="two" lines={[{t: HTTP_OK, at: 'two', d: 42, c: C.green}]} />
    <TerminalCard x={960} y={382} s={22} title="curl" cmd={CMD_ROOT} at="two" d={8} lines={[{t: HTTP_OK, at: 'two', d: 50, c: C.green}]} />
    <Illus x={1340} y={226} t="for example" o={S.ease('two', 10, 10)} />
    <TerminalCard x={100} y={812} s={22} title="curl, a third request" cmd={CMD_ROOT} at="third" lines={[{t: REFUSED, at: 'third', d: 42, c: C.red}]} />
    {/* main's joins */}
    {S.on('wait0') ? <Lab x={960} y={CY - 18} s={26} c={MAINC} o={S.ease('wait0', 12)}>main joins:</Lab> : null}
    <Svg>
      {S.on('wait0') ? [0, 1, 2, 3].map(i => {
        const st = S.f >= stopAt[i] ? smooth((S.f - stopAt[i]) / 10) : 0;
        const busy = i === 1 && S.on('w1') && !S.on('stop1');
        return <g key={i} opacity={S.ease('wait0', 12, i * 3)}>
          <circle cx={CX(i) + 4} cy={CY + 6} r={36} fill="#000" opacity={0.35} />
          <circle cx={CX(i)} cy={CY} r={36} fill={lerpC(WC[i], '#3a3f4a', st * 0.7)} stroke={dk(WC[i], 0.4)} strokeWidth={3} />
          <text x={CX(i)} y={CY + 11} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={800} fill="#14161b">{i}</text>
          {busy ? <circle cx={CX(i)} cy={CY} r={46 + 4 * Math.sin(S.f * 0.3)} fill="none" stroke={WC[1]} strokeWidth={3} opacity={0.7} /> : null}
          {st > 0 ? <g transform={`translate(${CX(i) + 28},${CY - 28}) scale(${st})`}><circle r={14} fill={C.green} /><path d="M-6,0 L-2,5 L7,-5" stroke="#10301f" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g> : null}
        </g>;
      }) : null}
      {joinO > 0 ? <g opacity={joinO} transform={`translate(${lerp(CX(0), CX(1), jx)},${CY + 56})`}>
        <path d="M0,-6 L16,20 L-16,20 Z" fill={MAINC} />
      </g> : null}
    </Svg>
    {S.on('last', 26) ? <Lab x={CX(1.5)} y={CY + 64} s={24} c={MAINC} center o={S.ease('last', 12, 26)}>all four joined</Lab> : null}
  </>);
};
const lerpC = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};

// ------------------------------------------------------------------ S0502 Printed isn't received
// Two lanes of events along a time line (an illustration): worker 1's on top, worker 0's below.
const LANE_X0 = 330, LANE_X1 = 1200, OY = 110;
type Ev = {x: number; t: string; c?: string};
export const S0502: React.FC = () => {
  const S = useS();
  const lanes: {id: number; y: number; at: K; ev: Ev[]; printAt: number}[] = [
    {id: 1, y: 420 + OY, at: 'after', ev: [{x: 390, t: 'lock'}, {x: 500, t: 'recv: job', c: C.green}, {x: 610, t: 'unlock'}, {x: 1110, t: 'print', c: C.gold}], printAt: 3},
    {id: 0, y: 610 + OY, at: 'isnt', ev: [{x: 700, t: 'lock'}, {x: 810, t: 'recv: Err', c: C.red}, {x: 920, t: 'unlock'}, {x: 1010, t: 'print', c: C.gold}], printAt: 3},
  ];
  const evAt = (l: number, k: number): [K, number] => l === 0 ? ['after', k < 3 ? 8 + k * 10 : 70] : ['isnt', 8 + k * 10];
  const closeX = 655;
  const termX = 1300, termY = 452 + OY, TS = 22, lh = TS * LH;
  const rowY = (i: number) => termY + TAB_H + PAD_Y + (i + 0.5) * lh;
  const rowEnd = (t: string) => termX + 32 + t.length * TS * 0.6 + 14;
  const link = S.ease('line', 16);
  return (<>
    <H at="keep" color={C.gold}>Printed isn't received</H>
    {S.on('after') ? <Lab x={100} y={214} s={30} c={C.text} o={S.ease('after', 12)}>a worker prints after it lets go of the lock</Lab> : null}
    <Illus x={1660} y={222} t="illustration" o={S.ease('keep', 10, 10)} />
    <Svg>
      {/* time arrow */}
      <g opacity={S.ease('keep', 12)}>
        <path d={`M${LANE_X0},${716 + OY} L${LANE_X1 + 40},${716 + OY}`} stroke="#59606f" strokeWidth={3} />
        <path d={`M${LANE_X1 + 40},${716 + OY} l-14,-8 v16 Z`} fill="#59606f" />
        <text x={LANE_X1 + 40} y={748 + OY} textAnchor="end" fontFamily={FONT} fontSize={22} fontWeight={600} fill={C.dim}>time</text>
      </g>
      {/* channel closed */}
      {S.on('sent') ? <g opacity={S.ease('sent', 12)}>
        <path d={`M${closeX},${340 + OY} L${closeX},${680 + OY}`} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />
        <text x={closeX} y={328 + OY} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.red}>channel closed</text>
      </g> : null}
      {lanes.map((ln, l) => {
        const c = WC[ln.id];
        return <g key={l} opacity={S.ease('keep', 12, l * 6)}>
          <rect x={LANE_X0} y={ln.y - 22} width={LANE_X1 - LANE_X0} height={44} rx={22} fill={rgba(c, 0.1)} stroke={rgba(c, 0.5)} strokeWidth={2} />
          <text x={LANE_X0 - 24} y={ln.y + 9} textAnchor="end" fontFamily={mono} fontSize={28} fontWeight={700} fill={c}>worker {ln.id}</text>
          {ln.ev.map((e, k) => {
            const [at, d] = evAt(l, k);
            if (!S.on(at, d)) return null;
            const p = S.sp(at, d);
            const hot = k === 1 && S.on('sent') && l === 0;
            return <g key={k} transform={`translate(${e.x},${ln.y})`} opacity={cl01(p * 1.6)}>
              <circle r={14 * (0.6 + 0.4 * p)} fill={e.c ?? c} stroke={dk(e.c ?? c, 0.45)} strokeWidth={3} />
              {hot ? <circle r={24} fill="none" stroke={C.green} strokeWidth={3} /> : null}
              <text y={l === 0 ? -34 : 50} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.text}>{e.t}</text>
            </g>;
          })}
        </g>;
      })}
      {/* worker 1's wait between letting go and printing */}
      {S.on('after', 40) ? <path d={`M${lanes[0].ev[2].x + 22},${lanes[0].y} L${lanes[0].ev[3].x - 22},${lanes[0].y}`} stroke={WC[1]} strokeWidth={3} strokeDasharray="4 8" opacity={S.ease('after', 12, 40)} /> : null}
      {/* print marks joined to the lines they wrote: they cross */}
      {link > 0 ? <g opacity={link}>
        <path d={`M${lanes[0].ev[3].x + 16},${lanes[0].y} C${lanes[0].ev[3].x + 120},${lanes[0].y} ${termX - 110},${rowY(1)} ${termX - 4},${rowY(1)}`} fill="none" stroke={WC[1]} strokeWidth={4} strokeDasharray="600" strokeDashoffset={600 * (1 - link)} />
        <path d={`M${lanes[1].ev[3].x + 16},${lanes[1].y} C${lanes[1].ev[3].x + 140},${lanes[1].y} ${termX - 110},${rowY(0)} ${termX - 4},${rowY(0)}`} fill="none" stroke={WC[0]} strokeWidth={4} strokeDasharray="600" strokeDashoffset={600 * (1 - link)} />
      </g> : null}
    </Svg>
    {/* which happened first */}
    {S.on('sent', 14) ? <Lab x={500} y={466 + OY} s={22} c={C.green} center o={S.ease('sent', 12, 14)}>received first</Lab> : null}
    <Term x={termX} y={termY} s={TS} w={560} title="server" at="isnt" d={30} rows={2}
      lines={[{t: LINE_W0_DISC, at: 'isnt', d: 50, tab: WC[0]}, {t: LINE_W1_JOB, at: 'isnt', d: 62, tab: WC[1]}]} />
    {S.on('line', 20) ? <Lab x={termX} y={termY + TAB_H + 2 * PAD_Y + 2 * lh + 14} s={24} c={WC[1]} o={S.ease('line', 12, 20)}>the line about worker 1's job came late</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 One worker, one waiting (pause)
// The shop with one chair. radialWipe reveals a gold dial round the chair as the clock hand sweeps five seconds.
const SX = 60, SY = 900, SS = 0.78, SW = 1300;
const LYO = shopLayout(1);
const sx = (lx: number) => SX + lx * SS, sy = (ly: number) => SY + ly * SS;
export const S0503: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.14);
  const sweep = S.on('yes') ? cl01((S.f - S.at('yes')) / 150) : 0;
  const tokR = 46;
  const chairX = LYO.stations[0], seatY = CHAIR_SIT.feet - CHAIR_SIT.seat - tokR + 6;
  const bx = benchSeats(3)[0], bSeatY = BENCH_SIT.feet - BENCH_SIT.seat - tokR + 4;
  // tokens: /sleep comes in on "sleep" and sits in the chair; / comes in on "then" and waits on the bench
  const inP = (k: K, d = 0) => smooth(S.lin(k, 28, d));
  const doorPt: [number, number] = [LYO.door, -200];
  const p1 = inP('sleep', 6), p2 = inP('then', 6);
  const done1 = S.ease('finish', 16);
  const move2 = smooth(S.lin('takes', 22));
  const done2 = S.ease('takes', 14, 34);
  const sleepTok = {x: lerp(doorPt[0], chairX, p1), y: lerp(doorPt[1], seatY - 0, p1) - Math.sin(p1 * Math.PI) * 90};
  const rootHome = {x: LYO.bench + bx, y: bSeatY};
  const rootTok = {x: lerp(lerp(doorPt[0], rootHome.x, p2), chairX, move2), y: lerp(lerp(doorPt[1], rootHome.y, p2), seatY, move2) - Math.sin(p2 * Math.PI) * 80 - Math.sin(move2 * Math.PI) * 110};
  const doorOpen = Math.max(Math.sin(cl01(S.lin('sleep', 30)) * Math.PI), Math.sin(cl01(S.lin('then', 30)) * Math.PI)) * 0.7;
  const turn = S.ease('main', 18);
  const swing = wob(S.f - S.at('main', 18), 40, 0.5) * 8;
  const apron = S.ease('only', 20, 10);
  // the chair's centre on the frame, for the dial
  const CXs = sx(chairX), CYs = sy(-210);
  const R0 = 250;
  const bump = S.on('stops') ? S.f - S.at('stops') : -1;
  return (<>
    <div style={{opacity: dim}}><H at="one" color={C.blue}>One worker, one waiting</H></div>
    <Svg>
      <RoomClip x={SX} y={SY} s={SS} w={SW}>
        <Shop x={SX} y={SY} s={SS} w={SW} chairs={1} lamps={[1]} hooks aprons={[apron]} sign={{turn, swing}} open={doorOpen}>
          {/* a third request, turned away at the closed door */}
          {bump >= 0 && bump < 70 ? <g transform={`translate(${LYO.door + 4 * Math.sin(bump * 0.8) * Math.exp(-bump / 20)},${-330})`} opacity={cl01(bump / 6) * (1 - cl01((bump - 50) / 20))}><Token x={0} y={0} r={36} kind="root" /></g> : null}
          {/* the barber */}
          <Person x={chairX + 170} y={0} c={WORKER[0]} hl={[-120, -210]} hr={[-60, -170]} />
          {/* the customers */}
          {S.on('then', 6) && done2 < 1 ? <Token x={rootTok.x} y={rootTok.y} r={tokR} kind="root" lit={S.on('throw') && !S.on('takes') ? S.ease('throw', 10) : S.on('queue') && !S.on('ask') ? S.ease('queue', 10) : 0} o={cl01(p2 * 3) * (1 - done2)} /> : null}
          {S.on('sleep', 6) && done1 < 1 ? <Token x={sleepTok.x} y={sleepTok.y - done1 * 60} r={tokR} kind="sleep" dial={5 * sweep} o={cl01(p1 * 3) * (1 - done1)} /> : null}
        </Shop>
      </RoomClip>
    </Svg>
    {/* the five seconds round the chair: a grey dial, and its gold revealed by the sweep */}
    {S.on('yes') ? <Svg><g opacity={S.ease('yes', 10) * (1 - S.ease('finish', 16))}>
      <circle cx={CXs} cy={CYs} r={R0} fill="none" stroke="#5b6272" strokeWidth={14} opacity={0.6} />
    </g></Svg> : null}
    {S.on('yes') ? <Fx x={CXs - R0 - 20} y={CYs - R0 - 20} w={2 * R0 + 40} h={2 * R0 + 40} style={{opacity: 1}}
      effects={[radialWipe({progress: 1 - sweep, startAngle: 0, center: [0.5, 0.5], direction: 'counterclockwise', feather: 4})]}>
      <svg width={2 * R0 + 40} height={2 * R0 + 40} style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={1 - S.ease('finish', 16)}>
          <circle cx={R0 + 20} cy={R0 + 20} r={R0} fill="none" stroke={C.gold} strokeWidth={14} />
          <circle cx={R0 + 20} cy={R0 + 20} r={R0 - 7} fill={rgba(C.gold, 0.12)} />
        </g>
      </svg>
    </Fx> : null}
    {S.on('yes') ? <Svg><g opacity={S.ease('yes', 10) * (1 - S.ease('finish', 16))}>
      {[0, 1, 2, 3, 4].map(k => { const a = k / 5 * 2 * Math.PI; return <line key={k} x1={CXs + Math.sin(a) * (R0 - 20)} y1={CYs - Math.cos(a) * (R0 - 20)} x2={CXs + Math.sin(a) * (R0 + 20)} y2={CYs - Math.cos(a) * (R0 + 20)} stroke={C.text} strokeWidth={4} opacity={0.7} />; })}
      <line x1={CXs} y1={CYs} x2={CXs + Math.sin(sweep * 2 * Math.PI) * (R0 + 10)} y2={CYs - Math.cos(sweep * 2 * Math.PI) * (R0 + 10)} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
      <circle cx={CXs} cy={CYs} r={10} fill={C.gold} />
    </g></Svg> : null}
    {/* the code and the run */}
    <RustCard x={1120} y={214} s={24} code={ONE_WORKER_NEW} at="one" border={C.blue} hl={[{line: 0, at: 'one', d: 10, color: C.blue, from: 27, to: 28}]} />
    <Illus x={1120} y={312} t="for example" o={S.ease('one', 10, 12)} />
    <Term x={1120} y={362} s={22} w={620} title="server" at="sleep" rows={5}
      lines={[{t: ONE_WORKER_RUN[0], at: 'sleep', d: 30, tab: WC[0]}, {t: ONE_WORKER_RUN[1], at: 'main', tab: MAINC}, {t: ONE_WORKER_RUN[2], at: 'main', d: 14, tab: MAINC},
        {t: ONE_WORKER_RUN[3], at: 'takes', d: 4, tab: WC[0]}, {t: ONE_WORKER_RUN[4], at: 'only', tab: WC[0]}]} />
    {S.on('yes', 108) ? <TerminalCard x={1120} y={660} s={22} title={S.on('yes', 150) ? 'curl / · answered after 5 s' : 'curl /'} cmd={CMD_ROOT} at="yes" d={108} lines={[{t: HTTP_OK, at: 'yes', d: 152, c: C.green}]} /> : null}
    <Question at="ask" x={1110} y={660} w={740}>Does / get its page?</Question>
    <Ring x={1770} y={880} r={58} />
    {S.on('stops') ? <Lab x={sx(LYO.door)} y={sy(-640)} s={24} c={C.red} center o={S.ease('stops', 10) * (1 - S.ease('finish', 12))}>no new jobs</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Graceful
// Two browser cards loading /sleep. The left one (Ctrl-C) stays grey and blank; saturation brings the right one's
// colour up as its page arrives after five seconds.
export const S0504: React.FC = () => {
  const S = useS();
  const BW = 800, BH = 420, LX = 100, RX = 1020, BY = 262;
  const t0 = S.at('slow'), arrive = t0 + 150;
  const sec = S.on('slow') ? Math.min(5, (S.f - t0) / 30) : 0;
  const pageO = cl01((S.f - (arrive - 40)) / 40);
  const sat = cl01((S.f - (arrive - 60)) / 60);
  const loadingR = S.f < arrive ? S.f * 14 : undefined;
  const loadingL = !S.on('ctrl') ? S.f * 14 : undefined;
  const exitP = S.ease('exit', 14);
  return (<>
    <H at="grace" color={C.green}>Graceful</H>
    <Lab x={LX} y={208} s={30} c={C.red} o={S.ease('grace', 12)}>Ctrl-C</Lab>
    <Lab x={RX} y={208} s={30} c={C.green} o={S.ease('grace', 12)}>graceful shutdown</Lab>
    {/* left: grey from the start, and stays blank */}
    <div style={{position: 'absolute', left: LX, top: BY, width: BW, height: BH, filter: 'grayscale(1)', opacity: S.ease('grace', 12)}}>
      <Browser x={0} y={0} w={BW} h={BH} s={0.9} url="127.0.0.1:7878/sleep" page="blank" loading={loadingL} />
    </div>
    {/* right: saturation follows the page in */}
    <Fx x={RX} y={BY} w={BW} h={BH} effects={[saturation({amount: sat})]}>
      <Browser x={0} y={0} w={BW} h={BH} s={0.9} url="127.0.0.1:7878/sleep" page="hello" pageO={pageO} loading={loadingR} tab={S.f >= arrive ? 'Hello!' : undefined}>
        {pageO < 1 ? <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - pageO}}><Dial x={BW / 2} y={140} r={60} sec={sec} c={C.gold} /></svg> : null}
      </Browser>
    </Fx>
    {/* what curl saw */}
    {/* both requests go out with the browsers'; each card's answer comes when its story says */}
    {S.on('slow') ? <div style={{filter: 'grayscale(1)'}}><TerminalCard x={LX} y={712} s={22} title="curl" cmd={CMD_SLEEP} at="slow" lines={[{t: EMPTY_REPLY, at: 'ctrl', d: 18, c: C.red}]} /></div> : null}
    {S.on('slow') ? <TerminalCard x={RX} y={712} s={22} title={S.f >= arrive ? 'curl · answered after 5 s' : 'curl'} cmd={CMD_SLEEP} at="slow" d={6} lines={[{t: HTTP_OK, at: arrive + 4, c: C.green}]} /> : null}
    {S.on('exit') ? <div style={{position: 'absolute', left: RX + 520, top: 740 - (1 - exitP) * 40, opacity: exitP, fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.green, background: rgba(C.green, 0.1), border: `2.5px solid ${rgba(C.green, 0.7)}`, borderRadius: 12, padding: '6px 18px'}}>exit 0</div> : null}
    {S.on('exit', 10) ? <Illus x={RX + 520} y={810} t="for example" o={S.ease('exit', 10, 10)} /> : null}
    {S.on('jobs') ? <Lab x={960} y={912} s={30} c={C.text} center o={S.ease('jobs', 12)}>
      the jobs run exactly as before<span style={{color: C.green, opacity: S.ease('ending', 12)}}>{' · only the ending is new'}</span>
    </Lab> : null}
  </>);
};
