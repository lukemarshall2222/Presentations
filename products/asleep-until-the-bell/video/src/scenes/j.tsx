// Wake rarely (S0801 to S0804) and the close (S0901).
import React from 'react';
import {C, FONT, H, MONO, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {V3} from '../lib3d';
import {Ground, Hut, CommandHut, Gauge} from '../station';
import {Station, allHuts} from '../station3d';
import {Pane, Sum, B, clamp01, ez, lerp, li, smooth, mix} from '../motifs';
import {bakeHourglass, bakeGate, HG_R, PROFILE, R8, GATE, P0, P1, railY} from './bake8';

// ================================================================ S0801 Pegs on the depth gauge
// A gauge of sleep levels, one column per module. The radio and the bus send pegs; the display sends none.
// A marker sinks and stops on the highest peg; the radio pulls its peg and the marker sinks to the bus's.
const GX8 = 980, GY8 = 300, ROWH = 200, COLW = 110;
export const S0801: React.FC = () => {
  const S = useS();
  const Vt = V.veto as {levels: string[]; pegs: Record<string, string | null>};
  const mods = ['radio', 'bus', 'display'];
  const rowOf = (lv: string | null) => lv ? Vt.levels.indexOf(lv) : -1;
  const slotY = (r: number) => GY8 + 100 + r * ROWH, slotX = (c: number) => GX8 + COLW / 2 + c * COLW;
  // the deepest level each module allows: its peg's row; the marker stops on the highest (shallowest) one
  const stopRow = (withRadio: boolean) => Math.min(...mods.filter(m => withRadio || m !== 'radio').map(m => Vt.pegs[m] ? rowOf(Vt.pegs[m]) : Vt.levels.length - 1));
  const pegAt: Record<string, string> = {radio: 'radio', bus: 'bus'};
  const pullOut = ez(S, 'deeply', 18, 8);
  const marker = (() => {
    if (!S.on('asks')) return GY8 - 10;
    const a = lerp(GY8 - 10, slotY(stopRow(true)), ez(S, 'asks', 30, 10));
    return S.on('deeply', 26) ? lerp(slotY(stopRow(true)), slotY(stopRow(false)), ez(S, 'deeply', 30, 26)) : a;
  })();
  const src: Record<string, [number, number]> = {radio: [250, 420], bus: [250, 570]};
  const sending = S.on('radio') && !S.on('deeply', 8);
  return <>
    <H>Who says how deep?</H>
    <Svg>
      <Ground y0={900} seed="s81" ridge={false} />
      {/* the three modules: a radio hut, a bus line, a display hut */}
      <Hut x={250} y={480} w={240} h={140} light={0.9} sign="RADIO" signS={20} seed="r81" pipe={false} glow={false} />
      <line x1={330} x2={330} y1={250} y2={310} stroke="#9aa7b6" strokeWidth={4} />
      {sending ? [0, 1, 2].map(k => <path key={k} d={`M ${346 + k * 14} ${238 - k * 4} q 12 14 0 28`} fill="none" stroke={C.amber} strokeWidth={3} opacity={((S.f / 6 + k) % 3) < 2 ? 0.9 : 0.25} />) : null}
      {[120, 380].map(px => <rect key={px} x={px - 5} y={560} width={10} height={100} fill="#5d3b26" />)}
      <path d="M 110 575 Q 250 605 390 575" stroke="#3b4656" strokeWidth={6} fill="none" />
      {S.on('bus') ? Array.from({length: 4}, (_, k) => { const ph = ((S.f * 0.03) + k / 4) % 1; return <circle key={k} cx={lerp(120, 380, ph)} cy={576 + Math.sin(ph * Math.PI) * 22} r={6} fill={C.amber} />; }) : null}
      <text x={410} y={590} fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.snow}>bus line</text>
      <Hut x={250} y={900} w={240} h={140} light={0.9} sign="DISPLAY" signS={20} seed="d81" pipe={false} glow={false} />
      {/* the gauge: one column per module, one row per level, idle at the top */}
      <rect x={GX8 - 20} y={GY8} width={COLW * 3 + 40} height={ROWH * 3 + 40} rx={16} fill="#0b1422" stroke="#5b6f8c" strokeWidth={3} />
      {Vt.levels.map((lv, r) => <g key={lv}>
        {r > 0 ? <line x1={GX8 - 20} x2={GX8 + COLW * 3 + 20} y1={GY8 + 20 + r * ROWH} y2={GY8 + 20 + r * ROWH} stroke="#2c3b55" strokeWidth={2} /> : null}
        <text x={GX8 + COLW * 3 + 44} y={slotY(r) + 10} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.snow}>{lv}</text>
        {mods.map((m, c) => <circle key={m} cx={slotX(c)} cy={slotY(r)} r={16} fill="#050a12" stroke="#3a4f6c" strokeWidth={2} />)}
      </g>)}
      {mods.map((m, c) => <text key={m} x={slotX(c)} y={GY8 - 16} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.dim} opacity={li(S, 'register', 12)}>{m}</text>)}
      {/* the pegs fly from their module to their slot; the radio's comes out again when it's done sending */}
      {mods.map((m, c) => {
        const lv = Vt.pegs[m]; if (!lv || !pegAt[m]) return null;
        const p = ez(S, pegAt[m], 26, 10);
        if (p <= 0) return null;
        const [sx, sy] = src[m], tx = slotX(c), ty = slotY(rowOf(lv));
        const out = m === 'radio' ? pullOut : 0;
        const x = lerp(sx, tx, p) + out * 140, y = lerp(sy, ty, p) - Math.sin(p * Math.PI) * 120 - out * 70;
        return <rect key={m} x={x - 14} y={y - 30} width={28} height={60} rx={8} fill={C.amber} stroke="#6b4a1c" strokeWidth={3} opacity={1 - out} />;
      })}
      {S.on('register', 10) ? <text x={slotX(2)} y={GY8 + ROWH * 3 + 6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.dim} opacity={li(S, 'register', 12, 10)}>no peg</text> : null}
      {/* the marker sinks down the gauge */}
      {S.on('asks') ? <g opacity={li(S, 'asks', 8)}>
        <polygon points={`${GX8 - 64},${marker - 18} ${GX8 - 26},${marker} ${GX8 - 64},${marker + 18}`} fill={C.ice} />
        <line x1={GX8 - 26} x2={GX8 + COLW * 3 + 20} y1={marker} y2={marker} stroke={C.ice} strokeWidth={3} strokeDasharray="10 6" />
      </g> : null}
    </Svg>
    <Pane at="manager" x={100} y={214} s={26} nowrap>power manager: a table of callbacks</Pane>
    <Pane at="asks" x={640} y={214} s={26} nowrap>each module can rule out deeper levels</Pane>
    <Pane at="radio" x={100} y={962} s={24} nowrap>radio sending → idle only<span style={{opacity: li(S, 'bus', 10)}}>; bus busy → deep sleep at most</span></Pane>
    <Pane at="deeply" x={930} y={962} s={24} nowrap>sleep as deep as the most cautious allows</Pane>
    <Illus x={520} y={840} t="illustration" />
  </>;
};

// ================================================================ S0802 The hourglass on the lever
// Matter.js hourglasses on trip levers wired to the restart switch. Left: kept running; an alarm at 6 s of 8 s wakes the
// command hut, which turns it over with sand to spare. Right: laid on its side; the sand stops, and so does the protection.
const Glass: React.FC<{cx: number; cy: number; th: number; grains: {x: number; y: number}[]}> = ({cx, cy, th, grains}) => {
  const L = PROFILE.map(([x, y]) => `${x},${y}`).join(' '), Rr = PROFILE.map(([x, y]) => `${-x},${y}`).reverse().join(' ');
  return <g transform={`translate(${cx},${cy}) rotate(${th * 180 / Math.PI})`}>
    <polygon points={`${L} ${Rr}`} fill={rgba('#cfe0ef', 0.12)} />
    {grains.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={HG_R + 0.6} fill={C.amber} />)}
    <polygon points={`${L} ${Rr}`} fill="none" stroke="#cfe0ef" strokeWidth={4} strokeLinejoin="round" />
    <rect x={-124} y={-192} width={248} height={22} rx={6} fill="#8a5a3b" /><rect x={-124} y={170} width={248} height={22} rx={6} fill="#8a5a3b" />
    {[-112, 112].map(x => <rect key={x} x={x - 5} y={-172} width={10} height={344} fill="#6a4329" />)}
  </g>;
};
const Lever: React.FC<{x: number; y: number}> = ({x, y}) => <g>
  <polygon points={`${x - 160},${y} ${x + 160},${y} ${x + 150},${y + 18} ${x - 150},${y + 18}`} fill="#7b5034" />
  <polygon points={`${x - 18},${y + 18} ${x + 18},${y + 18} ${x},${y + 50}`} fill="#4a2e1c" />
</g>;
export const S0802: React.FC = () => {
  const S = useS();
  const W8 = V.watchdog;
  const frames = Math.ceil(S.dur) + 4;
  const run = S.at('run'), sideAt = S.at('side');
  const A = React.useMemo(() => bakeHourglass(frames, run, null, W8.wake_s, W8.timeout_s), [frames, run]);
  const Bq = React.useMemo(() => bakeHourglass(frames, run, sideAt, W8.wake_s, W8.timeout_s), [frames, run, sideAt]);
  const k = Math.min(frames - 1, S.f);
  const LX = 640, RX = 1340, LY = 800;
  const ringing = A.alarms.find(a => S.f >= a && S.f < a + 36);
  const woke = A.alarms.some(a => S.f >= a && S.f < a + 66);
  const el = A.el[k];
  const two = li(S, 'choose', 14);
  const dialA = (s: number) => (-90 + 360 * s / W8.timeout_s) * Math.PI / 180;
  const sideP = clamp01(Bq.th[k] / (Math.PI / 2));
  const CKX = 250, CKY = 440;
  return <>
    <H>The watchdog at night</H>
    <Svg>
      <Ground y0={850} seed="s82" ridge={false} />
      {/* the restart switch, wired to both levers */}
      <rect x={930} y={790} width={150} height={60} rx={8} fill="#1c2e48" stroke="#5b6f8c" strokeWidth={2} />
      <text x={1005} y={830} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.red}>RESTART</text>
      <path d={`M ${LX + 160} ${LY + 8} Q ${LX + 220} ${LY + 40} 930 820`} stroke="#3b4656" strokeWidth={4} fill="none" />
      {two > 0 ? <path d={`M ${RX - 160} ${LY + 8} Q ${RX - 220} ${LY + 40} 1080 820`} stroke="#3b4656" strokeWidth={4} fill="none" opacity={two} /> : null}
      {/* the left glass: kept running */}
      <Lever x={LX} y={LY} />
      <Glass cx={LX} cy={LY - 192} th={A.th[k]} grains={A.S[k]} />
      {/* the alarm clock: set to ring at 6 s of the 8 s */}
      {S.on('wake') ? <g transform={`translate(${CKX},${CKY})`} opacity={li(S, 'wake', 12)}>
        <circle r={70} fill="#e9e2d2" stroke="#5d3b26" strokeWidth={6} />
        {Array.from({length: W8.timeout_s}, (_, i) => { const a = dialA(i); return <line key={i} x1={58 * Math.cos(a)} y1={58 * Math.sin(a)} x2={47 * Math.cos(a)} y2={47 * Math.sin(a)} stroke={C.ink} strokeWidth={3} />; })}
        <path d={`M ${52 * Math.cos(dialA(W8.wake_s))} ${52 * Math.sin(dialA(W8.wake_s))} A 52 52 0 0 1 ${52 * Math.cos(dialA(W8.timeout_s) - 0.001)} ${52 * Math.sin(dialA(W8.timeout_s) - 0.001)}`} fill="none" stroke={C.red} strokeWidth={8} opacity={0.7} />
        <line x1={0} y1={0} x2={44 * Math.cos(dialA(Math.min(el, W8.timeout_s)))} y2={44 * Math.sin(dialA(Math.min(el, W8.timeout_s)))} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
        <circle r={7} fill={C.ink} />
        <text x={0} y={106} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.snow}>alarm: {W8.wake_s} s of {W8.timeout_s} s</text>
        {ringing !== undefined ? [1, 2].map(q => <path key={q} d={`M ${72 + q * 14} -30 q 14 30 0 60 M ${-72 - q * 14} -30 q -14 30 0 60`} fill="none" stroke={C.amber} strokeWidth={4} opacity={((S.f - ringing) % 8) < 5 ? 1 : 0.3} />) : null}
      </g> : null}
      <CommandHut x={CKX} y={850} w={240} awake={woke ? 1 : 0.12} seed="c82" sign={false} smoke={0} />
      {/* the right glass: laid on its side for the night */}
      {two > 0 ? <g opacity={two}>
        <Lever x={RX} y={LY} />
        <Glass cx={RX} cy={lerp(LY - 192, LY - 124, sideP)} th={Bq.th[k]} grains={Bq.S[k]} />
      </g> : null}
      {S.on('side', 24) ? <g transform={`translate(${RX},${520}) rotate(-5)`} opacity={li(S, 'side', 12, 24)}><rect x={-130} y={-28} width={260} height={48} rx={6} fill="#e9e2d2" stroke="#8a7a5e" strokeWidth={2} />
        <text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.red}>no safety net</text></g> : null}
    </Svg>
    <Pane at="run" x={100} y={214} s={24} nowrap>watchdog on while asleep: costs power, and you must wake to feed it</Pane>
    <Pane at="side" x={1000} y={276} s={24} nowrap>off while asleep: no safety net</Pane>
    <Pane at="wake" x={100} y={276} s={24} nowrap>if on: a timer wakes you first (wake at {W8.wake_s} s, timeout {W8.timeout_s} s)</Pane>
    <Illus x={724} y={283} t="for example" at="wake" />
  </>;
};

// ================================================================ S0803 One opening, two jobs
// Matter.js: job balls roll down a rail to the command hut's gate. Every opening is a wake-up and costs a puff of warm-up fuel.
export const S0803: React.FC = () => {
  const S = useS();
  const Wk = V.wakeups;
  const frames = Math.ceil(S.dur) + 4;
  const spawn = [S.at('two'), S.at('timers', -6), S.at('timers', 32), S.at('ride', 20), S.at('ride', 44)];
  const job = ['A', 'A', 'B', 'A', 'B'];
  const fixedFrom = S.at('ride', 20), fixedOpens = [S.at('awake', 10)];
  const Gb = React.useMemo(() => bakeGate(frames, spawn, fixedFrom, fixedOpens), [frames, spawn.join(','), fixedFrom, fixedOpens.join(',')]);
  const k = Math.min(frames - 1, S.f);
  const open = Gb.open[k];
  const lastOpen = [...Gb.opens].reverse().find(o => o <= S.f);
  const puff = lastOpen !== undefined ? 1 - clamp01((S.f - lastOpen) / 45) : 0;
  // the timer that rang for each opening: A for the example, A then B for the two timers, A for the shared one
  const rang = (i: number) => Gb.opens.some((o, n) => S.f >= o && S.f < o + 16 && (n === 2 ? i === 1 : i === 0));
  const HX = 1420, HB = 860;
  const bRemoved = li(S, 'ride', 14, 14);
  const meter = S.on('half') ? lerp(Wk.total_two_uA, Wk.total_one_uA, ez(S, 'half', 20)) : Wk.total_two_uA;
  const ang = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]) * 180 / Math.PI, len = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]);
  const gy = railY(GATE);
  return <>
    <H>Don't get up for every little thing</H>
    <Svg>
      <Ground y0={HB} seed="s83" />
      {/* the rail, on posts, down to the hut's door */}
      <g transform={`translate(${P0[0]},${P0[1]}) rotate(${ang})`}><rect x={0} y={0} width={len} height={16} rx={6} fill="#7b5034" /></g>
      <rect x={P0[0] - 30} y={P0[1] - 120} width={20} height={124} rx={4} fill="#5d3b26" />
      {[260, 560, 860].map(px => <rect key={px} x={px - 6} y={railY(px) + 14} width={12} height={HB - railY(px) - 14} fill="#5d3b26" />)}
      {Gb.S[k].map((b, i) => b.x < -100 ? null : <g key={i} transform={`translate(${b.x},${b.y})`}>
        <circle r={R8} fill={job[i] === 'B' ? C.ice : C.amber} stroke="#20262e" strokeWidth={3} />
        <line x1={0} y1={0} x2={R8 * 0.8 * Math.cos(b.a)} y2={R8 * 0.8 * Math.sin(b.a)} stroke="#20262e" strokeWidth={3} opacity={0.35} />
        <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ink}>{job[i]}</text>
      </g>)}
      <CommandHut x={HX} y={HB} w={400} awake={open ? 1 : lerp(0.12, 1, puff * 0.5)} seed="c83" smoke={puff} sign={false} />
      {/* the gate in the door: it lifts for each wake-up */}
      <rect x={GATE - 26} y={gy - 340} width={8} height={340} fill="#4a2e1c" /><rect x={GATE + 18} y={gy - 340} width={8} height={340} fill="#4a2e1c" />
      <rect x={GATE - 9} y={gy - 155 - (open ? 170 : 0)} width={18} height={150} rx={6} fill={open ? C.ice : C.red} />
      {/* the jobs' timers */}
      {[0, 1].map(i => {
        const show = i === 0 ? li(S, 'two', 12) : li(S, 'timers', 12);
        if (show <= 0) return null;
        const r = rang(i);
        return <g key={i} transform={`translate(${560 + i * 160},${400})`} opacity={show * (i === 1 ? 1 - 0.6 * bRemoved : 1)}>
          <circle r={40} fill="#e9e2d2" stroke="#5d3b26" strokeWidth={5} />
          <line x1={0} y1={0} x2={0} y2={-28} stroke={C.ink} strokeWidth={4} /><line x1={0} y1={0} x2={18} y2={8} stroke={C.ink} strokeWidth={4} />
          {r ? [1, 2].map(q => <path key={q} d={`M ${44 + q * 12} -22 q 12 22 0 44 M ${-44 - q * 12} -22 q -12 22 0 44`} fill="none" stroke={C.amber} strokeWidth={4} />) : null}
          <text x={0} y={74} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.snow}>timer {i ? 'B' : 'A'}</text>
          {i === 1 && bRemoved > 0 ? <path d="M -46 -46 L 46 46 M 46 -46 L -46 46" stroke={C.red} strokeWidth={7} opacity={bRemoved} /> : null}
        </g>;
      })}
    </Svg>
    <Sum at="two" x={100} y={214} s={26}>each wake-up: {Wk.wake_ms} ms at {Wk.wake_mA} mA = {Wk.per_wake_uAs} µA·s</Sum>
    <Illus x={730} y={222} t="for example" at="two" />
    <Pane at="once" x={100} y={284} s={24} nowrap>once a second: {Wk.one_timer_uA} µA, {Wk.ratio_to_sleep} times the {Wk.sleep_uA} µA sleep</Pane>
    {S.on('timers') ? <div style={{position: 'absolute', left: 1160, top: 222, opacity: li(S, 'timers', 12), background: '#0b1422', border: '2px solid #5b6f8c', borderRadius: 12, padding: '6px 18px', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: S.on('half') ? C.ice : C.amber, whiteSpace: 'nowrap'}}><span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginRight: 14}}>average</span>{meter.toFixed(1)} µA</div> : null}
    <Pane at="half" x={100} y={962} s={26} nowrap>two timers: {Wk.total_two_uA} µA → one: <B c={C.ice}>{Wk.total_one_uA} µA</B> ({Wk.saving_pct}% less)</Pane>
  </>;
};

// ================================================================ S0804 The sentry post
// A small sentry on a ridge, with one lamp, above a big dark generator shed. Three signals arrive in turn.
const SPX = 1400, SPY = 545;
export const S0804: React.FC = () => {
  const S = useS();
  const tB = S.at('buttons'), tF = S.at('battery'), tA = S.at('alarm'), tDark = S.at('both', 24);
  const TRAVEL = 12;
  const sig = (t: number) => clamp01((S.f - t) / TRAVEL);
  const blink = (t: number) => S.f >= t + TRAVEL && S.f < t + TRAVEL + 10;
  const dark = li(S, tDark, 16);
  const lamp = blink(tB) || blink(tF) || blink(tA) ? 1 : lerp(0.3, 0.12, dark);
  const hutOff = ez(S, tF, 16, TRAVEL + 4);
  const cord = ez(S, tA, 10, TRAVEL);
  const s0 = tA + TRAVEL + 4;
  // the flywheel: speed eases up toward a target while the generator starts, then runs down; its angle is the sum of the speeds
  const spin = (() => { let a = 0, v = 0; for (let q = 0; q <= S.f; q++) { const target = q >= s0 && q < tDark ? 0.22 : 0; v += (target - v) * (target > v ? 0.035 : 0.05); a += v; } return a; })();
  const startup = clamp01((S.f - s0) / 44) * (1 - dark);
  const GX = 660, GB = 930, FX = 1060, FY = 800;
  const wire = (x0: number, y0: number, t: number, i: number) => {
    const p = sig(t), cx = (x0 + SPX) / 2, cy = 160, ex = SPX - 40, ey = SPY - 70;
    const q = (u: number, a: number, b: number, c: number) => (1 - u) * (1 - u) * a + 2 * u * (1 - u) * b + u * u * c;
    return <g key={i}><path d={`M ${x0} ${y0} Q ${cx} ${cy} ${ex} ${ey}`} fill="none" stroke="#3b4656" strokeWidth={3} />
      {p > 0 && p < 1 ? <circle cx={q(p, x0, cx, ex)} cy={q(p, y0, cy, ey)} r={10} fill={C.amber} /> : null}</g>;
  };
  return <>
    <H>A small sentry</H>
    <Svg>
      <Ground y0={GB} seed="s84" ridge={false} />
      {/* the ridge, with the sentry post and its one small lamp */}
      <path d={`M 1060 ${GB} Q 1180 560 ${SPX} ${SPY} Q 1620 560 1760 760 L 1760 ${GB} Z`} fill="#c9d6e4" />
      <path d={`M 1060 ${GB} Q 1180 560 ${SPX} ${SPY} Q 1620 560 1760 760`} fill="none" stroke="#e8eef4" strokeWidth={6} />
      <rect x={SPX - 44} y={SPY - 95} width={88} height={100} fill={C.timber} stroke="#4a2e1c" strokeWidth={3} />
      <polygon points={`${SPX - 60},${SPY - 93} ${SPX},${SPY - 140} ${SPX + 60},${SPY - 93}`} fill="#3d2b22" />
      <polyline points={`${SPX - 64},${SPY - 95} ${SPX},${SPY - 146} ${SPX + 64},${SPY - 95}`} fill="none" stroke={C.snow} strokeWidth={8} strokeLinecap="round" />
      <circle cx={SPX} cy={SPY - 45} r={lamp > 0.5 ? 46 : 22} fill={C.amber} opacity={lamp * 0.35} />
      <circle cx={SPX} cy={SPY - 45} r={13} fill={mix('#3a2e1c', '#ffd27a', lamp)} />
      {/* three signals: a button, the fuel running low, an alarm clock */}
      <g transform="translate(170,430)"><rect x={-40} y={-30} width={80} height={60} rx={10} fill="#1c2e48" stroke="#5b6f8c" strokeWidth={2} /><circle r={16} fill={S.on(tB) && !S.on(tB, 8) ? '#ff8a9a' : C.red} /><text y={64} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.snow}>button</text></g>
      <g transform="translate(170,630)"><rect x={-16} y={-46} width={32} height={92} rx={8} fill="#1a2536" stroke="#5b6f8c" strokeWidth={2} /><rect x={-10} y={30} width={20} height={10} fill={C.red} /><text y={76} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.snow}>fuel low</text></g>
      <g transform="translate(170,820)"><circle r={36} fill="#e9e2d2" stroke="#5d3b26" strokeWidth={5} /><line x1={0} y1={0} x2={0} y2={-24} stroke={C.ink} strokeWidth={4} /><line x1={0} y1={0} x2={18} y2={0} stroke={C.ink} strokeWidth={4} /><text y={66} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.snow}>alarm</text></g>
      {wire(230, 430, tB, 0)}{wire(210, 610, tF, 1)}{wire(220, 790, tA, 2)}
      {/* the hut the sentry switches off by itself */}
      <Hut x={1590} y={GB} w={250} h={140} light={0.9 * (1 - hutOff)} seed="h84" sign="WORKSHOP" signS={20} pipe={false} />
      {S.on(tF, TRAVEL) ? <path d={`M ${SPX + 30} ${SPY - 10} Q 1560 ${SPY + 20} 1590 ${GB - 230}`} fill="none" stroke={C.ember} strokeWidth={4} strokeDasharray="10 7" opacity={li(S, tF, 8, TRAVEL) * (1 - li(S, tF, 12, TRAVEL + 40))} /> : null}
      {/* the big generator shed, dark and cold, and its flywheel */}
      <Hut x={GX} y={GB} w={560} h={260} light={startup > 0.98 ? 0.85 : 0} seed="g84" sign="GENERATOR" signS={26} pipe={false} />
      <rect x={FX - 80} y={GB - 30} width={160} height={30} fill="#3b434d" />
      <g transform={`translate(${FX},${FY})`}>
        <circle r={100} fill="none" stroke="#6b7684" strokeWidth={14} />
        {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={0} y1={0} x2={92 * Math.cos(spin + i * Math.PI / 3)} y2={92 * Math.sin(spin + i * Math.PI / 3)} stroke="#6b7684" strokeWidth={8} />)}
        <circle r={18} fill="#8d97a4" />
      </g>
      <rect x={FX - 8} y={FY} width={16} height={GB - 30 - FY} fill="#59636f" />
      {/* the sentry pulls a cord to the generator */}
      {S.on(tA, TRAVEL) ? <line x1={SPX - 30} y1={SPY - 10} x2={lerp(SPX - 30, FX + 14, cord)} y2={lerp(SPY - 10, FY - 14, cord)} stroke="#d8c29a" strokeWidth={4} opacity={1 - dark} /> : null}
      {startup > 0 ? <g>
        <text x={FX} y={644} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.amber}>start-up</text>
        <rect x={FX - 120} y={656} width={240} height={26} rx={8} fill="#1a2536" stroke="#5b6f8c" strokeWidth={2} />
        <rect x={FX - 116} y={660} width={232 * startup} height={18} rx={6} fill={C.amber} />
      </g> : null}
    </Svg>
    <Pane at="big" x={380} y={214} s={24} nowrap>the big one: more power to wake, and slower</Pane>
    <Pane at="small" x={1060} y={214} s={24} nowrap>small processor: buttons, battery, alarm clock</Pane>
    <Pane at="deal" x={1060} y={276} s={24} nowrap>it decides: handle it, or wake the big one</Pane>
    <Illus x={300} y={962} t="illustration" />
  </>;
};

// ================================================================ S0901 First light
// The three.js station of S0001 at the end of the night. As each line is said, one hut changes to match it;
// the sun's rim comes back, R1 has stopped with a margin above empty, and the bell catches the first light.
export const S0901: React.FC = () => {
  const S = useS();
  const t = S.f / Math.max(1, S.dur);
  const dawn = ez(S, 'best', 150);
  const sun = lerp(-1.7, -0.4, smooth(clamp01((S.f - S.at('best')) / 150)));
  const huts = allHuts(1, 0.8);
  const off = ez(S, 'switch', 36);
  huts.mem = {light: 1 - off, smoke: 0.8 * (1 - off), grey: off, ember: 0};
  const bank = ez(S, 'sleep', 40);
  huts.cmd = {light: 1 - bank, smoke: 0.8 - 0.6 * bank, grey: 0, ember: bank};
  // the governor slows on "slow": its angle is the sum of its speeds
  let gov = 0; const ts = S.at('slow');
  for (let q = 0; q <= S.f; q++) gov += q < ts ? 0.12 : lerp(0.12, 0.035, smooth(clamp01((q - ts) / 40)));
  const spread = lerp(0.55, 0.2, ez(S, 'slow', 40));
  const cx = lerp(-2.5, 1.5, smooth(t));
  const cam: V3 = [cx, 5.2, 16], look: V3 = [cx * 0.55, 1.8, 0];
  const lvl = lerp(V.gauge.winter, V.gauge.margin, ez(S, 'energy', 300));
  const stopped = li(S, S.at('energy', 300), 20);
  const lines: [string, string][] = [['measure', 'Measure it honestly.'], ['budget', 'Budget every state.'], ['switch', "Switch off what you don't need."], ['slow', 'Slow down, or sprint and rest.'], ['sleep', 'Sleep, and wake rarely.']];
  return <>
    <Station st={{night: 1, sun, smoke: 0.8, huts, gov, govSpread: spread, bellGleam: ez(S, 'bell', 30), f: S.f}} cam={cam} look={look} dawn={dawn} />
    <Gauge level={lvl} band={stopped > 0 ? [0, V.gauge.margin] : undefined} />
    {S.on('measure') ? <div style={{position: 'absolute', left: 1072, width: 680, boxSizing: 'border-box', top: 116, background: 'rgba(6,12,22,0.8)', borderRadius: 18, padding: '16px 30px', border: `1.5px solid ${rgba(C.snow, 0.18)}`, opacity: li(S, 'measure', 12)}}>
      {lines.filter(([key]) => S.on(key)).map(([key, l]) => <div key={key} style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, lineHeight: 1.42, color: C.snow, whiteSpace: 'nowrap', opacity: li(S, key, 12), transform: `translateX(${(1 - ez(S, key, 16)) * -20}px)`}}>{l}</div>)}
    </div> : null}
    {S.on('bell') ? <div style={{position: 'absolute', left: 90, top: 880, opacity: li(S, 'bell', 16), transform: `translateY(${(1 - ez(S, 'bell', 20)) * 20}px)`, background: 'rgba(6,12,22,0.8)', borderRadius: 18, padding: '14px 32px', border: `1.5px solid ${rgba(C.snow, 0.18)}`}}>
      <div style={{fontFamily: FONT, fontSize: 76, fontWeight: 800, color: C.snow, lineHeight: 1.0, letterSpacing: -1, whiteSpace: 'nowrap'}}>Asleep Until the Bell</div></div> : null}
    <Illus x={1500} y={984} t="illustration" />
  </>;
};
