// Scenes for section 14: The whole system (S14-1 … S14-5)
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Mark, axis, Lane, Ticks, Up, Dl, Blk, Ladder, rungY, Hull, Porthole, Downlink, Cmd, RUN, TASK, LETTER, lerp, clamp01, mix, bump, txt} from '../motifs';

// ---------------------------------------------------------------- S14-1: the tasks sorting by period, `pulse` settling below its slot
const DEMO: {t: string; part: string; prio: number; rel: string; per: string; spor?: boolean}[] = [
  {t: 'control', part: 'part0 (A)', prio: 7, rel: 'every 10 ms', per: '10'},
  {t: 'echo', part: 'part0 (A)', prio: 6, rel: 'sporadic, Signal tick, MIT 20 ms', per: '20', spor: true},
  {t: 'sensor', part: 'part0 (A)', prio: 5, rel: 'every 20 ms, offset 5 ms', per: '20'},
  {t: 'pulse', part: 'part1 (C)', prio: 4, rel: 'sporadic, dual timer, MIT 15 ms', per: '15', spor: true},
  {t: 'filter', part: 'part2 (B)', prio: 3, rel: 'every 25 ms', per: '25'},
  {t: 'log', part: 'part1 (C)', prio: 2, rel: 'every 40 ms', per: '40'},
  {t: 'sampler', part: 'part2 (B)', prio: 1, rel: 'every 100 ms', per: '100'},
];
export const F51: React.FC = () => {
  const S = useS();
  const MY = 225, MH = 230;
  const mods: [number, number, string, string, string][] = [[120, 560, C.sky, 'part0 · level A', 'RECORD_AND_CONTINUE'], [720, 520, C.rose, 'part2 · level B', 'END_JOB'], [1280, 520, C.sand, 'part1 · level C', 'END_JOB']];
  const tok: Record<string, [number, number]> = {control: [210, 315], echo: [370, 315], sensor: [530, 315], filter: [820, 315], sampler: [990, 315], pulse: [1380, 315], log: [1540, 315]};
  const LX = 170, LYr = 580, GAP = 62;
  const ry = (n: number) => rungY(LYr, GAP, n);
  const TX = 600, TW = 1180;
  const blink = (k: number) => S.on('41.96s') ? 1 - 0.7 * bump(clamp01((S.f - S.at('41.96s') - k * 2) / 14)) : 1;
  const lift = S.ease('26.44s', 18) * (1 - S.ease('28.16s', 18));
  return (
    <>
      <H color={C.sky} at="0.20s">The demo</H>
      <Svg>
        {mods.map(([x, w, c], i) => <Hull key={i} x={x} y={MY} w={w} h={MH} c={c} o={S.lin('1.44s', 10, i * 3)} />)}
        {/* five ports in the Kernel's copper frames */}
        {[[700, 270], [700, 330], [700, 390], [1260, 300], [1260, 370]].map(([x, y], i) => S.on('13.28s') ? <rect key={i} x={x - 14} y={y - 16} width={28} height={32} rx={6} fill={rgba(C.copper, 0.35)} stroke={C.copper} strokeWidth={3} opacity={S.lin('13.28s', 8, i * 3)} /> : null)}
        {/* a timer porthole in part1 */}
        {S.on('8.80s') ? <Porthole x={1720} y={MY + MH} r={22} o={S.lin('8.80s', 8)} /> : null}
        {/* the end-to-end thread */}
        {S.on('14.64s') ? <path d="M210,341 L210,440 L820,440 L820,341 M820,440 L1540,440 L1540,341" fill="none" stroke={C.amber} strokeWidth={4} strokeLinejoin="round" strokeDasharray="2400" strokeDashoffset={2400 * (1 - S.ease('14.64s', 24))} /> : null}
        {/* upward messages, each with a probe at its end */}
        <Arrow x1={1500} y1={MY - 4} x2={1000} y2={MY - 4} at="37.52s" color={C.sand} w={4} bend={-16} />
        <Arrow x1={1460} y1={MY - 4} x2={460} y2={MY - 4} at="37.52s" d={6} color={C.sand} w={4} bend={-36} />
        {S.on('37.52s') ? [1000, 460].map((x, i) => <circle key={x} cx={x} cy={MY - 4} r={11} fill={C.bg} stroke={C.green} strokeWidth={4} opacity={S.lin('37.52s', 8, 12 + i * 6)} />) : null}
        {/* the ladder */}
        <Ladder x={LX} y={LYr} w={210} gap={GAP} o={S.lin('16.72s', 10)} rungs={S.ease('17.20s', 30)} />
      </Svg>
      {mods.map(([x, , c, t, resp], i) => (
        <React.Fragment key={i}>
          <Lb at="2.44s" x={x + 22} y={MY + 14} s={26} c={c} wt={800}>{t}</Lb>
          <In at={i === 0 ? '31.24s' : '35.16s'} d={i * 3} x={x + (i === 0 ? 250 : 300)} y={MY + 12} from="down"><Pill c={i === 0 ? C.green : C.copper} s={24} mono>{resp}</Pill></In>
        </React.Fragment>
      ))}
      {DEMO.map((d, i) => (
        <In key={d.t} at="4.56s" d={i * 3} x={tok[d.t][0] - 70} y={tok[d.t][1] - 22} w={140} from="pop">
          <div style={{textAlign: 'center'}}><Pill c={TASK[d.t]} s={24} mono>{d.t}</Pill></div>
        </In>
      ))}
      <In at="6.40s" x={290} y={375} from="pop"><Pill c={C.text} s={24}>resource</Pill></In>
      <In at="6.40s" d={4} x={420} y={375} from="pop"><Pill c={C.text} s={24}>resource</Pill></In>
      <In at="8.00s" x={555} y={375} from="pop"><Pill c={C.amber} s={24}>signal</Pill></In>
      <Lb at="8.80s" x={1580} y={395} s={24} c={C.slate} wt={700}>timer</Lb>
      <In at="10.32s" x={900} y={375} from="pop"><Pill c={C.slate} s={24}>FPU</Pill></In>
      <In at="11.84s" x={1010} y={375} from="pop"><Pill c={C.slate} s={24}>DMA</Pill></In>
      <Lb at="13.28s" x={1300} y={395} s={24} c={C.copper} wt={700}>five endpoints</Lb>
      <Lb at="14.64s" x={1060} y={448} s={24} c={C.amber} wt={700} out="16.72s">end-to-end</Lb>
      <Illus x={420} y={480} at="1.44s" />
      {/* the inventory, as it is named (cleared when the table arrives) */}
      {([['2.44s', 'three partitions at three levels'], ['4.56s', 'seven tasks'], ['6.40s', 'shared resources with invariants'], ['8.00s', 'a signal'], ['8.80s', 'a timer-driven task'], ['10.32s', 'a floating-point task'], ['11.84s', 'a DMA request'], ['13.28s', 'five endpoints'], ['14.64s', 'an end-to-end deadline']] as [string, string][]).map(([k, t], i) => (
        <Lb key={t} at={k} out="16.72s" x={i < 5 ? 160 : 1000} y={560 + (i % 5) * 76} s={34} c={C.text} wt={600}>{t}</Lb>
      ))}
      {/* the table, each task on its rung */}
      {DEMO.map((d, i) => (
        <In key={d.t} at="17.20s" d={i * 5} x={TX} y={ry(d.prio) - 26} w={TW} h={52} from="left">
          <div style={{display: 'flex', alignItems: 'center', height: '100%', boxSizing: 'border-box', padding: '0 18px', borderRadius: 12, background: rgba(C.panel2, 0.9), border: `2px solid ${d.t === 'pulse' && S.on('28.16s') ? C.amber : rgba(C.line, 0.9)}`, borderLeft: `7px solid ${TASK[d.t]}`}}>
            <span style={{...txt(26, 700, TASK[d.t], true), width: 150}}>{d.t}</span>
            <span style={{...txt(26, 600, C.text), width: 170}}>{d.part}</span>
            <span style={{...txt(26, 700, C.text, true), width: 60, opacity: blink(i)}}>{d.prio}</span>
            <span style={{...txt(26, 500, C.text), width: 560, opacity: blink(i)}}>{d.rel}</span>
            <span style={{opacity: S.lin('20.64s', 8, i * 3)}}><Pill c={d.spor && S.on('23.16s') ? C.amber : C.slate} s={24} mono>{d.per}</Pill></span>
          </div>
        </In>
      ))}
      <Lb at="20.64s" x={1650} y={ry(7) - 64} s={24} c={C.dim} wt={700}>T / MIT</Lb>
      {/* where the MIT alone would put the sporadic tasks */}
      <In at="23.16s" x={410} y={ry(6.5) - 22} from="fade"><Pill c={C.amber} s={24} mono style={{borderStyle: 'dashed', background: 'transparent'}}>pulse 15</Pill></In>
      <In at="23.16s" x={410} y={ry(5.5) - 22} from="fade" out="26.44s"><Pill c={C.amber} s={24} mono style={{borderStyle: 'dashed', background: 'transparent'}}>echo 20</Pill></In>
      {S.on('26.44s') ? (
        <div style={{position: 'absolute', left: 410, top: lerp(ry(4), ry(6.5), lift) - 22}}><Pill c={TASK.pulse} s={24} mono solid>pulse 15</Pill></div>
      ) : null}
      <Lb at="28.16s" x={410} y={ry(4) + 24} s={24} c={C.amber}>on purpose</Lb>
      {/* the declaration, changed */}
      <In at="41.96s" x={700} y={140} from="fade"><div style={{...txt(26, 600, C.dim)}}><span style={{...txt(26, 600, C.lilac, true)}}>apps/p1-demo/decl/src/lib.rs</span> · changed after a measurement or an analysis</div></In>
    </>
  );
};

// ---------------------------------------------------------------- S14-2: one module blinking through restarts while `control`'s lane holds
const LEG: [string, string, string][] = [['A', 'control', '5.32s'], ['E', 'echo', '6.72s'], ['B', 'sensor', '8.08s'], ['D', 'pulse', '9.60s'], ['F', 'filter', '10.96s'], ['C', 'log', '12.40s'], ['G', 'sampler', '13.84s']];
const CNT: [string, string, string?][] = [['control', '20', '27.36s'], ['sensor', '9'], ['log', '5'], ['pulse', '9'], ['echo', '6'], ['blocked_releases', '9', '28.80s'], ['filter', '8', '30.44s']];
export const F52: React.FC = () => {
  const S = useS();
  const px = axis(1100, 1760, 0, 12);
  const LN = ['control', 'filter', 'log', 'sampler'];
  const ly = (i: number) => 290 + i * 78;
  const first = 'AFCG';
  const line = S.ease('19.76s', 18);
  const fl = S.on('35.36s');
  const blinkP = S.on('40.12s') ? (Math.floor((S.f - S.at('40.12s')) / 9) % 2) : 0;
  const restarts = S.on('40.12s') ? Math.min(12, Math.floor((S.f - S.at('40.12s')) / 18) + 1) : 0;
  const cpx = axis(1150, 1780, 0, 60);
  return (
    <>
      <H color={C.slate} at="0.20s">The run, decoded</H>
      <Downlink x={100} y={230} w={470} h={250} text={RUN} n={S.on('0.48s') ? (S.f - S.at('0.48s')) / 1.5 : 0} s={30} o={S.lin('0.48s', 10)} />
      {LEG.map(([l, t, k], i) => (
        <In key={l} at={k} x={610} y={232 + i * 40} from="left">
          <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
            <span style={{...txt(28, 800, LETTER[l], true), width: 24}}>{l}</span><span style={{...txt(26, 600, C.text, true)}}>{t}</span>
          </div>
        </In>
      ))}
      <Svg>
        {LN.map((t, i) => <Lane key={t} x0={1100} x1={1760} y={ly(i)} label={t} c={TASK[t]} mono s={26} p={S.ease('14.96s', 12, i * 2)} />)}
        {S.on('14.96s') ? <Ticks px={px} y={ly(3) + 12} ts={[0, 2, 4, 6, 8, 10, 12]} o={S.lin('14.96s', 10)} /> : null}
        {first.split('').map((l, i) => {
          const drop = S.ease('15.20s', 14, i * 4);
          if (drop <= 0) return null;
          const x = lerp(px(0), px(i), line), y0 = 330, y1 = ly(i) - 40;
          return (
            <g key={l}>
              <rect x={x} y={lerp(y0, y1, drop)} width={px(1) - px(0) - 4} height={38} rx={6} fill={rgba(LETTER[l], 0.88)} />
              <text x={x + (px(1) - px(0)) / 2 - 2} y={lerp(y0, y1, drop) + 28} textAnchor="middle" fill={C.bg} fontFamily="JetBrains Mono" fontWeight={800} fontSize={26}>{l}</text>
            </g>
          );
        })}
        {S.on('22.56s') ? (() => { const d = S.ease('22.56s', 12); return (
          <g><rect x={px(10)} y={lerp(330, ly(0) - 40, d)} width={px(1) - px(0) - 4} height={38} rx={6} fill={rgba(LETTER.A, 0.88)} />
            <text x={px(10.5) - 2} y={lerp(330, ly(0) - 40, d) + 28} textAnchor="middle" fill={C.bg} fontFamily="JetBrains Mono" fontWeight={800} fontSize={26}>A</text></g>); })() : null}
        {[0, 10].map(t => <Up key={t} x={px(t)} y={ly(0)} h={56} o={S.lin('15.20s', 8)} />)}
        {/* the flood */}
        {fl ? (
          <g opacity={S.lin('35.36s', 10)}>
            <Lane x0={1150} x1={1780} y={720} label="control" c={TASK.control} mono s={26} />
            {[0, 10, 20, 30, 40, 50].map(t => <g key={t}><Blk x1={cpx(t)} x2={cpx(t + 1)} y={720} h={30} c={TASK.control} /><Dl x={cpx(t + 10) - 2} y={720} h={56} ok={S.ease('43.76s', 10)} /></g>)}
            <Hull x={1000} y={790} w={330} h={130} c={C.sand} o={1} fill={blinkP ? 0.02 : 0.18} />
            <Hull x={1450} y={790} w={330} h={130} c={C.sky} />
            <Tx x={1165} y={862} s={26} c={blinkP ? C.dim : C.sand}>part1 · sends replies</Tx>
            <Tx x={1615} y={862} s={26} c={C.sky}>part0</Tx>
            {[0, 1, 2].map(k => {
              const p = ((S.f - S.at('35.36s')) / 30 + k / 3) % 1;
              const x = lerp(1340, 1440, p);
              const red = S.on('37.20s');
              return <rect key={k} x={x - 18} y={836} width={36} height={28} rx={5} fill={rgba(red ? C.red : C.sand, 0.6)} stroke={red ? C.red : C.sand} strokeWidth={2} />;
            })}
            {Array.from({length: restarts}, (_, k) => <line key={k} x1={1010 + k * 18} y1={940} x2={1010 + k * 18} y2={972} stroke={C.sand} strokeWidth={4} />)}
          </g>
        ) : null}
      </Svg>
      <Illus x={1600} y={ly(3) + 54} at="15.20s" />
      <Lb at="19.76s" x={1100} y={200} s={26} c={C.dim} wt={600} out="34.96s">0 ms: in priority order</Lb>
      {/* counters */}
      <Lb at="25.00s" x={100} y={560} s={26} c={C.dim} wt={700}>safe state: counter, against the prediction</Lb>
      {CNT.map(([t, v, k], i) => {
        const col = i < 4 ? 0 : 1, row = i % 4;
        const g = k ? S.lin(k, 8) : 0;
        return (
          <In key={t} at="25.00s" d={i * 2} x={100 + col * 440} y={610 + row * 54} from="left">
            <div style={{...txt(28, 700, g > 0 ? mix(C.text, C.green, g) : C.text, true)}}>{t}={v} {g > 0 ? <span style={{color: C.green}}>✓</span> : null}</div>
          </In>
        );
      })}
      <Lb at="25.00s" d={14} x={540} y={772} s={28} c={C.dim} mono>…</Lb>
      <In at="33.92s" x={100} y={850} from="pop"><Pill c={C.green} s={34} mono solid>RSK-OK</Pill></In>
      {/* the flood */}
      <Cmd x={1000} y={600} t="cargo xtask qemu --flood" at="35.36s" s={26} />
      <Lb at="37.20s" x={1380} y={760} s={24} c={C.red}>invalid</Lb>
      <Lb at="40.12s" x={1240} y={940} s={24} c={C.sand} wt={700}>restarts</Lb>
      <Lb at="43.76s" x={1500} y={604} s={24} c={C.green} wt={700}>every ▼ kept</Lb>
      <Lb at="46.88s" x={1450} y={940} s={32} c={C.green} wt={800}>temporal partitioning</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S14-3: a slack too thin to see until the camera dives into it
export const F53: React.FC = () => {
  const S = useS();
  const z = S.ease('16.76s', 45) * (1 - S.ease('20.72s', 26));
  const W = 250000 * Math.pow(360 / 250000, z);
  const xe = 1780;
  const bx = (v: number) => xe - (250000 - v) * (1660 / W);
  const bh = lerp(60, 240, z), by = 800 - bh / 2;
  const cardO = 1 - 0.7 * z;
  const terms: [string, React.ReactNode, string][] = [['5.12s', <>C <b style={{color: C.text}}>25,000</b></>, ''], ['5.96s', <>B <b style={{color: C.text}}>212,500</b></>, "(sensor's Critical Section)"], ['8.88s', <>overheads <b style={{color: C.text}}>12,200</b></>, '']];
  const stamp = S.sp('24.72s', 0, {damping: 11, stiffness: 160});
  return (
    <>
      <H color={C.green} at="0.20s">The Analyzer's verdict</H>
      <In at="3.44s" x={100} y={230} w={760} h={420} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 20, background: '#0d1117', border: `2.5px solid ${rgba(C.slate, 0.7)}`, padding: '18px 28px', opacity: cardO}}>
          <div style={{...txt(28, 800, C.slate)}}>report · <span style={{...txt(28, 800, TASK.control, true)}}>control</span></div>
          {terms.map(([k, t, n], i) => (
            <div key={i} style={{...txt(30, 600, C.dim, true), marginTop: 14, opacity: S.lin(k, 8)}}>{t} <span style={{...txt(24, 600, C.dim)}}>{n}</span></div>
          ))}
          <div style={{height: 3, background: C.line, margin: '16px 0'}} />
          <div style={{...txt(32, 800, C.text, true), opacity: S.lin('10.68s', 8)}}>R = 249,700 cycles</div>
          <div style={{...txt(32, 800, C.amber, true), marginTop: 10, opacity: S.lin('15.12s', 8)}}>D = 250,000</div>
        </div>
      </In>
      <Svg>
        {S.on('16.40s') ? (
          <g opacity={S.lin('16.40s', 10)}>
            <rect x={Math.max(-40, bx(0))} y={by} width={bx(249700) - Math.max(-40, bx(0))} height={bh} rx={8} fill={rgba(TASK.control, 0.85)} />
            <rect x={bx(249700)} y={by} width={bx(250000) - bx(249700)} height={bh} rx={4} fill={C.green} />
            <line x1={bx(250000)} y1={by - 30} x2={bx(250000)} y2={by + bh + 10} stroke={C.amber} strokeWidth={4} />
            {z < 0.1 ? <g opacity={1 - z * 10}>
              <Tx x={120} y={by + bh + 42} s={26} c={C.dim} mono a="start">0</Tx>
              <Tx x={1780} y={by + bh + 42} s={26} c={C.amber} mono a="end">250,000</Tx>
              <Tx x={300} y={by - 16} s={26} c={TASK.control} a="start">R = 249,700</Tx>
            </g> : null}
          </g>
        ) : null}
      </Svg>
      {z > 0.6 ? <div style={{position: 'absolute', left: bx(249700), width: bx(250000) - bx(249700), top: by + bh / 2 - 30, textAlign: 'center', opacity: clamp01((z - 0.6) * 4), ...txt(52, 800, C.bg, true)}}>300 cycles</div> : null}
      <In at="18.88s" x={1020} y={560} from="up" out="20.72s"><div style={{...txt(36, 800, C.green)}}>= 12 µs at 25 MHz</div></In>
      <In at="20.72s" x={1100} y={890} from="pop"><Pill c={C.green} s={40} solid>PASS</Pill></In>
      <Lb at="21.76s" x={1300} y={900} s={34} c={C.text} wt={700}>utilisation 89%</Lb>
      {/* the stamp */}
      {S.on('24.72s') ? (
        <div style={{position: 'absolute', left: 130, top: 580, transform: `rotate(-5deg) scale(${lerp(1.8, 1, stamp)})`, opacity: Math.min(1, stamp * 1.5), padding: '14px 26px', border: `6px solid ${C.amber}`, borderRadius: 14, background: rgba(C.bg, 0.6), ...txt(40, 900, C.amber), letterSpacing: 2}}>PLACEHOLDER TIMING: NOT EVIDENCE</div>
      ) : null}
      {S.on('29.44s') ? (
        <Svg>
          <g opacity={S.lin('29.44s', 10)}>
            <rect x={920} y={460} width={150} height={90} rx={10} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            <rect x={940} y={480} width={50} height={50} rx={6} fill="none" stroke={C.slate} strokeWidth={3} />
            {[0, 1, 2].map(k => <line key={k} x1={1010} y1={485 + k * 18} x2={1055} y2={485 + k * 18} stroke={C.slate} strokeWidth={3} />)}
          </g>
        </Svg>
      ) : null}
      <Lb at="29.44s" x={1090} y={482} s={28} c={C.slate} wt={700}>real numbers: measured</Lb>
      <In at="31.20s" x={920} y={250} from="left"><div style={{...txt(28, 600, C.text, true)}}>target/xtask-verify/evidence/ <span style={{color: C.dim}}>(analysis-rta-*)</span></div></In>
      <Cmd x={920} y={320} t="cargo run -p rsk-analyzer … --placeholders" at="34.56s" s={26} />
    </>
  );
};

// ---------------------------------------------------------------- S14-4: the isolation matrix, every cell a forbidden access that faults
export const F54: React.FC = () => {
  const S = useS();
  const rows = ['part0', 'part1', 'part2'];
  const cols = ['part0', 'part1', 'part2', 'Kernel'];
  const colC: Record<string, string> = {part0: C.sky, part1: C.sand, part2: C.rose, Kernel: C.copper};
  const GX = 1340, GY = 360, CS = 112;
  const modes: [string, string][] = [['--spike-only', '12.12s'], ['--release-timing', '14.04s'], ['--response', '16.20s'], ['--isolation', '17.52s'], ['--cycles', '19.84s']];
  const rec = S.on('22.24s') ? ((S.f - S.at('22.24s')) / 24) : -1;
  return (
    <>
      <H color={C.slate} at="0.20s">On the hardware</H>
      {/* the two declarations */}
      <In at="2.00s" x={100 + 540 * S.ease('2.00s', 20)} y={240} w={520} h={120} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: '#14121c', border: `2.5px solid ${C.lilac}`, padding: '14px 20px'}}>
          <div style={{...txt(26, 700, C.lilac, true)}}>decl/src/nrf52840.rs</div>
          <div style={{...txt(24, 600, C.dim)}}>feature <span style={{...txt(24, 600, C.lilac, true)}}>nrf52840</span></div>
        </div>
      </In>
      <In at="0.20s" x={100} y={240} w={520} h={120} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: '#14121c', border: `2.5px solid ${rgba(C.lilac, 0.6)}`, padding: '14px 20px'}}>
          <div style={{...txt(26, 700, C.lilac, true)}}>decl/src/lib.rs</div>
          <div style={{...txt(24, 600, C.dim)}}>the declaration</div>
        </div>
      </In>
      <In at="6.28s" x={660} y={390} from="down"><Pill c={C.lilac} s={26} mono>gen-nrf52840/</Pill></In>
      {/* the rig */}
      <Svg>
        {S.on('7.40s') ? (
          <g opacity={S.lin('7.40s', 12)}>
            {[0, 1, 2].map(k => (
              <g key={k} opacity={k === 2 ? 0.35 : 1}>
                <rect x={110 + k * 240} y={830} width={200} height={120} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} strokeDasharray={k === 2 ? '9 7' : undefined} />
                <rect x={150 + k * 240} y={860} width={60} height={60} rx={6} fill="none" stroke={C.slate} strokeWidth={3} />
                {[0, 1, 2, 3].map(j => <circle key={j} cx={240 + k * 240 + j * 18} cy={900} r={5} fill={C.slate} />)}
              </g>
            ))}
            <rect x={840} y={830} width={240} height={120} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            <path d="M860,900 l20,0 l0,-30 l20,0 l0,30 l20,0 l0,-30 l20,0 l0,30 l20,0 l0,-30 l20,0 l0,30 l40,0" fill="none" stroke={C.green} strokeWidth={3} />
            <path d="M310,890 C 330,990 820,990 840,900" fill="none" stroke={rgba(C.slate, 0.7)} strokeWidth={3} />
            <path d="M550,890 C 570,960 800,960 840,920" fill="none" stroke={rgba(C.slate, 0.7)} strokeWidth={3} />
          </g>
        ) : null}
        {rec >= 0 ? [0, 1, 2].map(k => {
          const p = clamp01(rec - k * 0.4);
          return p > 0 && p < 1 ? <rect key={k} x={lerp(960, 680, p) - 30} y={lerp(820, 650, p)} width={60} height={40} rx={6} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2} /> : null;
        }) : null}
      </Svg>
      <Lb at="7.40s" x={110} y={960} s={24} c={C.slate} wt={600}>two or three development kits · a logic analyzer · <span style={{...txt(24, 600, C.slate, true)}}>hil-rig.toml</span></Lb>
      <Illus x={900} y={968} at="7.40s" />
      <div style={{position: 'absolute', left: 100, top: 730, display: 'flex', gap: 12}}>
        {modes.map(([t, k]) => <span key={t} style={{opacity: S.lin(k, 8), transform: `translateY(${(1 - S.ease(k, 10)) * 20}px)`}}><Pill c={C.slate} s={24} mono>{t}</Pill></span>)}
      </div>
      <In at="22.24s" x={600} y={600} from="fade"><Pill c={C.slate} s={28}>Analyzer</Pill><span style={{...txt(26, 600, C.slate, true), marginLeft: 14}}>docs/hil/</span></In>
      <Lb at="22.24s" x={600} y={556} s={24} c={C.dim} wt={600}>measurements become records</Lb>
      {/* the isolation matrix */}
      <Lb at="24.48s" x={GX - 160} y={240} s={28} c={C.text} wt={800}>isolation suite</Lb>
      <Lb at="24.48s" x={GX} y={300} s={24} c={C.dim} wt={600}>target →</Lb>
      {cols.map((c, j) => <Lb key={c} at="24.48s" d={j * 2} x={GX + j * CS + CS / 2} w={CS} center y={GY - 36} s={24} c={colC[c]}>{c}</Lb>)}
      {rows.map((r, i) => <Lb key={r} at="24.48s" d={i * 2} x={GX - 20} w={140} right y={GY + i * CS + CS / 2 - 16} s={24} c={colC[r]}>{r}</Lb>)}
      <Svg>
        {S.on('24.48s') ? rows.map((r, i) => cols.map((c, j) => {
          const diag = r === c;
          const fill = S.lin('28.48s', 8, i * 8 + j * 2);
          const spark = S.lin('35.52s', 6, (i + j) * 1);
          const cx = GX + j * CS + CS / 2, cy = GY + i * CS + CS / 2;
          return (
            <g key={r + c} opacity={S.lin('24.48s', 10)}>
              <rect x={GX + j * CS + 4} y={GY + i * CS + 4} width={CS - 8} height={CS - 8} rx={10} fill={diag ? 'none' : rgba(C.slate, 0.08)} stroke={diag ? rgba(C.line, 0.5) : C.line} strokeWidth={2} />
              {!diag && fill > 0 ? <path d={`M${cx - 26},${cy + 16} L${cx + 18},${cy - 20}`} stroke={colC[r]} strokeWidth={4} opacity={fill} /> : null}
              {!diag && fill > 0 ? <polygon points={`${cx + 26},${cy - 26} ${cx + 8},${cy - 22} ${cx + 22},${cy - 8}`} fill={colC[r]} opacity={fill} /> : null}
              {!diag && spark > 0 ? <g opacity={spark}>{[0, 45, 90, 135].map(a => <line key={a} x1={cx + 18 - 12 * Math.cos(a * Math.PI / 180)} y1={cy - 18 - 12 * Math.sin(a * Math.PI / 180)} x2={cx + 18 + 12 * Math.cos(a * Math.PI / 180)} y2={cy - 18 + 12 * Math.sin(a * Math.PI / 180)} stroke={C.red} strokeWidth={4} />)}</g> : null}
            </g>
          );
        })) : null}
      </Svg>
      <Lb at="24.48s" x={GX - 160} y={GY + 3 * CS + 16} s={24} c={C.dim} wt={600}>row: the partition that tries</Lb>
      <Lb at="35.52s" x={GX - 160} y={GY + 3 * CS + 60} s={30} c={C.red} wt={800}>faults, as it must</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S14-5: the job's steps as passes around a globe
const STEPS: [string, string][] = [['static checks', '4.08s'], ['builds', '5.04s'], ['tests', '5.76s'], ['Verus · Kani', '7.60s'], ['Creusot', '9.12s'], ['Analyzer', '12.00s'], ['QEMU', '12.80s']];
export const F55: React.FC = () => {
  const S = useS();
  const FX = 160, FY = 230, FW = 1600, FH = 400;
  const wx = (k: number) => 300 + k * 200;
  const TY = 210;
  const fxOn = S.on('3.52s') && !S.on('8.50s');
  const wrap = S.lin('3.52s', 10) * (1 - S.lin('8.10s', 12));
  const rot = (S.f - S.at('3.52s')) * 1.2;
  const strip = (globe: boolean) => (
    <div style={{position: 'absolute', inset: 0, borderRadius: globe ? 0 : 24, background: '#11161e', border: globe ? 'none' : `2px solid ${rgba(C.slate, 0.5)}`}}>
      <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={wx(0) - 40} y1={TY} x2={wx(6) + 40} y2={TY} stroke={rgba(C.lilac, 0.8)} strokeWidth={6} />
        {STEPS.map(([t, k], i) => {
          const lit = S.on(k);
          return (
            <g key={t}>
              <circle cx={wx(i)} cy={TY} r={18} fill={lit ? C.green : '#11161e'} stroke={lit ? C.green : C.slate} strokeWidth={4} />
              <text x={wx(i)} y={TY - 40} textAnchor="middle" fill={lit ? C.text : C.dim} fontFamily="Figtree, sans-serif" fontWeight={700} fontSize={26}>{t}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
  const cheap = S.ease('17.04s', 14);
  return (
    <>
      <H color={C.lilac} at="0.20s">The verification job</H>
      {fxOn ? (
        <Fx x={FX} y={FY} w={FW} h={FH} effects={[sphere({radius: Math.max(1, lerp(600, 190, S.ease('3.52s', 16))), rotationY: -40 + rot, rotationX: -12, position: [0.5, 0.5], shading: 0.35, render: 'both'})]}>
          {strip(true)}
        </Fx>
      ) : null}
      <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, opacity: (S.lin('0.24s', 12)) * (1 - wrap)}}>
        {strip(false)}
      </div>
      <Lb at="0.24s" x={FX + 30} y={FY + 24} s={28} c={C.lilac} mono out="3.52s">cargo xtask verify</Lb>
      <Lb at="2.16s" x={FX + 380} y={FY + 26} s={26} c={C.amber} out="3.52s">≈ 40 min</Lb>
      <Lb at="8.50s" x={FX + 30} y={FY + 24} s={28} c={C.lilac} mono>cargo xtask verify</Lb>
      <Lb at="8.50s" x={FX + 380} y={FY + 26} s={26} c={C.amber}>≈ 40 min</Lb>
      {/* the steps named while on the globe, listed beside it */}
      {STEPS.slice(0, 4).map(([t, k], i) => <Lb key={t} at={k} x={1300} y={300 + i * 46} s={28} c={C.green} out="8.50s">✓ {t}</Lb>)}
      <Illus x={FX + FW - 170} y={FY + FH + 10} at="3.52s" />
      {/* evidence cards */}
      {STEPS.map(([t], i) => (
        <In key={t} at="15.12s" d={i * 3} x={FX + wx(i) - 46} y={FY + TY + 34} w={92} h={56} from="down">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 8, background: rgba(C.lilac, 0.12), border: `2px solid ${C.lilac}`, position: 'relative'}}><div style={{position: 'absolute', left: 16, right: 16, top: 14, height: 4, borderRadius: 2, background: rgba(C.lilac, 0.6)}} /><div style={{position: 'absolute', left: 16, right: 30, top: 26, height: 4, borderRadius: 2, background: rgba(C.lilac, 0.6)}} /></div>
        </In>
      ))}
      <Lb at="15.12s" x={FX + 30} y={FY + TY + 110} s={26} c={C.lilac} wt={700}>one piece of evidence per step</Lb>
      <Svg>
        {cheap > 0 ? [0, 1, 2, 3].map(k => <circle key={k} cx={FX + 40 + k * 46} cy={FY + TY} r={12} fill={C.green} opacity={clamp01(cheap * 4 - k)} />) : null}
        {S.on('18.56s') ? (
          <g opacity={S.lin('18.56s', 10) * 0.5}>
            <line x1={FX + wx(0) - 40} y1={FY + TY + 150} x2={FX + wx(2)} y2={FY + TY + 150} stroke={C.slate} strokeWidth={6} strokeDasharray="14 10" />
            <rect x={FX + wx(2) + 10} y={FY + TY + 130} width={14} height={40} rx={3} fill={C.slate} />
          </g>
        ) : null}
      </Svg>
      <Lb at="17.04s" x={FX + 20} y={FY + FH + 6} s={26} c={C.green} wt={700}>cheap checks first</Lb>
      <Lb at="18.56s" x={FX + wx(2) + 40} y={FY + TY + 128} s={24} c={C.dim} wt={700}>a second run: held</Lb>
      <Lb at="22.16s" x={FX + 340} y={FY + FH + 6} s={26} c={C.text} wt={600}>one at a time: a shared working tree and proof session</Lb>
      {/* panic freedom */}
      <Lb at="25.44s" x={100} y={700} s={34} c={C.text} wt={800}>panic-free</Lb>
      {([['26.88s', 'no overflow'], ['27.92s', 'no out-of-bounds index'], ['30.00s', 'no failing unwrap'], ['31.52s', 'every loop terminates']] as [string, string][]).map(([k, t], i) => <Lb key={t} at={k} x={100} y={756 + i * 52} s={28} c={C.text} wt={600}>{t}</Lb>)}
      {([['34.64s', <><span style={{...txt(26, 700, C.green, true)}}>saturating_add</span></>], ['36.48s', <><span style={{...txt(26, 700, C.green, true)}}>invariant</span><span style={{...txt(26, 600, C.dim)}}> / </span><span style={{...txt(26, 700, C.green, true)}}>variant</span></>], ['38.32s', <><span style={{...txt(26, 700, C.green, true)}}>ensures</span><span style={{...txt(26, 600, C.dim)}}> on a lock closure</span></>], ['40.24s', <><span style={{...txt(26, 700, C.green, true)}}>rsk_target::ms</span><span style={{...txt(26, 600, C.dim)}}> with its contract</span></>]] as [string, React.ReactNode][]).map(([k, t], i) => (
        <In key={k} at={k} x={560} y={700 + i * 58} from="left"><div style={{display: 'inline-block', padding: '6px 16px', borderRadius: 12, border: `2px solid ${rgba(C.green, 0.6)}`, background: rgba(C.green, 0.08)}}>{t}</div></In>
      ))}
      {/* one proof member at a time */}
      <Lb at="46.40s" x={1250} y={680} s={24} c={C.lilac} mono>proofs/creusot/Cargo.toml</Lb>
      <Svg>
        {S.on('46.40s') ? [0, 1, 2].map(i => [0, 1].map(j => {
          const lit = i === 1 && j === 0 && S.on('47.76s');
          return <rect key={`${i}${j}`} x={1250 + i * 130} y={730 + j * 80} width={118} height={68} rx={10} fill={lit ? rgba(C.green, 0.4) : rgba(C.slate, 0.08)} stroke={lit ? C.green : C.slate} strokeWidth={3} opacity={S.lin('46.40s', 8, (i + j) * 2)} />;
        })) : null}
      </Svg>
      <Lb at="46.40s" x={1650} y={740} s={24} c={C.dim} wt={600}>partition ×</Lb>
      <Lb at="46.40s" x={1650} y={774} s={24} c={C.dim} wt={600}>configuration</Lb>
      <Cmd x={1180} y={910} t="cargo creusot -p <member> -- --offline" at="47.76s" s={24} />
    </>
  );
};
