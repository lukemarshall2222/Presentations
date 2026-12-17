// Scenes for section 4: Scheduling, and the arithmetic of "on time" (S4-1 … S4-4)
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, rgba, useS, In, Svg, Arrow, Ring, MONO} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Draw, Strike, axis, Lane, Ticks, Up, Dl, Blk, Brk, Span, Ladder, rungY, range, lerp, clamp01, mix, txt, bump} from '../motifs';

// ---------------------------------------------------------------- shared: the response-time equation, token by token
type Tok = {t: string; sub?: string; w: number};
const EQ: Tok[] = [
  {t: 'R', sub: 'i', w: 2.2}, {t: '=', w: 1.6}, {t: 'C', sub: 'i', w: 2.2}, {t: '+', w: 1.6}, {t: 'Σ', w: 1.5}, {t: '⌈', w: 1.1},
  {t: 'R', sub: 'i', w: 2.1}, {t: '/', w: 1.3}, {t: 'T', sub: 'j', w: 2.1}, {t: '⌉', w: 1.3}, {t: '·', w: 1.3}, {t: 'C', sub: 'j', w: 2.2},
];
/** Token x positions (left edges) for an equation at x with font size s. */
export const eqX = (x: number, s: number) => { let cx = x; return EQ.map(k => { const r = cx; cx += k.w * s * 0.62; return r; }); };
export const Eq: React.FC<{x: number; y: number; s?: number; vis?: (i: number) => number; col?: (i: number) => string}> = ({x, y, s = 56, vis = () => 1, col = () => C.text}) => {
  const xs = eqX(x, s);
  return (
    <>
      {EQ.map((k, i) => vis(i) > 0 ? (
        <div key={i} style={{position: 'absolute', left: xs[i], top: y, opacity: clamp01(vis(i)), ...txt(s, 700, col(i), true)}}>
          {k.t}{k.sub ? <span style={{fontSize: s * 0.55, color: col(i), position: 'relative', top: s * 0.25}}>{k.sub}</span> : null}
        </div>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- S4-1: pending lamps pressed by the NVIC; the Kernel rung's shadow over all seven
export const F12: React.FC = () => {
  const S = useS();
  // the preemption strip
  const pa = axis(260, 960, 0, 20);
  const PH = 380, PL = 480;
  const low1 = S.ease('7.28s', 24);
  const high = S.ease('8.56s', 14);
  const low2 = S.ease('8.56s', 18, 14);
  // the rate-monotonic lanes: order 40, 10, 20 shuffles to 10, 20, 40
  const shuf = S.ease('10.64s', 24);
  const RM: [number, number, number][] = [[40, 0, 2], [10, 1, 0], [20, 2, 1]]; // period, start slot, end slot
  const ry = (slot: number) => 660 + slot * 110;
  const ra = axis(300, 900, 0, 40);
  const prio: Record<number, number> = {10: 7, 20: 5, 40: 2};
  // the ladder
  const LX = 1380, LY = 410, GAP = 66;
  const lad = S.ease('19.64s', 30);
  const fxOn = S.on('31.20s') && !S.on('34.00s');
  const sw = S.ease('31.20s', 60);
  const fade = 1 - S.ease('33.40s', 18);
  const lift = S.ease('31.20s', 10) * (1 - S.ease('33.60s', 12));
  const mask = S.ease('34.16s', 14);
  const kTop = rungY(LY, GAP, 8);
  const press = S.ease('28.64s', 14);
  return (
    <>
      <In at="0.72s" x={100} y={140} w={1720} from="fade">
        <div style={{...txt(36, 700, C.text), whiteSpace: 'normal'}}>always run the most urgent released Job; if a more urgent one arrives, <span style={{color: C.amber}}>suspend the current one at once</span></div>
      </In>
      <Svg>
        {/* two-lane preemption */}
        {S.on('7.28s') ? <g opacity={S.lin('7.28s', 10) * (1 - 0.5 * S.ease('15.08s', 12))}>
          <Lane x0={260} x1={960} y={PH} label="high" c={C.text} />
          <Lane x0={260} x1={960} y={PL} label="low" c={C.text} />
          <Up x={pa(6)} y={PH} h={70} o={S.lin('7.90s', 6)} />
          <Blk x1={pa(2)} x2={pa(6)} y={PL} c={C.slate} p={low1} />
          <Blk x1={pa(6)} x2={pa(10)} y={PH} c={C.sky} p={high} />
          <Blk x1={pa(10)} x2={pa(16)} y={PL} c={C.slate} p={low2} />
          <Brk xa={pa(6) - 2} xb={pa(10) + 2} y={PL - 62} o={S.lin('8.56s', 8, 8)} />
        </g> : null}
        {/* rate-monotonic lanes */}
        {S.on('10.64s') ? RM.map(([T, a, b]) => {
          const y = ry(lerp(a, b, shuf));
          return <g key={T} opacity={S.lin('10.64s', 8)}>
            <Lane x0={300} x1={900} y={y} />
            {range(0, 40 / T + 1).map(k => <Up key={k} x={ra(k * T)} y={y} h={50} />)}
            {S.on('25.52s') ? <path d={`M1030,${y - 14} C1140,${y - 14} 1200,${rungY(LY, GAP, prio[T])} ${LX - 8},${rungY(LY, GAP, prio[T])}`} fill="none" stroke={rgba(C.text, 0.55)} strokeWidth={2.5} strokeDasharray={`${1200} ${1200}`} strokeDashoffset={1200 * (1 - S.ease('25.52s', 16))} /> : null}
          </g>;
        }) : null}
        {press > 0 ? <Blk x1={ra(0)} x2={ra(5)} y={ry(1)} c={C.sky} p={S.ease('28.64s', 16, 10)} /> : null}
        {/* the ladder, with a panel behind it so the shadow reads */}
        {lad > 0 ? <rect x={LX - 40} y={kTop - 40} width={300 + 80} height={rungY(LY, GAP, 1) - kTop + 80} rx={20} fill={rgba(C.panel2, 0.9 * lad)} /> : null}
        <Ladder x={LX} y={LY} w={300} gap={GAP} o={lad > 0 ? 1 : 0} rungs={lad} nvic={0} kernel={fxOn ? 0 : S.ease('30.08s', 10)} lamps={{5: press}} />
        {S.on('16.88s') ? <g opacity={S.lin('16.88s', 8) * (1 - S.ease('19.64s', 10))}>
          <path d="M1490,260 a40,40 0 1 1 -1,0" fill="none" stroke={C.slate} strokeWidth={5} />
          <polygon points="1490,248 1506,262 1488,272" fill={C.slate} />
          <Strike x1={1430} x2={1560} y={302} p={S.ease('16.88s', 10, 6)} />
        </g> : null}
        {S.on('19.64s') ? <g opacity={S.lin('19.64s', 12)}>
          <rect x={1180} y={905} width={150} height={76} rx={12} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} />
          <Tx x={1255} y={953} s={28} c={C.slate} mono>NVIC</Tx>
          <line x1={1330} y1={943} x2={LX} y2={943} stroke={C.slate} strokeWidth={3} />
        </g> : null}
        {press > 0 ? <Arrow x1={1330} y1={925} x2={LX + 262} y2={rungY(LY, GAP, 5) - 10} at="28.64s" color={C.slate} w={4} bend={-60} /> : null}
        {mask > 0 ? <rect x={LX + 14} y={lerp(rungY(LY, GAP, 0), kTop + 16, mask)} width={300 - 28} height={rungY(LY, GAP, 0) - lerp(rungY(LY, GAP, 0), kTop + 16, mask)} rx={8} fill={rgba(C.lilac, 0.22)} stroke={C.lilac} strokeWidth={3} /> : null}
      </Svg>
      {/* the Kernel rung, lifted, its shadow sweeping across every Task rung */}
      {fxOn ? (
        <Fx x={LX - 40} y={kTop - 40} w={380} h={rungY(LY, GAP, 1) - kTop + 80} effects={[dropShadow({radius: Math.round(lerp(16, 36, sw)), offsetX: 0, offsetY: Math.round(lerp(14, 470, sw)), opacity: clamp01(fade), color: '#000000'})]}>
          <div style={{position: 'absolute', left: 32, top: 29 - 8 * lift, width: 316, height: 22, borderRadius: 11, background: C.copper}} />
        </Fx>
      ) : null}
      <Lb at="7.28s" x={pa(6) + 14} y={PH - 110} s={26} c={C.amber}>a more urgent Job arrives</Lb>
      {RM.map(([T, a, b]) => <Lb key={T} at="10.64s" x={930} y={ry(lerp(a, b, shuf)) - 34} s={26} c={C.text} mono>{T} ms</Lb>)}
      {RM.map(([T, a, b]) => <In key={'p' + T} at="13.52s" x={180} y={ry(lerp(a, b, shuf)) - 50} from="left"><span style={{...txt(34, 800, C.text, true)}}>P{prio[T]}</span></In>)}
      <Lb at="10.64s" x={180} y={560} s={30} c={C.dim}>rate-monotonic</Lb>
      <Lb at="13.52s" x={480} y={560} s={30} c={C.text}>period ⇒ priority</Lb>
      <Lb at="16.88s" x={1560} y={240} s={26} c={C.slate} out="19.64s">a loop in software</Lb>
      <Lb at="28.64s" x={LX + 330} y={rungY(LY, GAP, 5) - 26} s={26} c={C.amber}>pending</Lb>
      <Lb at="34.16s" x={LX + 150} w={400} center y={904} s={28} c={C.lilac}>can't mask the kernel</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S4-2: R fed back into its own equation until it stops changing
const RTA_ROWS: [string, number, number, number][] = [['A', 7, 10, 1], ['B', 5, 20, 3], ['C', 2, 40, 5]];
export const RtaTable: React.FC<{x: number; y: number; at: string | number; lit?: (r: number) => number; R?: (r: number) => string; D?: (r: number) => string; s?: number}> = ({x, y, at, lit = () => 0, R = () => '', D = () => ''}) => {
  const cols = ['task', 'priority', 'T', 'C', 'D', 'R'];
  const W = [110, 140, 90, 80, 90, 100];
  const cx = (k: number) => W.slice(0, k).reduce((a, b) => a + b, 0);
  return (
    <In at={at} x={x} y={y} from="right">
      <div style={{position: 'relative', width: cx(6), height: 60 + 3 * 64}}>
        {cols.map((c, k) => <div key={c} style={{position: 'absolute', left: cx(k), top: 0, width: W[k], textAlign: 'center', ...txt(24, 700, C.dim)}}>{c}</div>)}
        {RTA_ROWS.map(([n, p, T, Cc], r) => {
          const l = lit(r);
          const cells = [n, String(p), String(T), String(Cc), D(r), R(r)];
          return (
            <div key={n} style={{position: 'absolute', left: 0, top: 44 + r * 64, width: cx(6), height: 56, borderRadius: 12, background: l > 0 ? rgba(C.amber, 0.08 + 0.12 * l) : rgba(C.panel2, 0.9), border: `2px solid ${l > 0 ? mix(C.line, C.amber, l) : C.line}`}}>
              {cells.map((v, k) => <div key={k} style={{position: 'absolute', left: cx(k), top: 8, width: W[k], textAlign: 'center', ...txt(30, 700, k === 0 ? C.text : k === 5 ? C.green : C.text, k > 0)}}>{v}</div>)}
            </div>
          );
        })}
      </div>
    </In>
  );
};
export const F13: React.FC = () => {
  const S = useS();
  const EX = 110, EY = 300, ES = 60;
  const xs = eqX(EX, ES);
  const vis = (i: number) => i < 3 ? S.lin('7.84s', 8) : S.lin('8.76s', 8, (i - 3) * 2);
  const both = S.ease('14.64s', 10);
  const col = (i: number) => (i === 0 || i === 6) && both > 0 ? mix(C.text, C.amber, both) : C.text;
  const loopP = S.ease('17.68s', 18);
  const stop = S.on('36.96s');
  const spin = S.on('27.76s') && !stop ? (S.f - S.at('27.76s')) * 6 : 0;
  // the loop's value: 3, then 4, then 4 (stable)
  const val = S.on('32.00s') ? '4' : S.on('27.76s') ? '3' : '';
  const sa = axis(260, 1060, 0, 5);
  const SY = 900;
  const wB = S.on('33.12s') ? lerp(3, 4, S.ease('33.12s', 14)) : 3 * S.ease('27.76s', 14);
  const lx = xs[0] + 20, rx = xs[6] + 20;
  return (
    <>
      <Lb at="0.88s" x={100} y={150} s={44} c={C.text} wt={800}>{S.on('4.08s') ? 'will every deadline be met?' : 'the arithmetic'}</Lb>
      <Eq x={EX} y={EY} s={ES} vis={vis} col={col} />
      <Lb at="9.92s" x={xs[4] - 10} y={EY - 50} s={28} c={C.dim}>Σ over the tasks above i</Lb>
      <Svg>
        {/* the loop: from the left-hand R round under the equation into the right-hand R */}
        {loopP > 0 ? <g>
          <Draw d={`M${lx},${EY + 80} C${lx},${EY + 330} ${rx},${EY + 330} ${rx},${EY + 84}`} p={loopP} c={C.amber} w={5} len={1400} />
          <polygon points={`${rx},${EY + 76} ${rx - 12},${EY + 100} ${rx + 12},${EY + 100}`} fill={C.amber} opacity={clamp01(loopP * 2 - 1)} />
          {S.on('27.76s') ? <circle cx={(lx + rx) / 2 + 0.5 * (rx - lx) * Math.cos(spin / 30)} cy={EY + 210 + 30 * Math.sin(spin / 30)} r={10} fill={C.amber} opacity={stop ? 0 : 1} /> : null}
        </g> : null}
        {/* the strip under B */}
        {S.on('27.76s') ? <g>
          <Lane x0={260} x1={1060} y={SY} label="B" c={C.text} />
          <Ticks px={sa} y={SY + 14} ts={[0, 1, 2, 3, 4, 5]} />
          <rect x={sa(0)} y={SY - 70} width={sa(wB) - sa(0)} height={70} rx={10} fill={rgba(C.sky, 0.1)} stroke={C.sky} strokeWidth={3} />
          <Blk x1={sa(0)} x2={sa(3)} y={SY} h={34} c={C.sky} label="B 3" />
          {S.on('31.00s') ? <Blk x1={sa(0)} x2={sa(1)} y={SY - 36 - 60 * (1 - S.ease('31.00s', 10))} h={30} c={C.text} label="A" o={S.lin('31.00s', 6)} /> : null}
        </g> : null}
      </Svg>
      <Lb at="18.88s" x={(lx + rx) / 2 - 170} y={EY + 270} s={28} c={C.amber}>until it stops changing</Lb>
      {val ? <Lb at="27.76s" x={rx + 90} y={EY + 160} s={56} c={stop ? C.green : C.amber} mono>R = {val}</Lb> : null}
      <Lb at="36.96s" x={rx + 90} y={EY + 236} s={30} c={C.green}>in = out: stable</Lb>
      <RtaTable x={1150} y={300} at="20.88s" R={r => (r === 0 && S.on('25.28s') ? '1' : r === 1 && S.on('39.04s') ? '4' : '')} D={r => (r === 1 && S.on('39.04s') ? '20' : '')} lit={r => (r === 1 && S.on('26.80s') ? 1 : r === 0 && S.on('25.28s') && !S.on('26.80s') ? 1 : 0)} />
      <Lb at="20.88s" x={1150} y={560} s={26} c={C.dim}>times in ms</Lb>
      {S.on('39.04s') ? <Lb at="39.04s" x={1150} y={620} s={30} c={C.green}>B: 4 ≤ 20, a 16 ms margin</Lb> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3: docking windows with each response pulled in before they close (pause)
export const F14: React.FC = () => {
  const S = useS();
  const ta = axis(300, 1500, 0, 40);
  const Y = {A: 620, B: 750, C: 880};
  const cw = S.on('33.33s') ? lerp(5, 12, S.ease('33.33s', 16)) : 5;
  const strip = S.on('24.85s') ? (S.on('35.81s') ? lerp(9, 17, S.ease('35.81s', 16)) : lerp(5, 9, S.ease('24.85s', 14))) : 5 * S.ease('16.53s', 12);
  const win = (k: string) => S.ease(k, 16);
  return (
    <>
      <In at="0.40s" x={100} y={170} w={780} h={250} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.07), padding: '20px 28px'}}>
          <div style={{...txt(24, 800, C.amber), letterSpacing: 2, textTransform: 'uppercase'}}>your turn</div>
          <div style={{...txt(34, 700, C.text), whiteSpace: 'normal', marginTop: 10}}>C: work 5 ms, period 40 ms, A and B above it.</div>
          <div style={{...txt(34, 700, C.amber), marginTop: 8}}>Worst-case response time?</div>
        </div>
      </In>
      <RtaTable x={980} y={170} at="0.40s" lit={r => (r < 2 && S.on('6.64s') ? 1 : 0)} R={r => (r === 0 ? '1' : r === 1 ? '4' : S.on('35.81s') ? '17' : S.on('24.85s') ? '9' : '')} />
      <Svg>
        {S.on('15.73s') ? <g opacity={S.lin('15.73s', 10)}>
          {(['A', 'B', 'C'] as const).map(n => <Lane key={n} x0={300} x1={1500} y={Y[n]} label={n} c={C.text} />)}
          <Ticks px={ta} y={Y.C + 14} ts={[0, 10, 20, 30, 40]} />
        </g> : null}
        {/* docking windows: A 0–10, B 0–20, C 0–40 */}
        {([['A', 10, 1, 9, '31.53s'], ['B', 20, 4, 16, '31.53s'], ['C', 40, 9, 31, '29.41s']] as [keyof typeof Y, number, number, number, string][]).map(([n, D, R, m, k], i) => {
          const p = win(k);
          if (p <= 0) return null;
          const y = Y[n];
          const r = n === 'C' ? strip : R;
          return <g key={n} opacity={p}>
            <rect x={ta(0)} y={y - 92} width={(ta(D) - ta(0)) * p} height={92} rx={10} fill={rgba(C.amber, 0.05)} stroke={rgba(C.amber, 0.5)} strokeWidth={2} />
            <Up x={ta(0)} y={y} h={80} />
            <Dl x={ta(D)} y={y} h={80} ok={p} />
            {n !== 'C' ? <Blk x1={ta(0)} x2={ta(R)} y={y} h={36} c={C.sky} /> : null}
            <rect x={ta(r)} y={y - 30} width={Math.max(0, ta(D) - ta(r))} height={10} rx={5} fill={C.green} opacity={0.8} />
            <text x={ta(D) + 20} y={y - 16} fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={30}>{n === 'C' ? Math.round(40 - strip) : m}</text>
          </g>;
        })}
        {/* C's strip, with the higher Jobs that land in it */}
        {S.on('16.53s') ? <g>
          <rect x={ta(0)} y={Y.C - 60} width={ta(strip) - ta(0)} height={60} rx={8} fill={rgba(C.sand, 0.12)} stroke={C.sand} strokeWidth={3} />
          <Blk x1={ta(0)} x2={ta(cw)} y={Y.C} h={26} c={C.sand} />
          {S.on('19.01s') ? <Blk x1={ta(cw)} x2={ta(cw + (S.on('35.81s') ? 2 : 1))} y={Y.C - 28 + 30 * (1 - S.ease('19.01s', 8))} h={26} c={C.text} label="" o={S.lin('19.01s', 6)} /> : null}
          {S.on('19.89s') ? <Blk x1={ta(cw + (S.on('35.81s') ? 2 : 1))} x2={ta(cw + (S.on('35.81s') ? 5 : 4))} y={Y.C - 28 + 30 * (1 - S.ease('19.89s', 8))} h={26} c={C.sky} o={S.lin('19.89s', 6)} /> : null}
        </g> : null}
      </Svg>
      <Lb at="19.01s" x={ta(1) + 10} y={Y.C - 112} s={24} c={C.text} out="24.85s">A</Lb>
      <Lb at="19.89s" x={ta(3)} y={Y.C - 112} s={24} c={C.sky} out="24.85s">B</Lb>
      <Lb at="23.73s" x={1580} y={Y.C - 130} s={32} c={C.text} mono out="35.81s">5 + 1 + 3 = 9</Lb>
      <Lb at="24.85s" x={1580} y={Y.C - 84} s={28} c={C.green} out="35.81s">stable</Lb>
      <Lb at="35.81s" x={1300} y={480} s={32} c={C.text} mono>12 + 2·1 + 1·3 = 17</Lb>
      <Lb at="29.41s" x={300} y={470} s={28} c={C.dim} out="35.81s">each task's docking window: Release ↑ to deadline ▼</Lb>
      <Lb at="31.53s" x={1150} y={466} s={30} c={C.green} out="35.81s">all three schedulable</Lb>
      <Lb at="40.29s" x={300} y={490} s={32} c={C.text}>three tasks or thirty: the same few lines</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S4-4: four sockets on the equation; iterates hopping to the least fixed point
export const F15: React.FC = () => {
  const S = useS();
  const SK: [string, string, string, string][] = [
    ['+ B', 'blocking from shared data', '4.64s', C.amber], ['+ J', 'release jitter, measured', '8.48s', C.amber],
    ['+ O', 'kernel overheads', '11.52s', C.amber], ['+ overrun', 'overrun allowance (less trusted tasks)', '14.80s', C.copper],
  ];
  const sx = (k: number) => 760 + k * 270;
  const na = axis(200, 1700, 0, 12);
  const NY = 820;
  const HOPS = [2, 3.4, 4.3, 4.8, 5];
  const hop = S.ease('19.88s', 18);
  const hp = clamp01(hop) * (HOPS.length - 1);
  const hi = Math.min(HOPS.length - 2, Math.floor(hp));
  const hx = lerp(HOPS[hi], HOPS[hi + 1], hp - hi);
  const ring = S.ease('20.32s', 10);
  const card = S.ease('22.88s', 14), folder = S.ease('24.64s', 14);
  return (
    <>
      <Eq x={100} y={170} s={40} vis={() => S.lin('2.08s', 10)} />
      {SK.map(([t, lab, k, c], i) => (
        <React.Fragment key={t}>
          <In at="3.12s" d={i * 3} x={sx(i)} y={160} w={250} h={78} from="fade">
            <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${S.on(k) ? c : C.line}`, background: S.on(k) ? rgba(c, 0.14) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 800, c, true)}}>
              <span style={{opacity: S.lin(k, 8)}}>{t}</span>
            </div>
          </In>
          <Lb at={k} x={sx(i)} y={256} w={250} s={26} c={C.text} wrap>{lab}</Lb>
        </React.Fragment>
      ))}
      <In at="7.20s" x={sx(0) + 180} y={130} from="down"><span style={{display: 'inline-block', padding: '2px 12px', borderRadius: 6, background: C.amber, ...txt(24, 800, C.bg)}}>next</span></In>
      <Svg>
        {S.on('17.76s') ? <g opacity={S.lin('17.76s', 12)}>
          <line x1={na(0)} y1={NY} x2={na(12)} y2={NY} stroke={C.dim} strokeWidth={3} />
          {range(0, 13).map(k => <line key={k} x1={na(k)} y1={NY - 8} x2={na(k)} y2={NY + 8} stroke={C.dim} strokeWidth={2} />)}
        </g> : null}
        {/* hops: each landing where the last value sends it */}
        {hop > 0 ? HOPS.slice(0, hi + 1).map((h, i) => <path key={i} d={`M${na(h)},${NY - 12} Q${(na(h) + na(HOPS[i + 1])) / 2},${NY - 110} ${na(HOPS[i + 1])},${NY - 12}`} fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="8 6" opacity={i < hi || hp - hi > 0.9 ? 0.8 : 0} />) : null}
        {hop > 0 ? <circle cx={na(hx)} cy={NY - 12 - 90 * bump(hp - hi)} r={13} fill={C.amber} /> : null}
        {ring > 0 ? <circle cx={na(5)} cy={NY} r={24 + 6 * (1 - ring)} fill="none" stroke={C.green} strokeWidth={5} opacity={ring} /> : null}
        {S.on('21.04s') ? <circle cx={na(9)} cy={NY} r={24} fill="none" stroke={C.dim} strokeWidth={4} opacity={S.lin('21.04s', 8)} /> : null}
        {/* the folder */}
        {S.on('22.88s') ? <g opacity={S.lin('22.88s', 8)}>
          <path d="M1480,560 L1560,560 L1580,580 L1760,580 L1760,720 L1480,720 Z" fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
        </g> : null}
      </Svg>
      {S.on('17.76s') ? <div style={{position: 'absolute', left: 1620, top: NY + 60, opacity: S.lin('17.76s', 10)}}><Illus x={0} y={0} t="sketch" /></div> : null}
      <Lb at="20.32s" x={na(5)} w={300} center y={NY + 40} s={28} c={C.green}>least fixed point</Lb>
      <Lb at="21.04s" x={na(9)} w={260} center y={NY + 40} s={28} c={C.dim}>not this one</Lb>
      {card > 0 ? (
        <div style={{position: 'absolute', left: lerp(na(5) - 90, 1530, folder), top: lerp(lerp(NY - 60, NY - 260, card), 600, folder), width: 180, height: 90, transform: `scale(${lerp(1, 0.9, folder)})`, borderRadius: 12, border: `3px solid ${C.green}`, background: rgba(C.green, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, C.green), opacity: card}}>verdict</div>
      ) : null}
      <Lb at="24.64s" x={1500} y={730} s={28} c={C.slate}>evidence</Lb>
      <Lb at="17.76s" x={200} y={560} s={30} c={C.text}>the Analyzer is proven to compute…</Lb>
    </>
  );
};
