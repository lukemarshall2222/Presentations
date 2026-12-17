// Scenes for section 3: Tasks, Jobs and Releases (S3-1 … S3-3)
import React from 'react';
import {gridlines} from '@remotion/effects/gridlines';
import {C, rgba, useS, In, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Draw, Strike, axis, Lane, Ticks, Up, Dl, Blk, Span, range, lerp, clamp01, mix, txt, bump} from '../motifs';

// ---------------------------------------------------------------- S3-1: a thread's endless loop cut into Jobs
export const F09: React.FC = () => {
  const S = useS();
  const LX = 1360, LYc = 380, R = 150;
  const LANE = 860;
  const cut = S.ease('12.40s', 30);
  const pieces: [number, number, number, number][] = [ // arc from a0 to a1 (deg) → block from x1 to x2
    [-80, 20, 420, 760], [40, 140, 900, 1240], [160, 260, 1380, 1720],
  ];
  const job = S.ease('14.64s', 10);
  const pauseP = S.ease('19.92s', 20), sleepP = S.ease('20.48s', 20);
  const wait = S.ease('23.52s', 12);
  const [JX1, JX2] = [900, 1240];
  const stackO = S.lin('9.68s', 10) * (1 - S.ease('10.72s', 24));
  return (
    <>
      <In at="1.04s" x={100} y={200} w={620} h={400} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `3px solid ${C.sky}`, background: rgba(C.sky, 0.08), padding: '22px 30px'}}>
          <div style={{...txt(30, 800, C.sky), letterSpacing: 2, textTransform: 'uppercase'}}>Task</div>
          <div style={{...txt(30, 600, C.text), marginTop: 12, opacity: S.lin('3.12s', 10)}}>read the sensor, update the output</div>
          {([['name', 'sensor', '5.84s'], ['priority', '5', '6.64s'], ['body', 'fn sensor(cx)', '7.68s']] as [string, string, string][]).map(([k, v, t]) => (
            <div key={k} style={{display: 'flex', gap: 20, marginTop: 22, alignItems: 'baseline'}}>
              <div style={{...txt(28, 600, C.dim), width: 140}}>{k}</div>
              <div style={{...txt(32, 700, C.text, true), opacity: S.lin(t, 8)}}>{v}</div>
            </div>
          ))}
        </div>
      </In>
      <Illus x={100} y={620} t="for example" at="5.84s" />
      <Lb at="9.68s" x={LX} w={400} center y={LYc - R - 70} s={30} c={C.slate} out="12.40s">a thread</Lb>
      <Svg>
        {/* the loop: one ring until it is cut, then three pieces that lay themselves flat */}
        {S.on('9.68s') ? pieces.map(([a0, a1, x1, x2], i) => {
          const pts = range(0, 21).map(k => {
            const a = (lerp(a0, a1, k / 20) * Math.PI) / 180;
            const ax = LX + R * Math.cos(a), ay = LYc + R * Math.sin(a);
            const bx = lerp(x1, x2, k / 20), by = LANE - 22;
            return [lerp(ax, bx, cut), lerp(ay, by, cut)];
          });
          const d = pts.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
          const gapFill = cut > 0 ? 0 : 1;
          return <g key={i}>
            <Draw d={d} p={S.ease('9.68s', 20)} c={C.slate} w={lerp(8, 40, cut)} len={900} />
            {gapFill && i === 2 ? <polygon points={`${LX + R * Math.cos((262 * Math.PI) / 180) - 4},${LYc + R * Math.sin((262 * Math.PI) / 180) - 16} ${LX + R * Math.cos((262 * Math.PI) / 180) + 18},${LYc + R * Math.sin((262 * Math.PI) / 180) + 2} ${LX + R * Math.cos((262 * Math.PI) / 180) - 10},${LYc + R * Math.sin((262 * Math.PI) / 180) + 14}`} fill={C.slate} opacity={S.lin('9.68s', 10, 14)} /> : null}
          </g>;
        }) : null}
        {/* the cut points */}
        {cut > 0 && cut < 1 ? [20, 140, 260].map(a => <circle key={a} cx={LX + R * Math.cos((a + 10) * Math.PI / 180)} cy={LYc + R * Math.sin((a + 10) * Math.PI / 180)} r={14} fill="none" stroke={C.red} strokeWidth={4} opacity={bump(cut)} />) : null}
        {/* the stack column hanging from the thread */}
        {stackO > 0 ? <g opacity={stackO}>
          <line x1={LX} y1={LYc + R} x2={LX} y2={LYc + R + 30} stroke={C.slate} strokeWidth={4} />
          {range(0, 4).map(k => <rect key={k} x={LX - 60} y={LYc + R + 30 + k * 38} width={120} height={32} rx={5} fill={rgba(C.slate, 0.3 * (1 - S.ease('10.72s', 12, k * 3)))} stroke={C.slate} strokeWidth={2.5} />)}
        </g> : null}
        {/* the lane */}
        <Lane x0={360} x1={1780} y={LANE} p={S.ease('12.40s', 20)} label="" />
        {cut >= 1 ? pieces.map(([, , x1, x2], i) => <Blk key={i} x1={x1} x2={x2} y={LANE} h={44} c={i === 1 ? C.sky : C.slate} o={i === 1 ? 0.35 + 0.65 * job : 0.6} />) : null}
        {job > 0 ? <rect x={JX1 - 6} y={LANE - 50} width={JX2 - JX1 + 12} height={56} rx={10} fill="none" stroke={C.sky} strokeWidth={3} opacity={job} /> : null}
        {/* first statement, return */}
        {S.on('17.04s') ? <g opacity={S.lin('17.04s', 8)}><path d={`M${JX1 + 18},${LANE + 20} L${JX1},${LANE + 20} L${JX1},${LANE - 64} L${JX1 + 18},${LANE - 64}`} fill="none" stroke={C.text} strokeWidth={4} /></g> : null}
        {S.on('18.48s') ? <g opacity={S.lin('18.48s', 8)}><path d={`M${JX2 - 18},${LANE + 20} L${JX2},${LANE + 20} L${JX2},${LANE - 64} L${JX2 - 18},${LANE - 64}`} fill="none" stroke={C.text} strokeWidth={4} /></g> : null}
        {wait > 0 ? <rect x={JX2 - 10} y={LANE - 70} width={20} height={96} rx={8} fill={rgba(C.amber, 0.8 * wait)} /> : null}
        {/* pause and sleep marks that try to sit in the middle and slide off */}
        {pauseP > 0 && pauseP < 1 ? <g transform={`translate(${(JX1 + JX2) / 2 - 40 + 300 * clamp01(pauseP * 1.6 - 0.6)},${LANE - 120 + 80 * clamp01(pauseP * 1.6)})`} opacity={1 - clamp01(pauseP * 1.6 - 0.6)}>
          <rect x={-12} y={-26} width={9} height={36} rx={3} fill={mix(C.text, C.dim, clamp01(pauseP * 2 - 0.6))} /><rect x={6} y={-26} width={9} height={36} rx={3} fill={mix(C.text, C.dim, clamp01(pauseP * 2 - 0.6))} />
        </g> : null}
        {sleepP > 0 && sleepP < 1 ? <g transform={`translate(${(JX1 + JX2) / 2 + 40 + 300 * clamp01(sleepP * 1.6 - 0.6)},${LANE - 120 + 80 * clamp01(sleepP * 1.6)})`} opacity={1 - clamp01(sleepP * 1.6 - 0.6)}>
          <text x={0} y={0} fill={mix(C.text, C.dim, clamp01(sleepP * 2 - 0.6))} fontFamily="Figtree" fontWeight={800} fontSize={40}>zz</text>
        </g> : null}
      </Svg>
      <Lb at="14.64s" x={(JX1 + JX2) / 2} w={300} center y={LANE - 120} s={34} c={C.sky}>a Job</Lb>
      <Lb at="17.04s" x={JX1 - 10} w={300} right y={LANE + 34} s={28} c={C.text}>first statement</Lb>
      <Lb at="18.48s" x={JX2 + 10} y={LANE + 34} s={28} c={C.text}>return</Lb>
      <Lb at="19.92s" x={420} y={LANE - 140} s={28} c={C.dim}>no pause · no sleep</Lb>
      <Lb at="23.52s" x={JX2 + 30} y={LANE - 110} s={28} c={C.amber}>the only wait point</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S3-2: the Release grid a late Job can't bend
export const F10: React.FC = () => {
  const S = useS();
  const X0 = 300, X1 = 1770;
  const px = axis(X0, X1, 0, 70);
  const PY = 470, SY = 820; // periodic and sporadic baselines
  const gOn = S.on('4.56s') && !S.on('6.70s');
  const gp = S.ease('4.56s', 12) * (1 - S.ease('6.10s', 18));
  const hair = S.ease('6.20s', 12);
  const late = S.ease('9.12s', 26);
  const MIT = 12;
  const evs: [number, string, string][] = [[4, 'timer', '17.84s'], [21, 'pin edge', '18.64s'], [37, 'signal', '19.68s']];
  const slideR = S.ease('29.16s', 18);
  const cop = S.ease('32.88s', 12);
  return (
    <>
      <Svg>
        <Lane x0={X0} x1={X1} y={PY} label="periodic" c={C.text} p={S.ease('2.56s', 16)} />
        {S.on('2.56s') ? <Ticks px={px} y={PY + 14} ts={[0, 10, 20, 30, 40, 50, 60, 70]} o={S.lin('2.56s', 10)} /> : null}
        {/* the plain hairlines that take over from the effect */}
        {hair > 0 ? range(0, 8).map(k => <line key={k} x1={px(k * 10)} y1={PY - 170} x2={px(k * 10)} y2={PY} stroke={C.amber} strokeWidth={1.5} opacity={0.55 * hair} />) : null}
        {range(0, 8).map(k => <Up key={k} x={px(k * 10)} y={PY} h={80} o={S.lin('6.60s', 8, k * 2)} />)}
        {/* Jobs: 2 ms each, the one at 20 runs late, to 33 */}
        {[0, 10, 30, 40, 50, 60].map((t, i) => {
          const a = t === 30 ? 33 : t;
          return <Blk key={t} x1={px(a)} x2={px(a + 2)} y={PY} c={C.sky} p={S.ease('6.60s', 8, 10 + i * 2)} />;
        })}
        <Blk x1={px(20)} x2={px(lerp(22, 33, late))} y={PY} c={C.sky} p={S.ease('6.60s', 8, 12)} />
        {S.on('9.92s') ? <circle cx={px(30)} cy={PY - 90} r={22} fill="none" stroke={C.amber} strokeWidth={3} opacity={S.lin('9.92s', 8)} /> : null}
        {/* the ghost Release, measured from the late Job's end */}
        {S.on('13.44s') ? <g opacity={S.lin('13.44s', 8)}>
          <Up x={px(43)} y={PY} h={80} c={rgba(C.amber, 0.4)} />
          <line x1={px(43) - 26} y1={PY - 100} x2={px(43) + 26} y2={PY - 30} stroke={C.red} strokeWidth={5} opacity={S.lin('13.44s', 8, 6)} />
        </g> : null}
        {/* sporadic lane */}
        <Lane x0={X0} x1={X1} y={SY} label="sporadic" c={C.text} p={S.ease('14.80s', 16)} />
        {S.on('14.80s') ? <Ticks px={px} y={SY + 14} ts={[0, 10, 20, 30, 40, 50, 60, 70]} o={S.lin('14.80s', 10)} /> : null}
        {evs.map(([t, n, k]) => {
          const p = S.ease(k, 12);
          return S.on(k) ? <g key={n}>
            <circle cx={px(t)} cy={lerp(SY - 220, SY - 90, p)} r={12} fill={C.amber} opacity={1 - S.ease(k, 8, 12)} />
            <Up x={px(t)} y={SY} h={80} o={S.lin(k, 8, 10)} />
            <Span xa={px(t)} xb={px(t + MIT)} y={SY - 110} c={mix(C.amber, C.copper, cop)} o={S.lin('23.44s', 10)} />
          </g> : null;
        })}
        {S.on('28.32s') ? <g>
          <circle cx={px(42)} cy={lerp(SY - 220, SY - 90, S.ease('28.32s', 10))} r={12} fill={C.amber} opacity={1 - S.ease('28.32s', 8, 10)} />
          <Up x={px(lerp(42, 37 + MIT, slideR))} y={SY} h={80} o={S.lin('28.32s', 8, 8)} />
        </g> : null}
      </Svg>
      {/* the Release grid, painted by gridlines over the periodic band */}
      {gOn ? (
        <Fx x={X0} y={PY - 170} w={px(70) - X0 + 4} h={170} effects={gp > 0.001 ? [gridlines({gridSize: 210, lineWidth: Math.max(0.1, 3 * gp), lineColor: C.amber, offsetX: 105, offsetY: 0})] : []}>
          <div style={{position: 'absolute', inset: 0, background: rgba(C.amber, 0.04 * gp)}} />
        </Fx>
      ) : null}
      <Lb at="6.60s" x={X0} y={PY - 250} s={30} c={C.amber}>absolute instants</Lb>
      <Lb at="9.12s" x={px(21)} y={PY - 150} s={26} c={C.sky}>a late Job</Lb>
      <Lb at="13.44s" x={px(43) + 30} y={PY - 150} s={30} c={C.red}>no drift</Lb>
      {evs.map(([t, n, k]) => <Lb key={n} at={k} x={px(t) - 10} y={SY - 270} s={26} c={C.text}>{n}</Lb>)}
      <Lb at="23.44s" x={px(4)} y={SY - 170} s={26} c={C.amber}>MIT</Lb>
      <Lb at="28.32s" x={px(52)} y={SY - 270} s={26} c={C.text}>too soon</Lb>
      <Lb at="29.16s" x={px(52)} y={SY - 160} s={26} c={C.amber}>deferred</Lb>
      <Lb at="32.88s" x={1240} y={SY + 70} s={30} c={C.copper}>enforced by the kernel</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S3-3: one Job taking on three tags: window, sleeve, number
export const F11: React.FC = () => {
  const S = useS();
  const push = S.ease('7.92s', 30);
  const t0 = lerp(0, 17, push), t1 = lerp(60, 34, push);
  const px = axis(380, 1760, t0, t1);
  const LY = 600;
  const sleeve = S.ease('17.76s', 16);
  const wcet = S.ease('22.96s', 14);
  const settle = S.ease('25.96s', 14);
  const sleeveEnd = lerp(26, lerp(24.2, 23.9, settle), sleeve);
  const pin = S.ease('32.12s', 12);
  return (
    <>
      <Svg>
        <Lane x0={380} x1={1760} y={LY} label="a task" c={C.sky} p={S.ease('1.52s', 14)} />
        {S.on('1.52s') ? <Ticks px={px} y={LY + 14} ts={range(0, 7).map(k => k * 10).filter(t => t >= t0 - 0.01 && t <= t1 + 0.01)} o={S.lin('1.52s', 10)} /> : null}
        {range(0, 7).map(k => k * 10).filter(t => t >= t0 - 2 && t <= t1).map((t, i) => <Up key={t} x={px(t)} y={LY} h={90} o={S.lin('1.52s', 8, i * 2)} />)}
        {range(0, 6).map(k => k * 10).filter(t => t + 3 >= t0 && t <= t1).map((t, i) => <Blk key={t} x1={Math.max(380, px(t))} x2={px(t + 3)} y={LY} h={56} c={C.sky} p={S.ease('3.12s', 10, i * 3)} />)}
        {/* deadline */}
        {S.on('8.08s') ? <g>
          <Dl x={px(30)} y={LY} h={170} o={S.lin('8.08s', 8)} />
          <Span xa={px(20)} xb={px(30)} y={LY - 200} c={C.amber} o={S.lin('8.08s', 10)} label="deadline" s={30} />
        </g> : null}
        {S.on('13.44s') ? <circle cx={px(30)} cy={LY - 100} r={34} fill="none" stroke={C.amber} strokeWidth={4} opacity={S.lin('13.44s', 8) * (1 - S.lin('16.56s', 10))} /> : null}
        {S.on('16.56s') ? <Blk x1={px(25)} x2={px(28)} y={LY} h={56} c={C.sky} ghost o={0.6 * S.lin('16.56s', 10)} /> : null}
        {/* budget sleeve and measured WCET */}
        {sleeve > 0 ? <rect x={px(20) - 8} y={LY - 76} width={px(sleeveEnd) - px(20) + 8} height={96} rx={14} fill={rgba(C.amber, 0.1)} stroke={C.amber} strokeWidth={4} opacity={sleeve} /> : null}
        {wcet > 0 ? <rect x={px(20)} y={LY + 4} width={(px(23.6) - px(20)) * wcet} height={12} rx={5} fill={C.slate} /> : null}
        {/* the priority slot */}
        {S.on('27.28s') ? range(1, 8).map(n => {
          const lit = n === 7 ? S.ease('29.68s', 8) : 0;
          return <g key={n} opacity={S.lin('27.28s', 8, n)}>
            <rect x={80 + (n - 1) * 38} y={LY + 120} width={32} height={46} rx={6} fill={lit > 0 ? rgba(C.text, 0.2 + 0.6 * lit) : rgba(C.panel2, 1)} stroke={lit > 0 ? C.text : C.line} strokeWidth={2.5} />
            <Tx x={96 + (n - 1) * 38} y={LY + 153} s={26} c={lit > 0.5 ? C.bg : C.dim} mono>{n}</Tx>
          </g>;
        }) : null}
        {pin > 0 ? <g opacity={pin} transform={`translate(${360},${LY + 112 - 30 * (1 - pin)})`}><circle r={14} fill={C.lilac} /><line x1={0} y1={14} x2={0} y2={40} stroke={C.lilac} strokeWidth={5} /></g> : null}
      </Svg>
      <Lb at="1.52s" x={380} y={200} s={36} c={C.text}>every <span style={{color: C.amber}}>10 ms</span>, <span style={{color: C.sky}}>3 ms</span> of work</Lb>
      <Lb at="13.44s" x={px(30) + 40} y={LY - 128} s={28} c={C.amber} out="16.56s">at most the period</Lb>
      <Lb at="16.56s" x={px(30) + 40} y={LY - 128} s={28} c={C.dim}>one Job in flight</Lb>
      <Lb at="17.76s" x={px(20) - 8} y={LY + 160} s={30} c={C.amber}>budget</Lb>
      <Lb at="22.96s" x={px(20) - 8} y={LY + 206} s={28} c={C.slate}>measured WCET</Lb>
      <Lb at="25.96s" x={px(20) - 8} y={LY + 252} s={28} c={C.text}>covers it</Lb>
      <Lb at="27.28s" x={80} y={LY + 70} s={28} c={C.dim}>priority</Lb>
      <Lb at="29.68s" x={80} y={LY + 180} s={28} c={C.text}>7 most urgent</Lb>
      <Lb at="32.12s" x={80} y={LY + 226} s={28} c={C.lilac}>fixed at build time</Lb>
    </>
  );
};
