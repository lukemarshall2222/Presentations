// Scenes for section 3: Loops (S3-1 … S3-7)
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, H, Svg, useS, rgba, In, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {Lock, Boat, Note, Lab, Mark, QCard, Band, lerp, clamp01, txt, usePulse, mix, WATER, WATER_LIT, WALL, BEAM, interpolate, CL} from '../motifs';
import {Over} from './s0';
import {RL} from './s1';
import {R, monoStack} from '../palette';

/** A round basin (from above) with a circular boat track. */
const RoundBasin: React.FC<{cx: number; cy: number; r: number; gate?: number; o?: number}> = ({cx, cy, r, gate = 0, o = 1}) => (
  <g opacity={o}>
    <circle cx={cx} cy={cy} r={r} fill={WATER} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={WALL} strokeWidth={14} strokeDasharray={gate > 0 ? `${2 * Math.PI * r - 90 * gate} ${90 * gate}` : undefined} strokeDashoffset={gate > 0 ? -45 * gate : 0} />
    <circle cx={cx} cy={cy} r={r * 0.32} fill={'#3d434f'} stroke={WALL} strokeWidth={6} />
    {gate > 0 ? <>
      <line x1={cx + r - 18} y1={cy - 45} x2={cx + r - 18 + 40 * gate} y2={cy - 45 - 30 * gate} stroke="#d8dbe2" strokeWidth={8} strokeLinecap="round" />
      <line x1={cx + r - 18} y1={cy + 45} x2={cx + r - 18 + 40 * gate} y2={cy + 45 + 30 * gate} stroke="#d8dbe2" strokeWidth={8} strokeLinecap="round" />
    </> : null}
  </g>
);
const onCircle = (cx: number, cy: number, r: number, deg: number) => ({x: cx + r * Math.cos(deg * Math.PI / 180), y: cy + r * Math.sin(deg * Math.PI / 180), a: deg + 90});

// ---------------------------------------------------------------- S3-1 loop
export const F16: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 34;
  const code = `fn main() {
    loop {
        println!("again!");
    }
}`;
  const BX = 1180, BY = 250, BW = 500, BH = 500, cx = BX + 250, cy = BY + 250, r = 210, tr = 150;
  const draw = S.ease('5.36s', 20);
  // one lap per pass: 9.25 laps from 5.36 s to 15.20 s, ending at the bottom of the circle
  const t0 = S.at('5.36s'), t1 = S.at('15.20s');
  const lapF = (t1 - t0) / 9.25;
  const deg = S.f <= t0 ? 0 : 360 * (Math.min(S.f, t1) - t0) / lapF;
  let bp = onCircle(cx, cy, tr, deg);
  // the short cut: from the bottom straight across to the top, on "top"
  const cut = S.ease('23.72s', 34);
  if (cut > 0) bp = {x: cx, y: lerp(cy + tr, cy - tr, cut), a: -90};
  const rainOn = S.f >= S.at('6.80s') && S.f < t1;
  const rt = rainOn ? Math.min(10, (S.f - S.at('6.80s')) / 30) : 0;
  const rainIn = clamp01((S.f - S.at('6.80s')) / 12);
  const gate = S.ease('18.72s', 16);
  const cutLine = S.ease('20.48s', 18);
  const key = S.on('13.76s') ? Math.sin(Math.PI * clamp01((S.f - S.at('13.76s')) / 12)) : 0;
  return (<>
    <H at="1.60s" color={C.violet}><span style={{fontFamily: monoStack(MONO)}}>loop</span></H>
    <RustCard x={X} y={Y} s={s} at="1.60s" code={code} hl={[{line: 1, at: '3.28s', from: 4, to: 8, color: C.violet}]} />
    <Fx x={BX} y={BY} w={BW} h={BH} effects={rainOn ? [rainFall({time: rt, drops: 2500, size: 1.8, speed: 2600, wind: 120, opacity: clamp01(0.9 * rainIn), color: '#a9c3e6', appearance: 'soft-solid', seed: 7})] : []}>
      {draw > 0 ? <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${-BX},${-BY})`} opacity={draw}>
          <RoundBasin cx={cx} cy={cy} r={r} gate={gate} />
          {cutLine > 0 ? <line x1={cx} y1={cy + tr} x2={cx} y2={lerp(cy + tr, cy - tr, cutLine)} stroke={C.gold} strokeWidth={5} strokeDasharray="12 10" /> : null}
          <Boat x={bp.x} y={bp.y} a={bp.a} bare k={0.6} />
        </g>
      </svg> : null}
    </Fx>
    {draw > 0 ? <Illus x={BX - 20} y={BY - 10} /> : null}
    <TerminalCard x={100} y={600} s={28} w={420} at="9.28s" cmdAt="9.28s" lines={[
      {t: 'again!', at: '10.48s'}, {t: 'again!', at: '11.52s'}, {t: 'again!', at: '12.40s'}, {t: 'again!', at: '13.04s'}, {t: '^Cagain!', at: '15.20s'},
    ]} />
    <In at="13.76s" x={580} y={700} from="pop">
      <div style={{padding: '14px 24px', borderRadius: 14, background: '#2a2f3a', border: `3px solid ${C.slate}`, borderBottomWidth: 10 - 6 * key, transform: `translateY(${6 * key}px)`, ...txt(40, 800, C.text, true)}}>Ctrl-C</div>
    </In>
    <Lab at="15.20s" x={580} y={820} w={520} s={32} c={C.text} it wrap>Ctrl-C interrupts the program</Lab>
    <Note at="18.72s" x={1180} y={790} w={620} c={C.gold} s={30}><span style={{fontFamily: monoStack(MONO), color: C.violet}}>break;</span>  stop the loop</Note>
    <Note at="20.48s" x={1180} y={880} w={620} c={C.gold} s={30}><span style={{fontFamily: monoStack(MONO), color: C.violet}}>continue;</span>  skip to the next pass</Note>
  </>);
};

// ---------------------------------------------------------------- S3-2 A value out of a loop
export const F17: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const code = `fn main() {
    let mut counter = 0;

    let result = loop {
        counter += 1;

        if counter == 10 {
            break counter * 2;
        }
    };

    println!("The result is {result}");
}`;
  const cx = 1380, cy = 470, r = 190, tr = 130;
  const bIn = S.ease('7.76s', 18);
  const spin = S.ease('8.80s', 62);
  const n = S.on('8.80s') ? Math.min(10, Math.floor(spin * 10 + 0.0001)) : 0;
  const gate = S.ease('13.12s', 14);
  const leave = S.ease('15.04s', 40);
  const tie = S.ease('19.44s', 14);
  let bp = onCircle(cx, cy, tr, -360 * 0 + 360 * 10 * spin);
  if (leave > 0) bp = {x: lerp(cx + tr, 1700, leave), y: cy, a: 0};
  const frame = S.ease('22.32s', 16);
  const ret = S.ease('25.44s', 20);
  const g = rustGeom(X, Y, s);
  return (<>
    <H at="1.12s" color={C.green}>A value out of a loop</H>
    <RustCard x={X} y={Y} s={s} at="1.12s" code={code} hl={[
      {line: 3, at: '3.28s', from: 4, to: 22, color: C.blue, out: '17.12s'},
      {line: 7, at: '12.16s', color: C.green},
      ...[3, 4, 5, 6, 8, 9].map(i => ({line: i, at: '17.12s', color: C.blue})),
    ]} />
    <Svg>
      {frame > 0 ? <g opacity={frame}>
        <rect x={1150} y={250} width={660} height={460} rx={22} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={3} strokeDasharray="12 10" />
        <text x={1790} y={696} textAnchor="end" fontFamily={MONO} fontSize={26} fill={C.blue}>fn main</text>
      </g> : null}
      <RoundBasin cx={cx} cy={cy} r={r} gate={gate} o={bIn} />
      {S.on('15.04s') ? <g opacity={S.lin('15.04s', 10)}>
        <circle cx={1730} cy={cy + 60} r={14} fill={WALL} stroke="#d8dbe2" strokeWidth={3} />
        <text x={1730} y={cy + 118} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.text}>result</text>
      </g> : null}
      {tie > 0 ? <line x1={1700} y1={cy + 20} x2={1726} y2={cy + 50} stroke={BEAM} strokeWidth={4} opacity={tie} /> : null}
      <Boat x={bp.x} y={bp.y} a={leave > 0 ? 0 : bp.a} val={leave > 0.2 ? '20' : null} bare={leave <= 0.2} k={leave > 0.2 ? 0.8 : 0.55} o={bIn} />
      {frame > 0 ? <g>
        <line x1={cx + r + 10} y1={cy - 120} x2={cx + r + 90} y2={cy - 170} stroke={C.gold} strokeWidth={5} opacity={frame} />
        <text x={cx + r + 100} y={cy - 170} fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.gold} opacity={frame}>break</text>
      </g> : null}
      {ret > 0 ? <g opacity={ret}>
        <line x1={cx - 60} y1={cy + r} x2={lerp(cx - 60, 1060, ret)} y2={lerp(cy + r, 780, ret)} stroke={C.violet} strokeWidth={6} />
        <text x={1060} y={830} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.violet}>return</text>
      </g> : null}
    </Svg>
    {bIn > 0 ? <Illus x={1160} y={720} /> : null}
    <In at="7.76s" x={1170} y={196} from="up">
      <div style={{padding: '8px 18px', borderRadius: 12, background: C.panel2, border: `2.5px solid ${C.slate}`, ...txt(30, 700, C.text, true)}}>counter <span style={{color: C.gold}}>{n}</span></div>
    </In>
    <TerminalCard x={1160} y={760} s={28} w={520} at="21.28s" lines={[{t: 'The result is 20', at: '21.28s', d: 18}]} />
    <Band at="28.16s" c={C.violet} y={950} s={30}><span style={{fontFamily: monoStack(MONO), color: C.violet}}>break</span> leaves the loop; <span style={{fontFamily: monoStack(MONO), color: C.violet}}>return</span> leaves the whole function</Band>
    {void g}
  </>);
};

// ---------------------------------------------------------------- S3-3 Loop labels
const LABELS = `let mut count = 0;
'counting_up: loop {
    println!("count = {count}");
    let mut remaining = 10;

    loop {
        println!("remaining = {remaining}");
        if remaining == 9 {
            break;
        }
        if count == 2 {
            break 'counting_up;
        }
        remaining -= 1;
    }

    count += 1;
}
println!("End count = {count}");`;
export const F18: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, s = 25;
  const cx = 1555, cy = 520, orx = 240, ory = 210, irx = 125, iry = 105, icy = 540;
  const draw = S.ease('11.84s', 24);
  const outerLit = S.ease('13.28s', 12), innerLit = S.ease('16.16s', 12);
  const P = (rx: number, ry: number, ccy: number, deg: number) => ({x: cx + rx * Math.cos(deg * Math.PI / 180), y: ccy + ry * Math.sin(deg * Math.PI / 180)});
  const inner = (d: number) => P(irx, iry, icy, d), outer = (d: number) => P(orx, ory, cy, d);
  const key = (k: string) => S.at(k);
  const seg = (a: number, b: number) => clamp01((S.f - a) / Math.max(1, b - a));
  const f = S.f;
  // the boat's route (frames)
  let bp = inner(180);
  const k = (t: number) => S.at(`${t.toFixed(2)}s`);
  const route: [number, number, (u: number) => {x: number; y: number}][] = [
    [k(18.00), k(19.04), u => inner(180 + 180 * u)],
    [k(20.24), k(20.90), u => {const a = inner(360), b = outer(0); return {x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u)};}],
    [k(20.90), k(23.68), u => outer(180 * u)],
    [k(23.68), k(24.40), u => {const a = outer(180), b = inner(180); return {x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u)};}],
    [k(26.00), k(26.72), u => inner(180 + 180 * u)],
    [k(26.72), k(27.20), u => {const a = inner(360), b = outer(0); return {x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u)};}],
    [k(27.20), k(28.40), u => outer(180 * u)],
    [k(28.40), k(28.88), u => {const a = outer(180), b = inner(180); return {x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u)};}],
    [k(29.60), k(30.40), u => {const a = inner(180), b = outer(270); return {x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u)};}],
    [k(30.40), k(31.20), u => {const a = outer(270); return {x: lerp(a.x, 1810, u), y: a.y - 40 * u};}],
  ];
  for (const [a, b, fn] of route) if (f >= a) bp = fn(seg(a, b));
  const count = S.on('28.88s') ? 2 : S.on('24.40s') ? 1 : 0;
  const rem = S.on('28.88s') ? 10 : S.on('26.72s') ? 9 : S.on('26.00s') ? 10 : S.on('19.04s') ? 9 : 10;
  const exitGate = S.ease('29.60s', 12);
  const TX = 840, TY = 240;
  void key;
  return (<>
    <H at="1.20s" color={C.orange}>Loop labels</H>
    <RustCard x={X} y={Y} s={s} at="1.20s" code={LABELS} hl={[
      {line: 5, at: '4.24s', from: 4, to: 8, color: C.violet},
      {line: 8, at: '20.24s', color: C.gold},
      {line: 11, at: '29.60s', color: C.red},
    ]}>
      <Over line={1} col={0} t="'counting_up" s={s} c={C.orange} glow={usePulse('10.00s', 24)} />
      <Over line={11} col={18} t="'counting_up" s={s} c={C.orange} />
    </RustCard>
    <TerminalCard x={TX} y={TY} s={26} w={380} at="18.00s" lines={[
      {t: 'count = 0', at: '18.00s', d: 18}, {t: 'remaining = 10', at: '18.00s', d: 22},
      {t: 'remaining = 9', at: '19.04s'}, {t: 'count = 1', at: '24.40s'}, {t: 'remaining = 10', at: '26.00s'},
      {t: 'remaining = 9', at: '26.72s'}, {t: 'count = 2', at: '28.88s'}, {t: 'remaining = 10', at: '28.88s', d: 4}, {t: 'End count = 2', at: '33.84s'},
    ]} />
    <Svg>
      {draw > 0 ? <g opacity={draw}>
        <ellipse cx={cx} cy={cy} rx={orx} ry={ory} fill="none" stroke={mix(WATER, WATER_LIT, outerLit)} strokeWidth={44} />
        <ellipse cx={cx} cy={icy} rx={irx} ry={iry} fill="none" stroke={mix(WATER, WATER_LIT, innerLit)} strokeWidth={40} />
        {/* the 9 mark on the inner circuit */}
        <line x1={cx + irx - 20} y1={icy} x2={cx + irx + 28} y2={icy} stroke={C.gold} strokeWidth={4} />
        <text x={cx + irx + 36} y={icy + 10} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.gold}>9</text>
        {/* the gate under the name board */}
        <g transform={`rotate(${-70 * exitGate} ${cx - 24} ${cy - ory})`}><line x1={cx - 24} y1={cy - ory - 24} x2={cx - 24} y2={cy - ory + 24} stroke="#d8dbe2" strokeWidth={9} strokeLinecap="round" /></g>
      </g> : null}
      <Boat x={bp.x} y={bp.y} bare k={0.5} o={S.on('18.00s') ? 1 : 0} />
    </Svg>
    {draw > 0 ? <>
      <div style={{position: 'absolute', left: cx - 110, top: cy - ory - 92, opacity: draw, padding: '6px 16px', borderRadius: 10, background: rgba(C.orange, 0.16), border: `3px solid ${C.orange}`, ...txt(28, 700, C.orange, true)}}>'counting_up</div>
      <Illus x={cx + orx - 120} y={cy + ory + 40} />
    </> : null}
    <In at="13.28s" x={cx - orx} y={cy + ory + 30} from="up"><div style={{padding: '5px 14px', borderRadius: 10, background: C.panel2, border: `2px solid ${C.slate}`, ...txt(26, 700, C.text, true)}}>count = <span style={{color: C.gold}}>{count}</span></div></In>
    <In at="16.16s" x={cx - 110} y={icy - 18} from="fade"><div style={{width: 200, textAlign: 'center', ...txt(22, 700, C.text, true)}}>remaining = <span style={{color: C.gold}}>{rem}</span></div></In>
    <Lab at="10.00s" x={TX} y={800} s={30} c={C.orange} it>a label: one quote and a name</Lab>
    <Lab at="29.60s" x={TX} y={860} s={30} c={C.red} it>leaves both loops</Lab>
  </>);
};

// ---------------------------------------------------------------- S3-4 while
export const F19: React.FC = () => {
  const S = useS();
  const chips = [['loop', '4.56s'], ['if', '5.28s'], ['else', '5.76s'], ['break', '6.24s']];
  const fold = S.ease('8.72s', 22);
  const X = 100, Y = 360, s = 30;
  const code = `fn main() {
    let mut number = 3;

    while number != 0 {
        println!("{number}!");

        number -= 1;
    }

    println!("LIFTOFF!!!");
}`;
  // side-on lock with a depth gauge
  const LX = 1080, LW = 420, TOP = 320, FLOOR = 640;
  const lv = (n: number) => lerp(FLOOR - 30, TOP + 50, n / 3);
  const lock = S.ease('11.36s', 22);
  const lvl = 3 - S.ease('14.64s', 14) - S.ease('15.52s', 14) - S.ease('16.24s', 14);
  const wy = lv(lvl);
  const open = S.ease('16.88s', 14);
  const leave = S.ease('20.24s', 40);
  const zero = S.ease('19.20s', 12);
  return (<>
    <H at="1.44s" color={C.violet}>while a condition holds</H>
    {chips.map(([t, k], i) => {
      const p = S.sp(k);
      if (!S.on(k)) return null;
      const x0 = 100 + i * 170, x1 = 100 + 2 * 85;
      return <div key={i} style={{position: 'absolute', left: lerp(x0, x1, fold), top: 255, opacity: Math.min(1, p * 1.6) * (1 - fold), transform: `scale(${1 - 0.3 * fold})`, padding: '6px 22px', borderRadius: 999, border: `2px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.slate, 0.12), ...txt(32, 700, C.dim, true)}}>{t}</div>;
    })}
    {fold > 0 ? <div style={{position: 'absolute', left: 100 + 2 * 85, top: 255, opacity: fold, transform: `scale(${0.7 + 0.3 * fold})`, padding: '6px 26px', borderRadius: 999, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.18), ...txt(34, 800, C.violet, true)}}>while</div> : null}
    <RustCard x={X} y={Y} s={s} at="10.88s" code={code} hl={[{line: 3, at: '10.88s', from: 10, to: 21, color: C.blue}]} />
    <Svg>
      {lock > 0 ? <g opacity={lock}>
        {/* downstream channel at level 0 */}
        <rect x={LX + LW} y={lv(0)} width={1820 - LX - LW} height={FLOOR - lv(0)} fill={WATER} />
        <rect x={LX} y={wy} width={LW} height={FLOOR - wy} fill={WATER_LIT} />
        <line x1={LX} y1={TOP} x2={LX} y2={FLOOR} stroke={WALL} strokeWidth={14} />
        <line x1={LX - 7} y1={FLOOR} x2={1820} y2={FLOOR} stroke={WALL} strokeWidth={14} />
        {/* the out-gate lifts */}
        <rect x={LX + LW - 8} y={TOP} width={16} height={(FLOOR - TOP) * (1 - open)} fill="#d8dbe2" />
        {/* depth gauge board on the left wall */}
        <rect x={LX + 14} y={lv(3) - 26} width={58} height={lv(0) - lv(3) + 52} rx={6} fill={rgba('#0b0c10', 0.75)} stroke={C.slate} strokeWidth={2} />
        {[0, 1, 2, 3].map(n => <g key={n}>
          <line x1={LX + 56} y1={lv(n)} x2={LX + 70} y2={lv(n)} stroke={C.text} strokeWidth={3} />
          <text x={LX + 34} y={lv(n) + 10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={n === 0 ? mix(C.text, C.green, zero) : C.text}>{n}</text>
        </g>)}
      </g> : null}
      <Boat x={lerp(LX + 250, 1720, leave)} y={(leave > 0 ? lv(0) : wy) - 8} bare k={0.7} o={lock} />
    </Svg>
    {lock > 0 ? <Illus x={LX + LW + 30} y={TOP} /> : null}
    <Lab at="19.20s" x={LX} y={FLOOR + 20} s={30} c={C.text}>gauge at <span style={{fontFamily: monoStack(MONO), color: C.green}}>0</span>: <span style={{fontFamily: monoStack(MONO), textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 4, color: C.blue}}>number != 0</span></Lab>
    <TerminalCard x={1080} y={720} s={28} w={420} at="14.64s" cmd="" lines={[{t: '3!', at: '14.64s'}, {t: '2!', at: '15.52s'}, {t: '1!', at: '16.24s'}, {t: 'LIFTOFF!!!', at: '16.88s'}]} />
    <In at="21.92s" x={100} y={914} from="up">
      <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '10px 22px', borderRadius: 16, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.1)}}>
        <RL t="while condition { … }" s={28} />
        <div style={{...txt(28, 600, C.text)}}>loop, if, else and break, in one keyword</div>
      </div>
    </In>
  </>);
};

// ---------------------------------------------------------------- S3-5 while over an array, then for
export const F20: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 28;
  const wcode = `let a = [10, 20, 30, 40, 50];
let mut index = 0;

while index < 5 {
    println!("the value is: {}", a[index]);
    index += 1;
}`;
  const fcode = `let a = [10, 20, 30, 40, 50];

for element in a {
    println!("the value is: {element}");
}`;
  const BANK = 870, MY = 800, PX0 = 300, PDX = 240;
  const px = (i: number) => PX0 + i * PDX;
  const steps = ['8.96s', '9.76s', '10.28s', '11.00s', '11.56s'];
  let ptr = -1;
  steps.forEach((k, i) => { if (S.on(k)) ptr = i; });
  if (S.on('17.20s')) ptr = 4;
  const ptrX = ptr >= 0 ? px(ptr) : px(0);
  const s1 = S.ease('7.92s', 16);
  const castOff = S.ease('13.92s', 40);
  const back5 = S.ease('22.88s', 20);
  const nums = 1 - S.ease('25.20s', 12);
  const pass = S.ease('25.20s', 150);
  const six = S.ease('31.92s', 20);
  const pass2 = S.ease('31.92s', 52, 10);
  const passX = pass2 > 0 ? lerp(PX0 - 120, px(5) + 120, pass2) : lerp(PX0 - 120, px(4) + 120, pass);
  const passOn = S.on('25.20s');
  // lightning on the empty mooring, 17.20–18.20 s
  const l0 = S.at('17.20s'), l1 = S.at('18.20s');
  const strike = S.f >= l0 && S.f < l1;
  const LXf = px(4) - 200, LYf = 440, LWf = 400, LHf = 460;
  const g = rustGeom(X, Y, s);
  return (<>
    <H at="0.96s" color={C.blue}><span style={{fontFamily: monoStack(MONO)}}>while</span>&nbsp;over an array, then&nbsp;<span style={{fontFamily: monoStack(MONO)}}>for</span></H>
    <RustCard x={X} y={Y} s={s} at="0.96s" code={wcode} hl={[
      {line: 1, at: '2.64s', from: 8, to: 13, color: C.gold, out: '4.16s'},
      {line: 1, at: '4.16s', color: C.gold, out: '6.96s'},
      {line: 3, at: '6.96s', from: 14, to: 15, color: C.red},
      {line: 4, at: '19.88s', from: 33, to: 41, color: C.teal},
    ]} />
    <Lab at="8.96s" x={980} y={270} s={32} c={C.text} it out="22.88s">prints 10, 20, 30, 40, 50</Lab>
    <Lab at="12.96s" x={980} y={330} s={34} c={C.red} wt={800} out="22.88s">fragile</Lab>
    <Lab at="17.20s" x={980} y={390} w={820} s={30} c={C.red} it wrap out="22.88s">shrink the array, keep the 5, and it panics</Lab>
    {S.on('19.88s') ? <Svg><line x1={g.colX(37)} y1={g.lineTop(5) + 6} x2={g.colX(37)} y2={540} stroke={rgba(C.teal, 0.8)} strokeWidth={3} opacity={S.lin('19.88s', 10) * (1 - S.lin('22.88s', 8))} /></Svg> : null}
    <Lab at="19.88s" x={g.colX(37) - 40} y={548} s={28} c={C.teal} out="22.88s">✓ each <span style={{fontFamily: monoStack(MONO)}}>a[index]</span> is checked against the length</Lab>
    <RustCard x={1060} y={250} s={s} at="23.16s" code={fcode} border={C.green} />
    <Lab at="26.88s" x={1060} y={510} s={30} c={C.text} it>one pass per element</Lab>
    <Lab at="29.28s" x={1060} y={556} s={30} c={C.text} it>no index to get wrong; it can't run past the end</Lab>
    <Svg>
      {s1 > 0 ? <g opacity={s1}>
        <rect x={150} y={MY - 70} width={1650} height={BANK - MY + 70} fill={rgba(WATER, 0.85)} />
        <line x1={150} y1={BANK} x2={1800} y2={BANK} stroke={WALL} strokeWidth={14} strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5].map(i => (i < 5 || six > 0) ? <g key={i} opacity={i === 5 ? six : 1}>
          <circle cx={px(i)} cy={BANK} r={13} fill={WALL} stroke="#d8dbe2" strokeWidth={3} />
          {i < 5 ? <text x={px(i)} y={BANK + 52} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={i === 4 && S.on('13.92s') && back5 === 0 ? C.red : C.text} opacity={nums}>{i}</text> : null}
        </g> : null)}
        {[0, 1, 2, 3, 4].map(i => {
          const lit = ptr >= i && !S.on('12.96s') ? 1 : 0;
          const gone = i === 4 ? castOff * (1 - back5) : 0;
          const o = i === 4 ? (castOff > 0 ? (back5 > 0 ? back5 : 1 - castOff) : 1) : 1;
          return <Boat key={i} x={px(i) + gone * 500} y={MY} val={String((i + 1) * 10)} c={lit ? C.gold : mix(C.gold, C.text, 0.35)} o={o} k={0.85} />;
        })}
        {six > 0 ? <Boat x={px(5)} y={MY} bare k={0.85} o={six} /> : null}
        {ptr >= 0 && !S.on('22.88s') ? <path d={`M${ptrX - 16},${MY - 92} L${ptrX + 16},${MY - 92} L${ptrX},${MY - 66} Z`} fill={C.gold} /> : null}
        {passOn ? <Boat x={passX} y={MY - 58} bare k={0.6} o={S.lin('25.20s', 8)} /> : null}
      </g> : null}
    </Svg>
    {s1 > 0 ? <Illus x={150} y={MY - 112} /> : null}
    {strike ? <Fx x={LXf} y={LYf} w={LWf} h={LHf} effects={[lightning({lightningType: 'strike', origin: [0.45, 0.02], direction: [0.5, (BANK - LYf) / LHf], conductivityState: 3 + Math.floor((S.f - l0) / 3), coreColor: '#ffffff', glowColor: '#ff8a7a', glowRadius: 30, glowOpacity: 0.85, seed: 11})]}>
      <div style={{position: 'absolute', inset: 0}} />
    </Fx> : null}
    <Band at="33.84s" c={C.green} y={940} s={30}>to go through a collection: <span style={{fontFamily: monoStack(MONO), color: C.violet}}>for</span></Band>
  </>);
};

// ---------------------------------------------------------------- S3-6 Ranges
/** A vertical flight of numbered lock chambers (from above), top to bottom. */
const Flight: React.FC<{x: number; y: number; w: number; ch: number; gap: number; nums: (string | null)[]; lit?: number[]; dash?: number; dashO?: number; o?: number; numX?: number}> = ({x, y, w, ch, gap, nums, lit = [], dash = -1, dashO = 1, o = 1}) => (
  <g opacity={o}>
    {nums.map((n, i) => {
      const yy = y + i * (ch + gap);
      const d = i === dash;
      return <g key={i} opacity={d ? dashO : 1}>
        <rect x={x} y={yy} width={w} height={ch} fill={d ? 'none' : mix(WATER, WATER_LIT, lit[i] ?? 0)} stroke={d ? C.slate : WALL} strokeWidth={d ? 3 : 8} strokeDasharray={d ? '10 8' : undefined} />
        {!d ? <>
          <path d={`M${x},${yy + 6} L${x + w / 2},${yy + 24} L${x + w},${yy + 6}`} fill="none" stroke="#d8dbe2" strokeWidth={6} />
          {i < nums.length - 1 ? <rect x={x + 10} y={yy + ch} width={w - 20} height={gap} fill={WATER} /> : null}
        </> : null}
        <text x={x + w + 30} y={yy + ch / 2 + 16} fontFamily={MONO} fontSize={44} fontWeight={800} fill={(lit[i] ?? 0) > 0.5 ? C.gold : d ? C.slate : C.text}>{n}</text>
      </g>;
    })}
  </g>
);

export const F21: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260, s = 32;
  const code = `fn main() {
    for number in (1..4).rev() {
        println!("{number}!");
    }
    println!("LIFTOFF!!!");
}`;
  const FX = 1260, FY = 290, FW = 140, CHh = 120, GP = 34;
  const fl = S.ease('5.04s', 20);
  const rev = S.ease('13.20s', 18);
  const nums = rev < 0.5 ? ['1', '2', '3', '4'] : ['3', '2', '1', '4'];
  const dimD = S.ease('8.96s', 12);
  const cy = (i: number) => FY + i * (CHh + GP) + CHh / 2;
  const lit1 = [S.on('10.64s') ? 1 : 0, S.on('11.32s') ? 1 : 0, S.on('11.84s') ? 1 : 0];
  // after .rev(): the boat runs down the flight: 3 (top), 2, 1, out
  const b0 = S.ease('15.36s', 10), b1 = S.ease('16.08s', 10), b2 = S.ease('16.64s', 10), b3 = S.ease('17.08s', 24);
  const by = lerp(lerp(lerp(lerp(FY - 70, cy(0), b0), cy(1), b1), cy(2), b2), cy(3) + 160, b3);
  const lit2 = [b0 > 0.5 && b1 < 0.5 ? 1 : 0, b1 > 0.5 && b2 < 0.5 ? 1 : 0, b2 > 0.5 && b3 < 0.3 ? 1 : 0];
  const lit = S.on('13.20s') ? lit2 : lit1;
  const sq = Math.abs(Math.cos(rev * Math.PI));
  return (<>
    <H at="1.20s" color={C.gold}>Ranges</H>
    <RustCard x={X} y={Y} s={s} at="1.20s" code={code} hl={[
      {line: 1, at: '5.04s', from: 19, to: 23, color: C.gold},
      {line: 1, at: '12.64s', from: 24, to: 30, color: C.green},
    ]} />
    <Svg>
      <g transform={`translate(0,${FY}) scale(1,${0.15 + 0.85 * sq}) translate(0,${-FY - 1.5 * (CHh + GP) + (1.5 * (CHh + GP)) / (0.15 + 0.85 * sq)})`}>
        <Flight x={FX} y={FY} w={FW} ch={CHh} gap={GP} nums={nums} lit={lit} dash={3} dashO={(1 - 0.6 * dimD) * (1 - S.ease('13.20s', 12))} o={fl} />
      </g>
      {S.on('15.36s') ? <Boat x={FX + FW / 2} y={by} a={90} bare k={0.6} o={1 - clamp01((b3 - 0.7) * 3)} /> : null}
    </Svg>
    {fl > 0 ? <Illus x={FX - 10} y={FY - 60} /> : null}
    <Lab at="8.96s" x={100} y={640} s={32} c={C.text} it><span style={{fontFamily: monoStack(MONO), color: C.gold}}>1..4</span>: from 1 up to, not including, 4</Lab>
    <Lab at="13.20s" x={100} y={700} s={32} c={C.text} it><span style={{fontFamily: monoStack(MONO), color: C.green}}>.rev()</span>: the same range, backwards</Lab>
    <Lab at="18.40s" x={100} y={760} s={32} c={C.text} it>no counter to manage</Lab>
    <TerminalCard x={1560} y={290} s={28} w={260} at="15.36s" cmd="" lines={[{t: '3!', at: '15.36s'}, {t: '2!', at: '16.08s'}, {t: '1!', at: '16.64s'}, {t: 'LIFTOFF!!!', at: '17.08s'}]} />
    <Band at="20.32s" c={C.green} y={900} s={32}>most counted loops in Rust are <span style={{fontFamily: monoStack(MONO), color: C.violet}}>for</span> loops over a range</Band>
  </>);
};

// ---------------------------------------------------------------- S3-7 Your turn: count down (pause)
export const F22: React.FC = () => {
  const S = useS();
  const QX = 100, QY = 240, QW = 1460, QH = 320;
  const AX = 100, AY = 590, AW = 1720, AH = 410;
  const s = 36, cw = s * 0.6;
  const parts: [string, string][] = [['for n in (2..5)', '2.32s'], ['.rev()', '4.00s'], [' { print!("{n} ") }', '6.08s']];
  let col = 0;
  const FX = 1180, FY = AY + 40, FW = 110, CHh = 70, GP = 20;
  const fl = S.ease('14.44s', 16);
  const cyF = (i: number) => FY + i * (CHh + GP) + CHh / 2;
  // top to bottom: dashed 5, 4, 3, 2; lit upward on "two", "three", "four"
  const up = [S.on('17.96s') ? 1 : 0, S.on('17.48s') ? 1 : 0, S.on('17.04s') ? 1 : 0];
  const run = S.ease('18.84s', 24);
  const runO = S.on('18.84s') ? 1 - clamp01((S.f - S.at('19.64s')) / 12) : 0;
  const by = lerp(cyF(1), cyF(3) + 80, run);
  return (<>
    <QCard at="0.40s" x={QX} y={QY} w={QW} h={QH} label="Your turn" />
    {S.on('2.32s') ? <div style={{position: 'absolute', left: QX + 40, top: QY + 70, width: 42 * cw + 72, height: s * 1.5 + 44, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, opacity: S.lin('2.32s', 8)}}>
      {parts.map(([t, k], i) => {
        const c0 = col; col += t.length;
        if (!S.on(k)) return null;
        return <div key={i} style={{position: 'absolute', left: 32 + c0 * cw, top: 22, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', lineHeight: `${s * 1.5}px`, color: R.ident, opacity: S.lin(k, 8)}}>{paintRust(t)}</div>;
      })}
    </div> : null}
    {S.on('7.68s') ? <div style={{position: 'absolute', left: QX + 40, top: QY + 210, opacity: S.lin('7.68s', 8), ...txt(44, 700, C.text)}}>What does it print?</div> : null}
    <Ring x={1760} y={190} />
    <QCard at="12.12s" x={AX} y={AY} w={AW} h={AH} c={C.green} label="Answer" />
    <div style={{position: 'absolute', left: AX + 60, top: AY + 90, display: 'flex', gap: 40}}>
      {[['4', '12.12s'], ['3', '12.92s'], ['2', '13.48s']].map(([n, k]) => <div key={n} style={{...txt(96, 800, C.gold, true), opacity: S.on(k) ? S.lin(k, 8) : 0}}>{n}</div>)}
    </div>
    <Lab at="15.24s" x={AX + 60} y={AY + 250} s={30} c={C.text} it><span style={{fontFamily: monoStack(MONO), color: C.gold}}>2..5</span> is 2, 3, 4: it stops before 5</Lab>
    <Lab at="18.84s" x={AX + 60} y={AY + 300} s={30} c={C.text} it><span style={{fontFamily: monoStack(MONO), color: C.green}}>rev</span> runs it backwards</Lab>
    <Lab at="19.64s" x={AX + 60} y={AY + 350} s={26} c={C.dim} it>checked by running it</Lab>
    <Svg>
      <Flight x={FX} y={FY} w={FW} ch={CHh} gap={GP} nums={['5', '4', '3', '2']} lit={[0, ...up]} dash={0} dashO={1 - 0.65 * S.ease('15.24s', 12)} o={fl} />
      {run > 0 ? <Boat x={FX + FW / 2} y={by} a={90} bare k={0.5} o={runO} /> : null}
    </Svg>
    {fl > 0 ? <Illus x={FX + FW + 90} y={FY + 6} /> : null}
  </>);
};
