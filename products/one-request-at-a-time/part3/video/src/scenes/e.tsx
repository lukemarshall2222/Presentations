// "Joining isn't stopping": S0401 (waiting forever), S0402 (close the channel first), S0403 (the unwrap at the
// end, pause) and S0404 (breaking out).
import React, {useMemo} from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, paintRust, ADV, LH} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Term, LoopTrack, PageIcon, Hand, WC, MAINC, lerp, cl01, smooth, wob, mono} from '../world';
import {Door, Bench, Bell, Person, Token, BELL_SPOT, BELL_GRIP, BENCH_SIT, MAIN_C, DOOR_W, DOOR_H} from '../shop';
import {HANG_OUT, POOL_OPTION, SOME_SENDER, EXEC_LINE, WORKER_LINE, PANICS, MATCH_LOOP} from '../code';

const PAD_X = 32, PAD_Y = 22, TAB_H = 46;

/** A small rounded chip of text. */
const Chip: React.FC<{x: number; y: number; c: string; o?: number; s?: number; size?: number; children: React.ReactNode; origin?: string}> = ({x, y, c, o = 1, s = 1, size = 30, children, origin = '0 50%'}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${s})`, transformOrigin: origin}}>
    <div style={{fontFamily: FONT, fontSize: size, fontWeight: 800, color: c, background: rgba(c, 0.12), border: `2.5px solid ${rgba(c, 0.7)}`, borderRadius: 14, padding: '8px 22px', whiteSpace: 'nowrap'}}>{children}</div>
  </div>
);
/** A green tick in a disc. */
const Tick: React.FC<{x: number; y: number; o?: number; r?: number}> = ({x, y, o = 1, r = 20}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle r={r} fill={C.green} stroke="#1d5a3c" strokeWidth={3} /><path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.38} L${r * 0.5},${-r * 0.35}`} fill="none" stroke="#10301f" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// ------------------------------------------------------------------ S0401 Waiting forever
export const S0401: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 220, TW = 800, TS = 28, ROWS = 6, TH = TAB_H + 2 * PAD_Y + ROWS * TS * LH;
  const bars = S.ease('forever', 26);
  const sitsF = S.at('sits'), eightF = S.at('eight', 14);
  // a time-lapse counter: it reaches 8 s on "Eight seconds later", then keeps going at the real rate
  const sec = S.f < sitsF ? 0 : S.f < eightF ? 8 * smooth((S.f - sitsF) / (eightF - sitsF)) : 8 + (S.f - eightF) / 30;
  const blink = S.on('sits') && Math.floor((S.f - sitsF) / 15) % 2 === 0;
  const RX = 1060, RY = 806, RR = 128;
  const ringIn = S.ease('round', 18);
  const a = S.on('round') ? (S.f - S.at('round')) * 0.1 : 0;
  const dots = '.'.repeat(1 + (Math.floor(Math.max(0, S.f - S.at('joinw')) / 10) % 3));
  return (<>
    <H at="builds" color={C.blue}>It just sits there</H>
    {S.on('builds') ? <Chip x={1000} y={222} c={C.green} o={S.ease('builds', 12)} s={0.8 + 0.2 * S.sp('builds')}>compiles · no warnings</Chip> : null}
    {/* the server's terminal; tvSignalOff turns its picture into colour bars on "wait forever" */}
    <Fx x={TX} y={TY} w={TW} h={TH} effects={[tvSignalOff({amount: bars})]}>
      <Term x={0} y={0} s={TS} w={TW} cmd="cargo run" cmdAt="run" at="run" rows={ROWS} title="server"
        lines={[{t: HANG_OUT[0], at: 'run', d: 44, tab: WC[0]}, {t: HANG_OUT[1], at: 'sd', tab: MAINC}, {t: HANG_OUT[2], at: 'sdw', tab: MAINC}, {t: HANG_OUT[3], at: 'sdw', d: 24, tab: WC[2]}]}>
        {blink ? <div style={{position: 'absolute', left: PAD_X, top: TAB_H + PAD_Y + 5 * TS * LH + TS * 0.15, width: TS * ADV, height: TS * 1.2, background: rgba(C.text, 0.85)}} /> : null}
      </Term>
    </Fx>
    <Illus x={TX} y={TY + TH + 16} t="one run; yours will differ" o={S.ease('sdw', 10, 30)} />
    {/* both requests answered */}
    <Svg>
      {[0, 1].map(i => S.on('run', 30 + i * 18) ? <g key={i} transform={`translate(${1070 + i * 140},${388}) scale(${0.85 + 0.15 * S.sp('run', 30 + i * 18)})`} opacity={S.ease('run', 10, 30 + i * 18)}>
        <PageIcon w={96} h={124} fill={1} /><Tick x={40} y={52} r={20} />
      </g> : null)}
      {/* the counter */}
      {S.on('sits') ? <g transform="translate(1560,372)" opacity={S.ease('sits', 12)}>
        <circle r={92} fill="#000" opacity={0.35} transform="translate(6,10)" />
        <circle r={92} fill="#20242c" stroke="#3a404d" strokeWidth={4} />
        <circle r={74} fill="none" stroke="#2b303b" strokeWidth={14} />
        <circle r={74} fill="none" stroke={sec >= 8 ? C.gold : C.blue} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 74 * Math.min(1, sec / 10)} 1000`} transform="rotate(-90)" />
        <text y={18} textAnchor="middle" fontFamily={FONT} fontSize={52} fontWeight={800} fill={C.text}>{Math.floor(sec)} s</text>
      </g> : null}
    </Svg>
    {S.on('run', 66) ? <Lab x={1000} y={470} s={26} c={C.green} o={S.ease('run', 12, 66)}>both answered: 200 OK</Lab> : null}
    {S.on('eight', 16) ? <Lab x={1560} y={484} s={26} c={C.gold} center o={S.ease('eight', 12, 16)}>still running after 8 s</Lab> : null}
    {/* main's join, waiting; then worker 0's loop, with no way out */}
    {S.on('joinw') ? <div style={{position: 'absolute', left: 120, top: 748, width: 380, opacity: S.ease('joinw', 12), transform: `translateX(${(1 - S.ease('joinw', 14)) * -30}px)`, background: rgba(MAINC, 0.08), border: `2.5px solid ${rgba(MAINC, 0.7)}`, borderRadius: 16, padding: '14px 22px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: mono, fontSize: 30, fontWeight: 700, color: MAINC}}>main: join()</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 4}}>waiting for worker 0{dots}</div>
    </div> : null}
    <Svg>
      {S.on('round') ? <g opacity={ringIn}>
        <path d={`M512,806 L${RX - RR - 40},806`} stroke={MAINC} strokeWidth={4} strokeDasharray="12 10" opacity={0.7} />
        <rect x={RX - RR - 44} y={776} width={8} height={60} rx={3} fill="#8a93a6" />
        <g transform={`translate(${RX},${RY}) scale(${0.9 + 0.1 * ringIn}) translate(${-RX},${-RY})`}>
          <LoopTrack cx={RX} cy={RY} r={RR} a={a} c={C.blue} />
        </g>
        <text x={RX} y={RY + 10} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={C.blue}>worker 0</text>
      </g> : null}
    </Svg>
    {S.on('round', 30) ? <Lab x={RX + RR + 60} y={RY - 46} s={28} c={C.red} o={S.ease('round', 12, 30)} w={460}>no way out of its loop</Lab> : null}
    {S.on('round', 44) ? <Lab x={RX + RR + 60} y={RY + 4} s={24} c={C.dim} o={S.ease('round', 12, 44)} w={460}>recv() waits for the next job</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 Close the channel first
// The code card on the left; on the right the door (the sender) with its sign, fitted into a Some(…) frame.
const PS = 22, PX = 100, PY = 200;
const PL = POOL_OPTION.split('\n');
export const S0402: React.FC = () => {
  const S = useS();
  const DX = 1400, DY = 690, DS = 0.8;
  const fw = (DOOR_W + 44) * DS, fh = (DOOR_H + 22) * DS;
  // the sign: turned to Closed on "close"; back to Open while the order is swapped; Closed again after
  const swapIn = smooth(S.lin('swap', 18)), swapOut = smooth(S.lin('waits', 14, 40));
  const swapP = swapIn * (1 - swapOut);
  const turn = cl01(S.ease('close', 20) - swapP);
  const swing = wob(S.f - S.at('close', 20), 40, 0.5) * 8 + wob(S.f - S.at('waits', 54), 24, 0.5) * 8;
  // the door, lifted out of its frame on "leaving None", back in for the swap, out again after
  const out = cl01(smooth(S.lin('none', 22)) - swapP);
  const ddx = out * 330, ddy = -out * 40, dsc = 1 - out * 0.28, drot = out * 4;
  const frameO = S.ease('opt', 14);
  const owner = swapP;
  const g0 = (i: number) => PAD_Y + i * PS * LH;
  // the swap: line 7 (drop) moves below the loop; lines 9..13 move up two
  const lineDiv = (t: string, row: number, k: number, hl?: string) => (
    <div key={k} style={{position: 'absolute', left: PAD_X - 14, top: 2 + row * PS * LH, height: PS * LH, lineHeight: `${PS * LH}px`, paddingLeft: 6, paddingRight: 8, fontFamily: mono, fontSize: PS, whiteSpace: 'pre', color: R.ident, background: hl ? rgba(hl, 0.16) : undefined, borderRadius: 6}}>{paintRust(t)}</div>
  );
  return (<>
    <H at="end" color={C.blue}>Close the channel first</H>
    <RustCard x={PX} y={PY} s={PS} code={POOL_OPTION} at="end" border={C.blue}
      lineAt={[undefined, undefined, undefined, undefined, undefined, undefined, undefined, 'first']}
      hl={[{line: 7, at: 'first', out: 'opt', color: C.gold, from: 8, to: 33}, {line: 2, at: 'opt', out: 'drop', color: C.violet, from: 12, to: 36},
        {line: 7, at: 'drop', color: C.gold, from: 8, to: 33}, {line: 7, at: 'none', color: C.violet, from: 24, to: 31}]}>
      {swapP > 0.001 ? <div style={{position: 'absolute', left: 8, top: g0(7) - 2, width: 820, height: 7 * PS * LH + 4, background: R.code, opacity: Math.min(1, swapP * 4)}}>
        {lineDiv(PL[7], 7 + 6 * swapP - 7, 0, C.gold)}
        {[9, 10, 11, 12, 13].map(i => lineDiv(PL[i], i - 2 * swapP - 7, i))}
      </div> : null}
    </RustCard>
    <RustCard x={100} y={800} s={22} code={SOME_SENDER} at="new" title="ThreadPool::new" border={C.violet} hl={[{line: 0, at: 'new', d: 10, color: C.violet, from: 8, to: 20}]} />
    <RustCard x={470} y={800} s={22} code={EXEC_LINE} at="exec" title="ThreadPool::execute" border={C.violet} hl={[{line: 0, at: 'exec', d: 14, color: C.violet, from: 11, to: 29}]} />
    <Svg>
      {/* the Some(…) frame */}
      {frameO > 0 ? <g opacity={frameO}>
        <rect x={DX - fw / 2 - 20} y={DY - fh - 22} width={fw + 40} height={fh + 34} rx={16} fill={rgba(C.violet, 0.06)} stroke={C.violet} strokeWidth={4} strokeDasharray="14 10" />
      </g> : null}
      {/* the empty doorway once the door is out */}
      {out > 0 ? <g opacity={out}><rect x={DX - DOOR_W * DS / 2} y={DY - DOOR_H * DS} width={DOOR_W * DS} height={DOOR_H * DS} fill="#0a0b0e" stroke="#2a2e37" strokeWidth={3} /></g> : null}
      <g transform={`translate(${DX + ddx},${DY + ddy}) rotate(${drot}) scale(${dsc}) translate(${-DX},${-DY})`}>
        <Door x={DX} y={DY} s={DS} sign={{turn, swing}} />
      </g>
      {owner > 0.01 ? <g opacity={owner}><Person x={1720} y={DY} s={0.72} c={MAIN_C} hl={[-56, -150]} hr={[56, -150]} /></g> : null}
    </Svg>
    {frameO > 0 ? <Lab x={DX} y={DY - fh - 66} s={28} c={C.violet} center mono o={frameO}>{out > 0.5 ? 'None' : 'Some(…)'}</Lab> : null}
    {S.on('last') ? <Lab x={DX + ddx} y={DY + 22 + ddy * 0.5} s={24} c={C.blue} center o={S.ease('last', 12)}>the sender</Lab> : null}
    {S.on('waits') && owner > 0.01 ? <>
      <Lab x={1600} y={DY + 70} s={24} c={C.gold} o={S.ease('waits', 10) * owner} w={260}>still running after 8 s</Lab>
      <Illus x={1600} y={DY + 108} t="for example" o={S.ease('waits', 10) * owner} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 The unwrap at the end (pause)
const BX = 520, BFL = 900, BS = 1.25, BELL_S = 2.0;
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.14);
  const bellX = BX + BELL_SPOT[0] * BS, bellY = BFL + BELL_SPOT[1] * BS;  // the bell's lip, standing on the bench
  const lift = S.ease('first', 16) * 34;           // the first worker picks it up to take a job
  const tremble = S.on('every') && !S.on('unwrap') ? Math.sin(S.f * 1.7) * 1.6 * S.ease('every', 10) : 0;
  const ly = bellY - lift;
  const gx = bellX + BELL_GRIP[0] * BELL_S, gy = ly + BELL_GRIP[1] * BELL_S;
  const shT = S.on('unwrap') ? Math.min(1.5, (S.f - S.at('unwrap')) / 30 * 0.9) : 0;
  const FXX = bellX - 230, FXY = gy - 150, FXW = 460, FXH = 420;
  // the first hand lets go on "marked as poisoned"; three more reach in on "the other three"
  const away = S.ease('mark', 18);
  const reachK = (i: number) => S.ease('others', 16, i * 10);
  const others = [{c: WC[1], to: [bellX + 150, ly - 150], dir: -10}, {c: WC[2], to: [bellX - 150, ly - 110], dir: 195}, {c: WC[3], to: [bellX + 150, ly - 30], dir: 15}]
    .map(h => ({...h, from: [h.to[0] + 260 * Math.cos(h.dir * Math.PI / 180), h.to[1] + 260 * Math.sin(h.dir * Math.PI / 180)]}));
  return (<>
    <div style={{opacity: dim}}><H at="suppose" color={C.red}>The unwrap at the end</H></div>
    <RustCard x={100} y={214} s={28} code={WORKER_LINE} at="suppose" border={C.red}
      hl={[{line: 0, at: 'recv', color: C.red, from: 34, to: 50}]} />
    <Svg>
      <Bench x={BX} y={BFL} s={BS} />
      {/* two requests on the bench, then served */}
      {[0, 1].map(i => S.on('two', i * 8) ? <Token key={i} x={BX - 200 + i * 92} y={BFL - 150} r={34} kind="root" o={S.ease('two', 10, i * 8) * (1 - S.ease('ask', 14, -10))} /> : null)}
    </Svg>
    {/* a poisoned haze behind the broken bell */}
    {S.on('poison') ? <Svg><defs><radialGradient id="poisonhaze"><stop offset="0" stopColor={C.green} stopOpacity={0.4} /><stop offset="1" stopColor={C.green} stopOpacity={0} /></radialGradient></defs>
      <circle cx={bellX} cy={ly - 110} r={230} fill="url(#poisonhaze)" opacity={S.ease('poison', 16)} /></Svg> : null}
    {/* the bell alone, for shatter */}
    <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={shT > 0 ? [shatter({time: shT, pattern: 'glass', repetitions: 8, origin: [0.5, 0.62], center: [0.5, 0.66], radius: 0.5, strength: 2.2, gravity: 0, viscosity: 0.55, rotationSpeed: 0.15, seed: 21})] : []}>
      <svg width={FXW} height={FXH} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${bellX - FXX + tremble},${ly - FXY})`}><Bell x={0} y={0} s={BELL_S} shine={S.on('unwrap') ? 0 : 0.25} /></g>
      </svg>
    </Fx>
    <Svg>
      {/* the first barber's hand on the bell's handle */}
      <Hand x={gx + away * -160} y={gy + 8 + away * -60} dir={200} c={WC[0]} arm={420} o={1 - away} grip={1 - away} />
      {others.map((h, i) => { const k = reachK(i); if (k <= 0) return null; return <Hand key={i} x={lerp(h.from[0], h.to[0], k)} y={lerp(h.from[1], h.to[1], k)} dir={h.dir} c={h.c} arm={240} grip={S.ease('others', 10, i * 10 + 14)} o={cl01(k * 3)} />; })}
    </Svg>
    {S.on('poison') ? <Lab x={bellX} y={BFL + 22} s={28} c={C.green} center o={S.ease('poison', 10)}>the lock is poisoned</Lab> : null}
    {/* the panics, as they print */}
    {S.on('unwrap', 26) ? <>
      <Term x={940} y={380} s={22} w={920} title="stderr" at="unwrap" d={26} rows={5}
        lines={[{t: PANICS[0], at: 'unwrap', d: 32, tab: C.red}, {t: PANICS[1], at: 'others', d: 16, tab: C.red}, {t: PANICS[2], at: 'others', d: 26, tab: C.red}, {t: PANICS[3], at: 'others', d: 36, tab: C.red}, {t: PANICS[4], at: 'main', tab: MAINC, c: MAINC}]} />
      <Illus x={940} y={652} t="for example · output trimmed" o={S.ease('unwrap', 10, 34)} />
    </> : null}
    <Question at="ask" x={900} y={690} w={920}>Two requests, then shutdown. What happens?</Question>
    <Ring x={1760} y={860} r={58} />
  </>);
};

// ------------------------------------------------------------------ S0404 Breaking out
// The loop track from S0401, now with a gate at the match. A tray at its top holds the queue; each lap takes one job.
// When the tray is empty and the channel is closed, recv gives Err: the dot goes to the gate, waits, and on "break"
// the gate opens and the dot takes the spur to join.
const LX = 1430, LY = 548, LR = 158, LAP = 60;
type DotState = {a: number; taken: number; mode: 'run' | 'wait' | 'toGate' | 'park' | 'spur'; sp: number};
export const S0404: React.FC = () => {
  const S = useS();
  const okF = S.at('ok'), errF = S.at('err'), brkF = S.at('brk', 8);
  const track = useMemo(() => {
    const out: DotState[] = [];
    let a = 0, taken = 0, mode: DotState['mode'] = 'run', sp = 0;
    const v = 2 * Math.PI / LAP;
    for (let f = 0; f < 2400; f++) {
      out.push({a, taken, mode, sp});
      if (mode === 'run') {
        const na = a + v;
        if (Math.floor(na / (2 * Math.PI)) > Math.floor(a / (2 * Math.PI)) && f >= okF) {
          // at the top: recv
          if (taken < 2) { taken++; a = na; }
          else { a = Math.ceil(a / (2 * Math.PI)) * 2 * Math.PI; mode = f >= errF ? 'toGate' : 'wait'; }
        } else a = na;
      } else if (mode === 'wait') { if (f >= errF) mode = 'toGate'; }
      else if (mode === 'toGate') {
        const target = Math.floor(a / (2 * Math.PI)) * 2 * Math.PI + Math.PI;
        a = Math.min(target, a + v); if (a >= target) mode = 'park';
      } else if (mode === 'park') { if (f >= brkF) mode = 'spur'; }
      else if (mode === 'spur') sp = Math.min(1, sp + 1 / 40);
    }
    return out;
  }, [okF, errF, brkF]);
  const st = track[Math.min(track.length - 1, S.f)];
  const tray = S.ease('recv', 12);
  const gate = S.ease('match', 14);
  const open = S.ease('brk', 14);
  const spur = S.ease('brk', 20);
  const sx = LX + 230, sy = LY + LR + 170;
  const ended = S.ease('ends', 14);
  return (<>
    <H at="so" color={C.green}>Breaking out</H>
    <RustCard x={100} y={214} s={24} code={MATCH_LOOP} at="so" border={C.green}
      hl={[{line: 0, at: 'recv', out: 'match', color: C.blue, from: 0, to: 46}, {line: 2, at: 'match', color: C.gold, from: 0, to: 13},
        ...[3, 4, 6, 7].map((l, k) => ({line: l, at: 'ok', d: k * 3, out: 'err', color: C.green})),
        ...[8, 9, 10, 11].map((l, k) => ({line: l, at: 'err', d: k * 3, color: C.red})),
        {line: 10, at: 'brk', color: C.gold, from: 8, to: 14}]} />
    <Svg>
      <LoopTrack cx={LX} cy={LY} r={LR} a={st.a} c={C.blue} gate={gate} open={open} spur={spur} sp={st.mode === 'spur' ? st.sp : 0} sx={sx} sy={sy}
        stop={<g transform={`translate(${sx},${sy})`}>
          <rect x={-8} y={-44} width={150} height={88} rx={14} fill={rgba(MAINC, 0.08 + 0.12 * ended)} stroke={MAINC} strokeWidth={3} />
          <text x={67} y={12} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill={MAINC}>join</text>
        </g>} />
      {gate > 0 ? <text x={LX - 80} y={LY + LR + 44} textAnchor="end" fontFamily={mono} fontSize={24} fontWeight={700} fill={C.gold} opacity={gate}>match</text> : null}
      {/* the queue at the top of the loop: two jobs, taken one per lap */}
      {tray > 0 ? <g opacity={tray} transform={`translate(${LX},${LY - LR - 80})`}>
        <rect x={-104} y={-40} width={208} height={72} rx={14} fill="#000" opacity={0.3} transform="translate(5,7)" />
        <rect x={-104} y={-40} width={208} height={72} rx={14} fill="#20242c" stroke={S.on('empty') ? C.gold : '#4a5162'} strokeWidth={3} />
        {[0, 1].map(i => i >= st.taken ? <Token key={i} x={-46 + i * 62} y={-4} r={24} kind="root" /> : null)}
        <text x={-120} y={6} textAnchor="end" fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.dim}>queue</text>
        {S.on('err') ? <text x={66} y={6} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={800} fill={C.red} opacity={S.ease('err', 10)}>closed</text> : null}
      </g> : null}
      {S.on('ok') && st.mode !== 'spur' && st.mode !== 'park' ? <text x={LX + LR + 44} y={LY + 10} fontFamily={mono} fontSize={24} fontWeight={700} fill={C.green} opacity={S.ease('ok', 10) * (1 - S.ease('err', 10))}>Ok: round again</text> : null}
      {S.on('err') ? <text x={LX - 80} y={LY + LR + 80} textAnchor="end" fontFamily={mono} fontSize={24} fontWeight={700} fill={C.red} opacity={S.ease('err', 10)}>Err: break</text> : null}
    </Svg>
    {S.on('ends') ? <Lab x={sx - 330} y={sy + 46} s={24} c={MAINC} o={ended} w={330}>the thread ends; join returns</Lab> : null}
    {S.on('empty') ? <Lab x={LX + 124} y={LY - LR - 122} s={24} c={C.gold} o={S.ease('empty', 12)} w={300}>Err only once the queue is empty</Lab> : null}
  </>);
};
