// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {C, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Mark, axis, Lane, Ticks, Up, Dl, Blk, Hull, Hatch, Downlink, RUN, TASK, LETTER, lerp, clamp01, mix, txt} from '../motifs';

// ---------------------------------------------------------------- S0-1: the answer that arrives after the wheel has stopped
export const F01: React.FC = () => {
  const S = useS();
  const px = axis(300, 1700, 0, 70);
  const LY = 700;
  const WX = 1500, WY = 320, WR = 120;
  // the wheel turns from "wheel" until "locked."
  const turnEnd = S.at('12.60s');
  const ang = S.on('1.44s') ? (Math.min(S.f, turnEnd) - S.at('1.44s')) * 9 : 0;
  const locked = S.ease('12.60s', 8);
  const blocks = [0, 10, 20];
  // the on-time tokens: up from the block, then along the wire to the wheel
  const tokPos = (i: number) => {
    const p = S.ease('5.60s', 26, i * 6);
    const bx = px(blocks[i] + 1.5), by = LY - 44;
    const cx = 470, cy = WY;
    if (p < 0.4) { const q = p / 0.4; return [lerp(bx, cx, q), lerp(by, cy, q)]; }
    const q = (p - 0.4) / 0.6; return [lerp(cx, WX - WR, q), cy];
  };
  // the late token: slides 30 ms along the axis, then rises to the wheel and bounces
  const slide = S.ease('9.52s', 75);
  const rise = S.ease('11.90s', 22);
  const bounce = S.ease('12.70s', 18);
  const lx0 = px(33), lx1 = px(63);
  const late = (() => {
    if (!S.on('9.52s')) return [lx0, LY - 44];
    if (rise <= 0) return [lerp(lx0, lx1, slide), LY - 44];
    const x = lerp(lx1, WX - WR - 10, rise), y = lerp(LY - 44, WY, rise);
    return [x - 90 * Math.sin(Math.PI * bounce) * 0.6 - 60 * bounce, y - 70 * Math.sin(Math.PI * bounce)];
  })();
  const missed = S.ease('10.10s', 10);
  return (
    <>
      <Svg>
        {/* controller and wire */}
        {S.on('0.20s') ? (
          <g opacity={S.lin('0.20s', 12)}>
            <rect x={200} y={240} width={270} height={160} rx={18} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={4} />
            <Tx x={335} y={312} s={32} c={C.slate}>brake</Tx>
            <Tx x={335} y={352} s={32} c={C.slate}>controller</Tx>
            <line x1={470} y1={WY} x2={WX - WR} y2={WY} stroke={rgba(C.slate, 0.7)} strokeWidth={5} />
          </g>
        ) : null}
        {/* the wheel */}
        {S.on('0.20s') ? (
          <g opacity={S.lin('0.20s', 12)} transform={`translate(${WX},${WY})`}>
            <circle r={WR} fill={rgba(C.hull, 0.06)} stroke={C.hull} strokeWidth={14} />
            <circle r={26} fill={C.hull} />
            <g transform={`rotate(${ang})`}>
              {[0, 72, 144, 216, 288].map(a => <line key={a} x1={0} y1={-30} x2={0} y2={-WR + 10} stroke={C.hull} strokeWidth={8} transform={`rotate(${a})`} strokeLinecap="round" />)}
            </g>
          </g>
        ) : null}
        {locked > 0 ? <rect x={WX - 260 * locked} y={WY + WR + 12} width={260 * locked} height={12} rx={6} fill={C.red} /> : null}
        {/* the timetable */}
        <Lane x0={px(0)} x1={px(70)} y={LY} label="answer" c={C.text} p={S.ease('1.84s', 16)} />
        {S.on('1.84s') ? <Ticks px={px} y={LY + 14} ts={[0, 10, 20, 30, 40, 50, 60, 70]} o={S.lin('1.84s', 12)} /> : null}
        {blocks.map((t, i) => <Up key={t} x={px(t)} y={LY} o={S.lin('1.84s', 8, 4 + i * 4)} />)}
        <Up x={px(30)} y={LY} o={S.lin('7.64s', 8)} />
        {blocks.map((t, i) => <Blk key={t} x1={px(t)} x2={px(t + 3)} y={LY} c={C.green} p={S.ease('5.20s', 8, i * 4)} />)}
        {blocks.map((t, i) => <Dl key={'d' + t} x={px(t + 10)} y={LY} h={110} o={S.lin('5.20s', 8, i * 4)} />)}
        <Blk x1={px(30)} x2={px(33)} y={LY} c={C.green} p={S.ease('8.84s', 8)} />
        <Dl x={px(40)} y={LY} h={110} o={S.lin('8.84s', 8)} miss={missed} />
        {S.on('10.10s') ? <Mark x={px(40) + 34} y={LY - 128} s={0.8} o={missed} /> : null}
        {/* tokens */}
        {S.on('5.60s') ? blocks.map((_, i) => {
          const [x, y] = tokPos(i);
          const arrived = S.ease('5.60s', 26, i * 6) >= 1;
          return arrived ? null : <circle key={i} cx={x} cy={y} r={13} fill={C.green} />;
        }) : null}
        {S.on('8.84s') && bounce < 1 ? <circle cx={late[0]} cy={late[1]} r={14} fill={C.green} stroke={C.red} strokeWidth={missed > 0 ? 3 : 0} /> : null}
      </Svg>
      <Illus x={200} y={420} at="0.20s" />
      <Lb at="8.84s" x={px(31.5) - 40} y={LY - 200} s={26} c={C.green}>correct value</Lb>
      <Lb at="10.10s" x={px(40) + 58} y={LY - 146} s={28} c={C.red}>missed</Lb>
      {/* the caption */}
      <Lb at="14.96s" x={560} y={850} s={84} wt={800} c={C.text}>late</Lb>
      <Lb at="15.84s" x={830} y={850} s={84} wt={800} c={C.dim}>=</Lb>
      <Lb at="16.24s" x={960} y={850} s={84} wt={800} c={C.red}>wrong</Lb>
      <Sequence from={S.at('0.20s')}><Audio src={staticFile('sfx/tick.mp3')} volume={0.5} /></Sequence>
    </>
  );
};

// ---------------------------------------------------------------- S0-2: letters lifting out of the downlink into three sealed modules
// lanes grouped by Partition so each hull can wrap its own Tasks: part0 (A), part2 (B), part1 (C)
const LANES: {t: string; c: string; part: 0 | 1 | 2}[] = [
  {t: 'control', c: TASK.control, part: 0}, {t: 'echo', c: TASK.echo, part: 0}, {t: 'sensor', c: TASK.sensor, part: 0},
  {t: 'filter', c: TASK.filter, part: 1}, {t: 'sampler', c: TASK.sampler, part: 1},
  {t: 'pulse', c: TASK.pulse, part: 2}, {t: 'log', c: TASK.log, part: 2},
];
const L2T: Record<string, number> = {A: 0, E: 1, B: 2, F: 3, G: 4, D: 5, C: 6};
export const F02: React.FC = () => {
  const S = useS();
  const X0 = 1040, X1 = 1760;
  const laneY = (i: number) => 250 + i * 82 + (LANES[i].part >= 1 ? 30 : 0) + (LANES[i].part >= 2 ? 30 : 0);
  const N = 21;
  const recede = S.ease('18.36s', 30);
  const streamN = S.on('0.48s') ? (S.f - S.at('0.48s')) / 1.6 : 0;
  const groups: [number, number, string][] = [[0, 2, C.sky], [3, 4, C.rose], [5, 6, C.sand]];
  const hullP = S.ease('7.04s', 16);
  const shut = S.ease('7.96s', 10);
  const lock = S.ease('15.20s', 10);
  const thick = S.ease('16.56s', 12);
  const sc = lerp(1, 0.25, recede), op = 1 - S.ease('18.36s', 26, 10);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: op, transform: `scale(${sc})`, transformOrigin: '1300px 520px'}}>
        <Downlink x={100} y={220} w={560} h={420} text={RUN} n={streamN} s={36} o={S.lin('0.48s', 10)} />
        <Svg>
          {LANES.map((l, i) => <Lane key={l.t} x0={X0} x1={X1} y={laneY(i)} label={l.t} c={l.c} mono p={S.ease('3.88s', 14, i * 2)} s={26} />)}
          {groups.map(([a, b, c], k) => {
            const y0 = laneY(a) - 66, y1 = laneY(b) + 18;
            return (
              <g key={k}>
                <Hull x={870} y={y0} w={900} h={y1 - y0} c={c} o={hullP} fill={0.06} thick={thick} />
                <Hatch x={870} y={(y0 + y1) / 2} h={Math.min(60, y1 - y0 - 30)} open={1 - shut} o={hullP} lock={lock} />
                <Hatch x={1770} y={(y0 + y1) / 2} h={Math.min(60, y1 - y0 - 30)} open={1 - shut} o={hullP} lock={lock} />
              </g>
            );
          })}
          {/* letters landing as blocks */}
          {RUN.slice(0, N).split('').map((ch, i) => {
            const p = S.ease('4.08s', 12, i * 3);
            if (p <= 0) return null;
            const lane = L2T[ch];
            const sx = 126 + (i % 23) * 23.4, sy = 300 + Math.floor(i / 23) * 44;
            const tx = X0 + 10 + i * 33, ty = laneY(lane) - 40;
            const x = lerp(sx, tx, p), y = lerp(sy, ty, p) - Math.sin(Math.PI * p) * 80;
            return (
              <g key={i}>
                <rect x={x - 2} y={y} width={28} height={38} rx={6} fill={rgba(LETTER[ch], 0.85 * p)} />
                <text x={x + 12} y={y + 29} textAnchor="middle" fill={p > 0.9 ? C.bg : LETTER[ch]} fontFamily="JetBrains Mono" fontWeight={800} fontSize={26}>{ch}</text>
              </g>
            );
          })}
        </Svg>
        {/* the sums and checks */}
        {LANES.map((l, i) => (
          <In key={l.t} at="10.72s" d={i * 3} x={1792} y={laneY(i) - 52} from="left">
            <div style={{...txt(24, 700, C.green, true), display: 'flex', alignItems: 'center', gap: 8}}>R ≤ D
              <span style={{opacity: S.lin('12.96s', 8, i * 2), color: C.green, fontSize: 30}}>✓</span>
            </div>
          </In>
        ))}
        {([[0, C.sky, 'part0', 'level A'], [3, C.rose, 'part2', 'level B'], [5, C.sand, 'part1', 'level C']] as [number, string, string, string][]).map(([i, c, a, b]) => (
          <In key={a} at="7.04s" x={700} y={laneY(i) - 62} w={150} from="left"><div style={{...txt(26, 800, c), textAlign: 'right'}}>{a}</div><div style={{...txt(24, 600, C.dim), textAlign: 'right'}}>{b}</div></In>
        ))}
        <Illus x={1600} y={laneY(6) + 40} at="7.04s" />
        <Lb at="10.72s" x={100} y={700} s={34} c={C.green} wt={700}>arithmetic: every deadline holds</Lb>
        <Lb at="15.20s" x={100} y={760} s={34} c={C.slate} wt={700}>hardware: every wall holds</Lb>
      </div>
      {/* the title */}
      <In at="18.36s" x={0} y={400} w={1920} from="pop">
        <div style={{...txt(150, 800, C.text), textAlign: 'center'}}>Never <span style={{position: 'relative', color: C.text}}>Late
          <span style={{position: 'absolute', left: '50%', top: 170 - 60 * (1 - S.ease('20.48s', 14)), transform: 'translateX(-50%)', opacity: S.lin('20.48s', 8), color: C.amber, fontSize: 80}}>▼</span>
        </span></div>
      </In>
    </>
  );
};
