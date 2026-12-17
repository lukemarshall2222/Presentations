// Scenes for section 11: Timing in practice (S11-1 … S11-5)
import React from 'react';
import {C, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Lane, Up, Dl, Blk, Brk, Span, Mark, Strike, Cmd, axis, Ticks, TASK, lerp, clamp01, mix, txt, range} from '../motifs';
import {SBox, Fly, Console} from './s8';
import {SegCode} from './s10';

const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, color: c}}>{t}</span>;

// ---------------------------------------------------------------- S11-1: a tool board of painted outlines with no tools on it
const MODS: [string, string, string][] = [
  ['rsk_ctx', '7.28s', 'a context type per task'],
  ['rsk_state', '9.32s', 'read-only state for the safe state'],
  ['rsk_resources', '11.36s', 'resource handles'],
  ['rsk_roles', '12.56s', 'typestate modules for endpoints'],
  ['rsk_target', '15.28s', "the board's clocks"],
  ['rsk_jobs', '16.36s', 'the Job wrappers the kernel calls'],
];
const API: [string, React.ReactNode][] = [
  ['21.60s', <>{mo('PerTask<T>', C.lilac)} {mo('(get, set, with)', C.dim)}</>],
  ['22.96s', mo('rsk::now()', C.lilac)],
  ['24.00s', mo('rsk_target::ms(n)', C.lilac)],
  ['25.52s', mo('rsk::debug', C.lilac)],
  ['26.80s', <>{mo('rsk::mmio::read / write', C.lilac)} <span style={{color: C.dim}}>inside your own windows</span></>],
];
export const F37: React.FC = () => {
  const S = useS();
  const unroll = S.ease('0.48s', 40);
  const grey = S.ease('18.96s', 12);
  const TOOLS: [string, string, string][] = [['sleep', '30.08s', 'M0,40 Q40,0 80,40 Q40,80 0,40 Z'], ['wait', '30.88s', 'M10,0 L70,0 L40,40 L70,80 L10,80 L40,40 Z'], ['timer', '31.68s', 'M40,0 A40,40 0 1 1 39.9,0 Z'], ['wall clock', '32.96s', 'M0,0 L80,0 L80,80 L0,80 Z']];
  return (
    <>
      {/* the generated file, unrolling */}
      <div style={{position: 'absolute', left: 100, top: 180, width: 600, height: 780 * unroll, overflow: 'hidden', borderRadius: 18, border: `3px solid ${rgba(C.lilac, 0.7)}`, background: rgba(C.lilac, 0.05), opacity: S.lin('0.48s', 6)}}>
        <div style={{...txt(26, 700, C.lilac, true), padding: '12px 20px', borderBottom: `2px solid ${rgba(C.lilac, 0.3)}`}}>gen/partition_main.rs</div>
        {MODS.map(([m, k, sub], i) => {
          const on = S.lin(k, 10);
          const g = i === 5 ? grey : 0;
          return (
            <div key={m} style={{position: 'absolute', left: 16, top: 70 + i * 116, width: 564, height: 104, boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${rgba(g > 0 ? C.dim : C.lilac, 0.25 + 0.5 * on)}`, background: rgba(C.lilac, 0.1 * on * (1 - g)), padding: '10px 16px'}}>
              {range(0, 3).map(j => <div key={j} style={{position: 'absolute', right: 20, top: 22 + j * 22, width: 120 - j * 30, height: 6, borderRadius: 3, background: rgba(C.dim, 0.25)}} />)}
              <div style={{...txt(30, 700, mix(C.lilac, C.dim, g), true), opacity: 0.35 + 0.65 * on}}>{m}</div>
              <div style={{...txt(25, 600, mix(C.text, C.dim, g)), opacity: on, marginTop: 4}}>{sub}</div>
            </div>
          );
        })}
      </div>
      <In at="3.44s" x={720} y={186} from="left"><Pill c={C.lilac} s={26}>≈ 70 lines</Pill></In>
      <Lb at="18.96s" x={720} y={ 180 + 70 + 5 * 116 + 30} s={28} c={C.dim}>not for you</Lb>
      {/* what a body can call */}
      <Lb at="20.08s" x={900} y={190} s={26} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>from a body</Lb>
      {API.map(([k, t], i) => <Lb key={k} at={k} x={900} y={240 + i * 60} s={28} c={C.text} wt={600}>{t}</Lb>)}
      {/* the pegboard */}
      <In at="30.08s" x={900} y={580} w={640} h={360} from="up">
        <div style={{width: 640, height: 360, boxSizing: 'border-box', borderRadius: 16, background: rgba(C.slate, 0.08), border: `3px solid ${rgba(C.slate, 0.7)}`, backgroundImage: `radial-gradient(${rgba(C.slate, 0.35)} 3px, transparent 3.5px)`, backgroundSize: '32px 32px'}} />
      </In>
      {S.on('30.08s') ? (
        <Svg>
          {TOOLS.map(([t, k, d], i) => S.on(k) ? (
            <g key={t} opacity={S.lin(k, 8)} transform={`translate(${960 + i * 150},${650})`}>
              <path d={d} fill={rgba(C.bg, 0.6)} stroke={C.text} strokeWidth={4} strokeDasharray="10 7" />
            </g>
          ) : null)}
        </Svg>
      ) : null}
      {TOOLS.map(([t, k], i) => <Lb key={t} at={k} x={1000 + i * 150} w={150} center y={760} s={26} c={C.text} wt={700}>{t}</Lb>)}
      <Lb at="31.68s" x={1220} w={600} center y={850} s={28} c={C.dim}>no tool here</Lb>
      <In at="35.84s" x={1580} y={700} from="left"><Pill c={C.lilac} s={32} mono>periodic</Pill></In>
      <Lb at="35.84s" x={1580} y={770} s={28} c={C.lilac}>the only way</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S11-2: the loop's second guard as a visible stop; a QEMU / board toggle
const CANT: [string, React.ReactNode, React.ReactNode, string][] = [
  ['27.12s', mo('async fn'), 'doesn’t compile', C.red],
  ['28.40s', <>a kept {mo('&mut')}</>, 'borrow error', C.red],
  ['29.84s', <>a second {mo('lock')}</>, mo('E0499', C.red), C.red],
  ['31.12s', mo('static mut'), mo('[PR-05]', C.red), C.red],
  ['32.32s', mo('loop {}'), mo('[PR-16]', C.red), C.red],
  ['33.32s', 'a self-call', 'Link Checker', C.slate],
  ['35.20s', <>no {mo('priority')}</>, mo('[PR-03]', C.red), C.red],
];
export const F38: React.FC = () => {
  const S = useS();
  const px = axis(260, 860, 0, 4);
  const LY = 720;
  const board = S.ease('16.88s', 10);
  const four = S.ease('22.64s', 14);
  const sleeveEnd = lerp(1, 4, four);
  const jobEnd = board > 0.5 && four < 0.5 ? 1 : 3;
  const run = S.ease('9.52s', 30);
  return (
    <>
      <SegCode x={100} y={180} w={1720} s={28} lines={[["'busy: while ", ['rsk::now().wrapping_sub(start) < rsk_target::ms(3)', 'g1'], ' ', ['&& i < 10_000_000', 'g2']]]}
        band={k => k === 'g1' ? S.lin('2.96s', 8) : S.lin('5.68s', 8)} bandC={k => k === 'g1' ? C.amber : C.green} border={C.slate} />
      {/* the loop track, gaining a stop */}
      {S.on('5.68s') ? (
        <Svg>
          <g opacity={S.lin('5.68s', 10)}>
            <path d="M160,380 C160,320 560,320 560,380 C560,440 160,440 160,380" fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="12 9" />
            <rect x={590} y={350} width={26} height={60} rx={5} fill={C.green} />
            <line x1={560} y1={380} x2={590} y2={380} stroke={C.green} strokeWidth={4} />
          </g>
        </Svg>
      ) : null}
      <Lb at="5.68s" x={160} y={444} s={26} c={C.dim}>a bound the lint can see</Lb>
      <In at="8.08s" x={640} y={358} from="left"><Pill c={C.amber} s={26}>WCET</Pill></In>
      {/* budget: QEMU vs the board */}
      {S.on('9.52s') ? (
        <>
          <div style={{position: 'absolute', left: 260, top: 520, display: 'flex', borderRadius: 999, border: `2.5px solid ${C.slate}`, overflow: 'hidden', opacity: S.lin('9.52s', 8)}}>
            {['QEMU', 'board'].map((t, i) => {
              const on = i === 0 ? (S.on('12.72s') ? 1 - board : 0) : board;
              return <div key={t} style={{...txt(28, 700, on > 0.5 ? C.bg : C.slate), background: rgba(C.slate, on), padding: '6px 24px'}}>{t}</div>;
            })}
          </div>
          <Svg>
            <g opacity={S.lin('9.52s', 8)}>
              <Lane x0={260} x1={860} y={LY} />
              <Ticks px={px} y={LY + 10} ts={[0, 1, 2, 3, 4]} s={24} />
              <Up x={px(0)} y={LY} h={90} />
              <Blk x1={px(0)} x2={px(jobEnd)} y={LY} c={C.sand} p={run} />
              {board > 0.5 && four < 0.5 ? <line x1={px(1)} y1={LY - 60} x2={px(1)} y2={LY + 4} stroke={C.red} strokeWidth={5} /> : null}
              <rect x={px(0) - 4} y={LY - 58} width={px(sleeveEnd) - px(0) + 8} height={62} rx={9} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray={S.on('12.72s') && board < 0.5 ? '10 8' : undefined} />
            </g>
          </Svg>
          <Lb at="9.52s" x={260} y={LY + 52} s={26} c={C.amber} mono>{four > 0.5 ? 'budget = 4.ms()' : 'budget = 1.ms()'}</Lb>
        </>
      ) : null}
      <Lb at="21.20s" x={600} y={LY + 52} s={26} c={four > 0.5 ? C.text : C.red} mono>count = 0</Lb>
      {/* what you can't write */}
      <Lb at="23.52s" x={1000} y={300} s={26} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>what you can't write</Lb>
      {CANT.map(([k, a, b, c], i) => (
        <In key={k} at={k} x={1000} y={350 + i * 64} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{...txt(28, 600, C.text), width: 280}}>{a}</span>
            <span style={{...txt(28, 700, C.dim)}}>⇒</span>
            <span style={{...txt(28, 700, c)}}>{b}</span>
          </div>
        </In>
      ))}
      <Cmd x={100} y={860} t="cargo xtask gen --check" at="37.80s" s={28} />
      <Lb at="40.24s" x={620} y={868} s={30} c={C.amber}>gen/ is stale: regenerate</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S11-3: a three-column contract signed by the application and the proof
const CON: [string, string, React.ReactNode, string][] = [
  ['period / mit', '5.60s', <>deferred; too many in a row ⇒ fault</>, 'T'],
  ['offset', '9.36s', 'spreads releases out', ''],
  ['deadline', '12.32s', <>the {mo('deadline_miss')} response</>, 'D'],
  ['budget', '15.52s', 'the overrun response', 'C'],
  ['priority', '18.88s', 'may be shared; earlier release first', 'priority'],
];
export const F39: React.FC = () => {
  const S = useS();
  const CX = 200, CY = 170, CW = 1520, CH = 660;
  const split = S.ease('29.12s', 14), join = S.ease('32.80s', 18);
  const SL: [number, number, boolean][] = [[0, 0.8, false], [0.8, 0.95, true], [0.95, 1.8, false], [1.8, 1.95, true], [1.95, 2.6, false], [2.6, 2.72, true], [2.72, 3.2, false]];
  const jx = axis(360, 1260, 0, 4);
  const bud = [1, 1.4, 2.2, 2.6, 3.1];
  return (
    <>
      <In at="1.60s" x={CX} y={CY} w={CW} h={CH} from="fade">
        <div style={{width: CW, height: CH, boxSizing: 'border-box', borderRadius: 22, background: rgba(C.panel2, 0.75), border: `2.5px solid ${rgba(C.hull, 0.45)}`}} />
      </In>
      <Lb at="25.04s" x={CX + CW / 2} w={600} center y={CY + 18} s={40} c={C.text} wt={800}>contract</Lb>
      <Lb at="1.60s" x={CX + 40} y={CY + 80} s={24} c={C.copper} wt={800} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the kernel</Lb>
      <Lb at="1.60s" x={CX + 760} y={CY + 80} s={24} c={C.lilac} wt={800} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the numbers</Lb>
      <Lb at="23.44s" x={CX + 1170} y={CY + 80} s={24} c={C.green} wt={800} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the analysis</Lb>
      {CON.map(([a, k, l, r], i) => (
        <React.Fragment key={a}>
          <Lb at="1.60s" d={i * 3} x={CX + 760} y={CY + 136 + i * 74} s={30} c={C.lilac} mono>{a}</Lb>
          <Lb at={k} x={CX + 700} w={660} right y={CY + 138 + i * 74} s={27} c={C.text} wt={600}>{l}</Lb>
          {r ? <Lb at="23.44s" d={i * 2} x={CX + 1170} y={CY + 136 + i * 74} s={30} c={C.green} mono>{r}</Lb> : null}
        </React.Fragment>
      ))}
      <Svg>
        {CON.map(([, , , r], i) => r ? <Arrow key={i} x1={CX + 1010} y1={CY + 156 + i * 74} x2={CX + 1150} y2={CY + 156 + i * 74} at="23.44s" d={i * 2} color={rgba(C.green, 0.7)} w={3} /> : null)}
        {S.on('26.96s') ? (
          <g opacity={S.lin('26.96s', 10)}>
            <line x1={CX + 120} y1={CY + 590} x2={CX + 620} y2={CY + 590} stroke={C.text} strokeWidth={2.5} />
            <line x1={CX + 900} y1={CY + 590} x2={CX + 1400} y2={CY + 590} stroke={C.text} strokeWidth={2.5} />
            <Tx x={CX + 370} y={CY + 628} s={26} c={C.text} w={600}>your application</Tx>
            <Tx x={CX + 1150} y={CY + 628} s={26} c={C.text} w={600}>the proof</Tx>
          </g>
        ) : null}
        {/* one Job, in slices, under one budget sleeve */}
        {S.on('29.12s') ? (
          <g opacity={S.lin('29.12s', 8)}>
            {SL.map(([a, b, k], i) => {
              const gapPx = 14 * split * (1 - join);
              return <rect key={i} x={jx(a) + i * gapPx} y={900} width={jx(b) - jx(a)} height={56} rx={4} fill={k ? C.copper : rgba(C.sand, 0.85)} />;
            })}
            <rect x={jx(0) - 6} y={892} width={(jx(3.4) - jx(0)) * join + 12} height={72} rx={10} fill="none" stroke={C.amber} strokeWidth={4} opacity={join} />
          </g>
        ) : null}
        {S.on('34.88s') ? bud.map((b, i) => <rect key={i} x={1460 + i * 54} y={980 - b * 28 * S.ease('34.88s', 12, i * 4)} width={40} height={b * 28 * S.ease('34.88s', 12, i * 4)} rx={5} fill={rgba(C.amber, 0.6)} stroke={C.amber} strokeWidth={2} />) : null}
      </Svg>
      <Lb at="29.12s" x={360} y={854} s={26} c={C.text}>one Job's slices, <span style={{color: C.copper}}>kernel calls</span> included</Lb>
      <Lb at="32.80s" x={1280} y={910} s={26} c={C.amber}>one budget</Lb>
      <Lb at="34.88s" x={1460} y={834} s={24} c={C.dim} w={300} wrap>the demo's budgets, after the first measurements</Lb>
      <Illus x={1740} y={940} at="34.88s" />
    </>
  );
};

// ---------------------------------------------------------------- S11-4: slow's Job dragged by its offset until a Release lands inside
export const F40: React.FC = () => {
  const S = useS();
  const px = axis(300, 1260, 0, 30);
  const swap = S.ease('25.76s', 20);
  const yT = lerp(420, 600, swap), yS = lerp(600, 420, swap);
  const off = lerp(5, 8, S.ease('14.00s', 20));
  const pre = S.on('20.32s') && !S.on('25.76s');
  const swapped = S.on('25.76s');
  const clip = S.ease('45.12s', 8);
  const dlog = !S.on('22.72s') ? '' : !S.on('27.44s') ? 's T S' : 's S T';
  const greyS = S.ease('48.00s', 10);
  return (
    <>
      <Svg>
        {S.on('1.68s') ? (
          <g opacity={S.lin('1.68s', 10)}>
            <Lane x0={300} x1={1260} y={yT} label="tick" c={TASK.log} mono sub={S.on('6.56s') ? (swapped ? 'P1' : 'P2') : undefined} />
            <Lane x0={300} x1={1260} y={yS} label="slow" c={C.sand} mono sub={S.on('6.56s') ? (swapped ? 'P2' : 'P1') : undefined} />
            <Ticks px={px} y={Math.max(yT, yS) + 12} ts={[0, 5, 10, 15, 20, 25, 30]} />
            {[0, 10, 20, 30].map(t => <Up key={t} x={px(t)} y={yT} h={80} />)}
            {[0, 20].map(t => <Blk key={t} x1={px(t)} x2={px(t + 1)} y={yT} c={TASK.log} h={40} />)}
            <Dl x={px(20)} y={yT} h={100} o={S.lin('29.52s', 8)} ok={1} />
          </g>
        ) : null}
        {/* the tick block at 10, which moves with the story */}
        {S.on('1.68s') ? <Blk x1={px(swapped ? 11 : 10)} x2={px(swapped ? 12 : 11)} y={yT} c={TASK.log} h={40} o={!S.on('14.00s') || S.on('20.32s') ? 1 : 0.35} /> : null}
        {S.on('29.52s') ? <rect x={px(12)} y={yT - 30} width={(px(20) - px(12)) * S.ease('29.52s', 14)} height={10} rx={5} fill={rgba(C.green, 0.7)} /> : null}
        {/* slow's offset handle and its Job */}
        {S.on('8.56s') ? (
          <g opacity={S.lin('8.56s', 8)}>
            <Up x={px(off)} y={yS} h={80} />
            <polygon points={`${px(off)},${yS + 4} ${px(off) - 12},${yS + 20} ${px(off) + 12},${yS + 20}`} fill={C.amber} />
            {!pre ? <Blk x1={px(off)} x2={px(swapped && clip > 0 ? lerp(off + 3, off + 2, clip) : off + 3)} y={yS} c={C.sand} /> : (
              <>
                <Blk x1={px(8)} x2={px(10)} y={yS} c={C.sand} />
                <Blk x1={px(11)} x2={px(12)} y={yS} c={C.sand} />
                <Brk xa={px(9)} xb={px(11.5)} y={yS - 64} />
              </>
            )}
            {S.on('40.96s') ? <rect x={px(8) - 4} y={yS - 52} width={px(10) - px(8) + 8} height={56} rx={9} fill="none" stroke={C.amber} strokeWidth={4} opacity={S.lin('40.96s', 8)} /> : null}
            {clip > 0 ? <line x1={px(10)} y1={yS - 56} x2={px(10)} y2={yS + 6} stroke={C.red} strokeWidth={5} opacity={clip} /> : null}
          </g>
        ) : null}
        {S.on('12.52s') && !S.on('14.00s') ? <rect x={px(1)} y={yT - 50} width={px(10) - px(1)} height={50} rx={8} fill={rgba(C.green, 0.12)} stroke={rgba(C.green, 0.5)} strokeWidth={2} /> : null}
        {S.on('15.52s') && !S.on('25.76s') ? <circle cx={px(10)} cy={yT - 86} r={22} fill="none" stroke={C.amber} strokeWidth={3} opacity={S.lin('15.52s', 8)} /> : null}
      </Svg>
      <Lb at="8.56s" x={px(off) - 60} y={yS + 50} s={24} c={C.amber} mono>offset {Math.round(off)}</Lb>
      <Lb at="29.52s" x={px(11) + 20} y={yT - 120} s={26} c={C.green} mono>10 ⇒ 11</Lb>
      {/* the downlink */}
      <Console x={1380} y={200} w={440} h={180} text={dlog.replace(/ /g, '')} s={44} o={S.lin('22.72s', 8)} grey={greyS > 0 ? {2: greyS} : {}} />
      {/* by hand */}
      <In at="32.64s" x={300} y={740} w={620} h={240} from="up">
        <SBox c={C.slate} w={620} h={240} s={28} pad="14px 22px">
          <div style={{...txt(26, 700, C.dim)}}>by hand, with the 3 ms of work</div>
          <div style={{...txt(30, 600, C.text, true), marginTop: 16, opacity: S.lin('34.64s', 8)}}>R_tick = 1</div>
          <div style={{...txt(30, 600, C.text, true), marginTop: 10}}>R_slow: <span style={{color: C.text, opacity: S.lin('36.40s', 8)}}>3</span><span style={{color: C.dim, opacity: S.lin('37.44s', 8)}}> → </span><span style={{color: C.text, opacity: S.lin('37.44s', 8)}}>4</span><span style={{color: C.dim, opacity: S.lin('39.36s', 8)}}> → </span><span style={{color: C.green, opacity: S.lin('39.36s', 8)}}>4</span></div>
        </SBox>
      </In>
      <Lb at="40.96s" x={1000} y={760} s={28} c={C.amber}>slow: a 2 ms budget</Lb>
      <Lb at="42.48s" x={1000} y={820} s={28} c={C.green}>QEMU: runs clean</Lb>
      <Lb at="45.12s" x={1000} y={880} s={28} c={C.red}>board: the Job is cut</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S11-5: a caution-and-warning panel lit as the log fills
const KINDS: [number, string][] = [[1, 'panic'], [2, 'MemManage'], [6, 'overrun'], [7, 'deadline miss'], [9, 'MIT violation'], [16, 'restart'], [17, 'stop'], [19, 'Job ended']];
export const F41: React.FC = () => {
  const S = useS();
  const walk = S.ease('3.24s', 60);
  const t7 = S.on('20.72s') ? (S.f - S.at('20.72s') < 12 ? 1 : 0.7) : S.on('16.88s') ? 0.5 + 0.5 * Math.abs(Math.cos(Math.min(4, (S.f - S.at('16.88s')) / 6) * Math.PI)) : 0;
  const t17 = S.ease('21.76s', 8);
  const tickN = S.on('18.96s') ? Math.min(Math.floor((Math.min(S.f, S.at('23.28s')) - S.at('18.96s')) / 6), 6) : 0;
  const bx = axis(420, 1500, 0, 12);
  const sect = S.on('45.80s') ? lerp(8, 5, S.ease('45.80s', 20)) : lerp(4, 8, S.ease('40.24s', 20));
  return (
    <>
      {/* the log strip */}
      {S.on('0.96s') ? (
        <div style={{position: 'absolute', left: 100, top: 180, width: 1720, height: 70, display: 'flex', gap: 8, opacity: S.lin('0.96s', 8)}}>
          {range(0, 16).map(i => <div key={i} style={{flex: 1, borderRadius: 8, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.06)}} />)}
        </div>
      ) : null}
      {S.on('3.24s') ? <div style={{position: 'absolute', left: 100 + walk * 1680, top: 170, width: 8, height: 90, borderRadius: 4, background: C.amber}} /> : null}
      <In at="6.72s" x={110} y={192} from="pop"><div style={{...txt(26, 700, C.text), background: C.panel2, border: `2px solid ${C.amber}`, borderRadius: 8, padding: '4px 12px'}}><span style={{fontFamily: MONO, color: C.amber}}>10</span> operating end</div></In>
      <In at="9.20s" x={440} y={192} from="pop"><div style={{...txt(26, 700, C.text), background: C.panel2, border: `2px solid ${C.amber}`, borderRadius: 8, padding: '4px 12px'}}><span style={{fontFamily: MONO, color: C.amber}}>18</span> safe state</div></In>
      {/* the panel */}
      {KINDS.map(([n, t], i) => {
        const lit = n === 7 ? t7 : n === 17 ? t17 : 0;
        return (
          <In key={n} at="10.52s" d={i * 2} x={100 + (i % 4) * 432} y={290 + Math.floor(i / 4) * 118} w={416} h={104} from="fade">
            <div style={{width: 416, height: 104, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${lit > 0 ? mix(C.slate, C.red, lit) : rgba(C.slate, 0.7)}`, background: lit > 0 ? rgba(C.red, 0.35 * lit) : rgba(C.slate, 0.06), display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px'}}>
              <span style={{...txt(34, 800, C.amber, true)}}>{n}</span>
              <span style={{...txt(30, 700, C.text)}}>{t}</span>
              {n === 7 && S.on('16.88s') ? <span style={{...txt(30, 800, C.red), marginLeft: 'auto'}}>× {S.on('20.72s') ? 1 : 4}</span> : null}
            </div>
          </In>
        );
      })}
      <Illus x={1660} y={526} at="10.52s" />
      {/* a small timetable: slow's deadline at 2 ms */}
      {S.on('14.24s') ? (
        <Svg>
          <g opacity={S.lin('14.24s', 8)}>
            <Lane x0={260} x1={860} y={680} label="slow" c={C.sand} mono />
            {[0, 1, 2, 3].map(k => <g key={k}><Up x={260 + k * 150} y={680} h={64} /><Blk x1={262 + k * 150} x2={262 + k * 150 + 60} y={680} c={C.sand} h={36} /><Dl x={262 + k * 150 + 40} y={680} h={80} miss={S.lin('16.88s', 6, k * 4)} /></g>)}
          </g>
        </Svg>
      ) : null}
      <In at="18.96s" x={100} y={730} from="left"><Pill c={C.red} s={26} mono>deadline_miss = STOP_PARTITION</Pill></In>
      <In at="18.96s" x={620} y={730} from="left"><div style={{...txt(28, 700, C.text)}}><span style={{fontFamily: MONO, color: TASK.log}}>tick</span> count <span style={{fontFamily: MONO, color: C.text}}>{tickN}</span></div></In>
      <Lb at="23.28s" x={620} y={772} s={24} c={C.dim}>frozen: same partition</Lb>
      {/* the verification job */}
      <Cmd x={1000} y={580} t="cargo xtask verify" at="24.72s" s={28} />
      <In at="24.72s" d={10} x={1000} y={660} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 14}}><Pill c={C.lilac} s={26}>Task Model</Pill><span style={{...txt(28, 700, C.dim)}}>⇒</span><Pill c={C.green} s={26}>Analyzer</Pill></div></In>
      <Lb at="30.16s" x={1000} y={730} s={30} c={C.red}>any R &gt; D ⇒ fail</Lb>
      {/* blocking pushes a response */}
      {S.on('33.04s') ? (
        <Svg>
          <g opacity={S.lin('33.04s', 8)}>
            <Lane x0={420} x1={1500} y={905} label="control" c={TASK.control} mono s={26} />
            <Lane x0={420} x1={1500} y={985} label="sensor" c={TASK.sensor} mono s={26} />
            <Blk x1={bx(0)} x2={bx(sect)} y={985} c={TASK.sensor} h={34} />
            <Dl x={bx(10)} y={905} h={70} miss={S.on('40.24s') && !S.on('45.80s') ? 1 : 0} />
            {S.on('37.60s') ? <Span xa={bx(0)} xb={bx(sect + 2)} y={858} c={TASK.control} o={S.lin('37.60s', 8)} /> : null}
            {S.on('45.80s') ? <rect x={bx(sect + 2)} y={852} width={Math.max(0, bx(10) - bx(sect + 2))} height={10} rx={5} fill={rgba(C.green, 0.75)} /> : null}
          </g>
        </Svg>
      ) : null}
      <Svg><Arrow x1={bx(4)} y1={960} x2={bx(5)} y2={872} at="37.60s" color={C.amber} w={4} bend={-20} /></Svg>
      <Lb at="33.04s" x={1530} y={958} s={26} c={TASK.sensor} mono>{S.on('45.80s') ? '5 ms section' : S.on('40.24s') ? '8 ms section' : 'section'}</Lb>
    </>
  );
};
