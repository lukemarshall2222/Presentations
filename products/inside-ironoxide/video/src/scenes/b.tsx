import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, Ring, rgba, useS, Fill} from '../kit';
import {Tbl, Flow, Code, Bul, Gantt, Foot, Box, Chips, m} from '../lib';

// ================================================================ 4 Scheduling and response time
export const S0401: React.FC = () => (
  <Fill>
    <H sub="fixed-priority preemptive scheduling">The rule is one sentence</H>
    <Box at="rule" x={100} y={300} w={1720} c={C.blue} s={38}>At every instant, the processor runs the eligible Job with the <span style={{color: C.gold, fontWeight: 800}}>highest priority</span>.</Box>
    <Gantt at="rule" x={100} y={470} w={1640} t0={0} t1={12} lw={250} rowH={140} ticks={[0, 2, 4, 6, 8, 10, 12]}
      rows={[{t: 'high', sub: 'priority 7', c: C.gold}, {t: 'low', sub: 'priority 2', c: C.blue}]}
      bars={[{row: 1, a: 0, b: 4, at: 'rule', d: 10, dur: 30}, {row: 0, a: 4, b: 7, at: 'pre', d: 6, dur: 24}, {row: 1, a: 4, b: 7, at: 'pre', d: 6, ghost: true, t: 'suspended'}, {row: 1, a: 7, b: 10, at: 'res', dur: 24}]}
      marks={[{row: 1, t: 0, kind: 'rel', at: 'rule', d: 6}, {row: 0, t: 4, kind: 'rel', at: 'pre', label: 'released'}]} />
    <Foot at="res" d={20} c={C.gold}>That is preemption.</Foot>
  </Fill>
);

export const S0402: React.FC = () => (
  <Fill>
    <H sub="you assign them">Choosing priorities</H>
    <Box at="rm" x={100} y={300} w={840} h={380} c={C.blue} k="Rate-monotonic assignment" s={30}>
      shorter period ⇒ higher priority
      <div style={{display: 'flex', gap: 12, margin: '16px 0'}}>{[['10 ms', 7], ['20 ms', 5], ['40 ms', 2]].map(([p, q]) => <div key={p} style={{flex: 1, textAlign: 'center', borderRadius: 12, background: rgba(C.blue, 0.15), padding: '8px 0', fontFamily: MONO, fontSize: 27}}>{p}<div style={{color: C.gold, fontWeight: 700}}>P{q}</div></div>)}</div>
      <T s={25} c={C.dim}>provably optimal when deadlines equal periods and nothing is shared; a good default otherwise</T>
    </Box>
    <Box at="adj" x={980} y={300} w={840} h={380} c={C.amber} k="When to adjust" s={30} from="right">
      a deadline shorter than the period argues for a <b>higher</b> priority
      <T s={30} w={600} style={{marginTop: 22}}>a Task that holds a shared Resource for a long time argues for <b>care</b></T>
    </Box>
    <Box at="eq" x={100} y={720} w={1720} c={C.teal} k="Equal priority" s={30}>
      Two Jobs of equal priority never preempt each other. The one declared first runs first.
      <T s={25} c={C.dim} style={{marginTop: 6}}>a small, recorded deviation from Ada's first-in, first-out rule</T>
    </Box>
  </Fill>
);

export const S0403: React.FC = () => {
  const S = useS();
  const rows: [string, string, string, string][] = [['kernel level', 'locks · timers · fault handling', C.amber, 'klevel'], ['vector · P7', 'Task “control”', C.blue, 'vec'], ['vector · P5', 'Task “sensor”', C.blue, 'vec'], ['vector · P2', 'Task “log”', C.blue, 'vec']];
  const blink = S.on('pend') ? 0.55 + 0.45 * Math.sin((S.f - S.at('pend')) / 4) : 0;
  return (
    <Fill>
      <H sub="on a Cortex-M4, the scheduler is not a loop in software">The interrupt controller is the scheduler</H>
      <Box at="nvic" x={100} y={300} w={700} c={C.slate} k="The NVIC already does this" s={32}>runs the highest-priority pending interrupt, and preempts lower ones</Box>
      <Box at="vec" x={100} y={520} w={700} c={C.blue} k="So" s={32}>each Task gets its own interrupt vector, at the Task's priority</Box>
      <Box at="pend" x={100} y={740} w={700} c={C.gold} k="Release" s={32}>set that vector's pending bit; the hardware arbitrates</Box>
      <Svg><Arrow x1={880} y1={880} x2={880} y2={330} at="nvic" color={C.dim} w={5} /></Svg>
      <In at="nvic" x={822} y={900} w={120}><T s={22} w={700} c={C.dim} center>urgency</T></In>
      {rows.map(([a, b, c, cue], i) => (
        <In key={i} at={cue} d={cue === 'vec' ? i * 4 : 0} x={940} y={320 + i * 142} w={880} h={118} from="right">
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', padding: '0 28px', gap: 24}}>
            <T s={32} w={800} c={c} mono style={{width: 280}}>{a}</T><T s={30} w={600} style={{flex: 1}}>{b}</T>
            {i === 2 && S.on('pend') ? <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 999, padding: '4px 14px', opacity: blink}}>pending</div> : null}
          </div>
        </In>
      ))}
      <In at="klevel" d={10} x={940} y={890} w={880}><T s={27} w={700} c={C.amber}>one reserved level above every Task: no Task configuration can mask the kernel</T></In>
    </Fill>
  );
};

const Eq: React.FC<{y: number; lit?: string[]}> = ({y}) => {
  const S = useS();
  const part = (cue: string, c: string, ch: React.ReactNode) => {
    const p = S.on(cue) ? S.sp(cue) : 0;
    return <span style={{color: p > 0 ? c : C.text, background: rgba(c, 0.16 * p), borderRadius: 12, padding: '2px 10px', transition: 'none'}}>{ch}</span>;
  };
  return (
    <In at="eq" x={100} y={y} w={1720} from="pop">
      <div style={{fontFamily: MONO, fontSize: 76, fontWeight: 700, textAlign: 'center', color: C.text}}>
        R = {part('c', C.blue, 'C')} + {part('sum', C.teal, <>Σ ⌈R / T<sub style={{fontSize: 40}}>j</sub>⌉</>)} · {part('times', C.gold, <>C<sub style={{fontSize: 40}}>j</sub></>)}
      </div>
    </In>
  );
};

export const S0404: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="will every deadline be met?">Response-time analysis</H>
    <In at="worst" x={100} y={290} w={1720}><T s={30} w={600} c={C.dim} center>worst case: released at the same instant as every higher-priority Task</T></In>
    <Eq y={360} />
    <In at="c" x={390} y={480} w={300}><T s={26} w={700} c={C.blue} center>its own execution time</T></In>
    <In at="sum" x={720} y={480} w={500}><T s={26} w={700} c={C.teal} center>releases of each higher Task j during R</T></In>
    <In at="times" x={1240} y={480} w={360}><T s={26} w={700} c={C.gold} center>that Task's execution time</T></In>
    <Box at="both" x={100} y={590} w={1060} h={300} c={C.blue} k="R is on both sides: iterate" s={30}>
      <div style={{fontFamily: MONO, fontSize: 34, marginTop: 6}}>R₀ = C</div>
      <div style={{fontFamily: MONO, fontSize: 34, marginTop: 6}}>R₁ = right-hand side at R₀</div>
      <div style={{fontFamily: MONO, fontSize: 34, marginTop: 6}}>… repeat until R stops changing</div>
    </Box>
    <In at="ok" x={1200} y={590} w={620} h={140} from="right"><Card color={C.green} soft pad="18px 24px"><T s={32} w={800} c={C.green}>settles ≤ deadline</T><T s={28}>schedulable</T></Card></In>
    <In at="ok" d={12} x={1200} y={750} w={620} h={140} from="right"><Card color={C.red} soft pad="18px 24px"><T s={32} w={800} c={C.red}>grows past the deadline</T><T s={28}>not schedulable</T></Card></In>
  </Fill>
);

const TaskTbl: React.FC<{rows: (string | number)[][]; y?: number; hl?: [number, number]}> = ({rows, y = 300, hl}) => (
  <In x={100} y={y} w={760}>
    <div style={{display: 'grid', gridTemplateColumns: '1.1fr 1fr 1fr 1fr 1fr', rowGap: 8, fontFamily: MONO, fontSize: 30}}>
      {['Task', 'Prio', 'T', 'C', 'D'].map(h => <div key={h} style={{fontFamily: FONT, fontSize: 23, fontWeight: 800, color: C.dim, letterSpacing: 2}}>{h.toUpperCase()}</div>)}
      {rows.map((r, i) => r.map((v, k) => <div key={i + '_' + k} style={{padding: '10px 0 10px 14px', background: rgba(C.panel2, 0.9), borderLeft: k === 0 ? `8px solid ${[C.gold, C.teal, C.blue][i]}` : undefined, color: hl && hl[0] === i && hl[1] === k ? C.amber : k === 0 ? [C.gold, C.teal, C.blue][i] : C.text, fontWeight: k === 0 || (hl && hl[0] === i && hl[1] === k) ? 700 : 500}}>{v}</div>))}
    </div>
  </In>
);
const Iter: React.FC<{at: string; y: number; c: string; name: string; steps: string[]; res: string; x?: number; w?: number}> = ({at, y, c, name, steps, res, x = 920, w = 900}) => (
  <In at={at} x={x} y={y} w={w} from="right">
    <div style={{borderRadius: 16, border: `2px solid ${rgba(c, 0.7)}`, borderLeft: `8px solid ${c}`, background: rgba(c, 0.1), padding: '12px 22px', fontFamily: MONO, fontSize: 27, color: C.text}}>
      <span style={{color: c, fontWeight: 700}}>{name}</span>
      {steps.map((s, i) => <div key={i} style={{marginTop: 4}}>{s}</div>)}
      <div style={{marginTop: 6, color: C.green, fontWeight: 700}}>{res}</div>
    </div>
  </In>
);

export const S0405: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="three Tasks, times in milliseconds">A worked example</H>
    <TaskTbl rows={[['A', 7, 10, 1, 10], ['B', 5, 20, 3, 20], ['C', 2, 40, 5, 40]]} />
    <Iter at="a" y={290} c={C.gold} name="A" steps={['nothing above it']} res="R = 1" />
    <Iter at="b" y={444} c={C.teal} name="B" steps={['3', '3 + ⌈3/10⌉·1 = 4', '3 + ⌈4/10⌉·1 = 4']} res="R = 4" />
    <Iter at="c" y={690} c={C.blue} name="C" steps={['5', '5 + ⌈5/10⌉·1 + ⌈5/20⌉·3 = 9', '5 + ⌈9/10⌉·1 + ⌈9/20⌉·3 = 9']} res="R = 9" />
    <Box at="slack" x={100} y={600} w={760} c={C.green} k="All deadlines met · slack" s={34}>
      <span style={{fontFamily: MONO}}>A 9 ms · B 16 ms · C 31 ms</span>
    </Box>
  </Fill>
);

export const S0406: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="pause and try">Your turn</H>
    <TaskTbl rows={[['A', 7, 10, 1, 10], ['B', 5, 20, 3, 20], ['C', 2, 40, 12, 40]]} hl={[2, 3]} />
    <Box at="q" x={100} y={600} w={760} c={C.amber} s={34}>C now runs for <b style={{color: C.amber}}>12 ms</b>.<br />Where does its response time settle?</Box>
    <Ring x={1370} y={420} r={90} />
    <Iter at="ans" y={290} c={C.blue} name="C, with C = 12" steps={['12', '12 + ⌈12/10⌉·1 + ⌈12/20⌉·3 = 17', '12 + ⌈17/10⌉·1 + ⌈17/20⌉·3 = 17']} res="R = 17 ≤ 40: fine" />
    <Iter at="v2" y={560} c={C.teal} name="Instead: B runs for 9" steps={['B: 9 → 9 + 1 = 10 → 10', 'C: 5 → 15 → 16 → 16']} res="still fine" />
    <Foot at="same" y={850} s={32}>Conservative, quick, and the same calculation for three Tasks or thirty.</Foot>
  </Fill>
);

export const S0407: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="the same equation, with four additions">What the Analyzer computes</H>
    <In x={100} y={310} w={1720} from="pop"><div style={{fontFamily: MONO, fontSize: 60, fontWeight: 700, textAlign: 'center', color: C.dim}}>R = C + Σ ⌈R / T<sub style={{fontSize: 32}}>j</sub>⌉ · C<sub style={{fontSize: 32}}>j</sub> <span style={{color: C.gold}}>+ …</span></div></In>
    {[
      ['b', C.red, 'B', 'Blocking', 'from shared Resources'],
      ['j', C.teal, 'J', 'Release jitter', 'measured: a Job does not start at the very instant of its Release'],
      ['o', C.amber, 'O', 'Kernel overheads', 'per Job and per interrupt'],
      ['ov', C.violet, 'Δ', 'Overrun allowance', 'a lower-criticality Task may overrun before the kernel stops it'],
    ].map(([cue, c, sym, k, sub], i) => (
      <In key={cue} at={cue} x={100 + i * 436} y={450} w={412} h={300} from="up">
        <Card color={c} pad="18px 22px"><T s={64} w={700} mono c={c}>{sym}</T><T s={32} w={800} style={{marginTop: 4}}>{k}</T><T s={24} c={C.dim} style={{marginTop: 8}}>{sub}</T></Card>
      </In>
    ))}
    <Foot at="lfp" y={810} s={34}>Proven to return the least fixed point of the full equation.<br /><span style={{color: C.dim, fontWeight: 600, fontSize: 28}}>Its verdict is recorded as evidence.</span></Foot>
  </Fill>
);

// ================================================================ 5 Sharing without waiting
export const S0501: React.FC = () => (
  <Fill>
    <H sub="shared data inside one Partition">Resources and Critical Sections</H>
    <Flow s={34} nodes={[
      {id: 'a', x: 100, y: 330, w: 340, h: 120, t: 'Task', sub: 'priority 7', c: C.gold},
      {id: 'b', x: 100, y: 520, w: 340, h: 120, t: 'Task', sub: 'priority 5', c: C.blue},
      {id: 'r', x: 660, y: 400, w: 420, h: 170, t: 'Resource', sub: 'declared data, declared accessors', c: C.teal, at: 'res'},
    ]} edges={[{a: 'a', b: 'r', at: 'res', as: 'r', bs: 'l'}, {a: 'b', b: 'r', at: 'res', d: 4, as: 'r', bs: 'l'}]} />
    <Code at="cs" x={1160} y={350} w={660} s={30} title="a Critical Section" code={`cx.state.lock(|s| {\n    *s += 1;\n});`} hl={[{at: 'cs', a: 1, b: 3}]} />
    <In at="cs" d={10} x={1160} y={590} w={660}><T s={28} w={600}>a closure with <span style={{color: C.gold, fontWeight: 800}}>exclusive access</span><br />that must finish <span style={{color: C.gold, fontWeight: 800}}>without waiting</span></T></In>
    <Foot at="how" y={790} c={C.amber} s={44}>How is exclusivity enforced?</Foot>
  </Fill>
);

const HML = [{t: 'H', sub: 'priority 7', c: C.gold}, {t: 'M', sub: 'priority 5', c: C.violet}, {t: 'L', sub: 'priority 2', c: C.blue}];
export const S0502: React.FC = () => (
  <Fill>
    <H color={C.red} sub="give the Resource a mutex">The naive way</H>
    <Gantt x={100} y={320} w={1640} t0={0} t1={14} lw={230} rowH={130} ticks={[0, 2, 4, 6, 8, 10, 12, 14]} rows={HML}
      bars={[
        {row: 2, a: 0, b: 2, at: 'l', lock: true, t: 'holds lock', dur: 24},
        {row: 0, a: 2, b: 2.6, at: 'h', d: 4}, {row: 0, a: 2.6, b: 12, at: 'h', d: 14, ghost: true, c: C.red, t: 'blocked on the lock', dur: 50},
        {row: 2, a: 2.6, b: 4, at: 'h', d: 16, lock: true},
        {row: 1, a: 4, b: 11, at: 'm', d: 6, t: 'runs as long as it likes', dur: 60},
        {row: 2, a: 11, b: 12, at: 'wait', d: 30, lock: true}, {row: 0, a: 12, b: 13, at: 'wait', d: 44},
      ]}
      marks={[{row: 2, t: 0, kind: 'rel', at: 'l'}, {row: 0, t: 2, kind: 'rel', at: 'h', label: 'H released'}, {row: 1, t: 4, kind: 'rel', at: 'm', label: 'M released'}]} />
    <In at="wait" x={100} y={790} w={1720}><T s={32} w={600} center>H, the most urgent work, waits for <span style={{color: C.violet, fontWeight: 800}}>M</span>, which has nothing to do with it.</T></In>
    <Foot at="inv" y={866} c={C.red} s={38}>Unbounded priority inversion: the formula has no term for it.</Foot>
  </Fill>
);

export const S0503: React.FC = () => {
  const S = useS();
  const lvl = 7 * S.ease('sys', 24);
  const gy = (p: number) => 880 - p * 74;
  return (
    <Fill>
      <H color={C.green} sub="what IronOxide uses instead">The Stack Resource Policy</H>
      <Bul x={100} y={300} w={1060} s={34} gap={20} h={132} items={[
        {at: 'ceil', c: C.gold, t: 'Ceiling of a Resource', sub: 'fixed at build time: the highest priority of any Task that accesses it'},
        {at: 'sys', c: C.amber, t: 'System Ceiling', sub: 'the highest Ceiling of any Resource currently held'},
        {at: 'rule', c: C.green, t: 'The one rule', sub: 'a Job may start only if its priority is strictly above the System Ceiling'},
        {at: 'free', c: C.blue, t: 'So a running Job never finds a Resource held', sub: 'any Job that could hold one would have raised the ceiling and kept it from starting'},
      ]} />
      <Svg>
        {[1, 2, 3, 4, 5, 6, 7].map(p => (
          <g key={p}><line x1={1290} y1={gy(p)} x2={1780} y2={gy(p)} stroke={rgba(C.line, 0.9)} strokeWidth={2} /><text x={1270} y={gy(p) + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={26}>{p}</text></g>
        ))}
        {S.on('sys') ? <g><rect x={1290} y={gy(lvl)} width={490} height={880 - gy(lvl)} fill={rgba(C.amber, 0.16)} /><line x1={1290} y1={gy(lvl)} x2={1780} y2={gy(lvl)} stroke={C.amber} strokeWidth={6} /><text x={1780} y={gy(lvl) - 14} textAnchor="end" fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={28}>System Ceiling</text></g> : null}
      </Svg>
      <In x={1210} y={300} w={600}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>priority</T></In>
      <In at="rule" x={1330} y={gy(7) - 6} from="pop"><Chip color={C.red} size={24}>P7: not above 7 ✗</Chip></In>
      <In at="rule" d={8} x={1330} y={gy(5) - 22} from="pop"><Chip color={C.red} size={24}>P5: not above 7 ✗</Chip></In>
    </Fill>
  );
};

export const S0504: React.FC = () => (
  <Fill>
    <H color={C.green} sub="the same three Jobs, under the Stack Resource Policy">Replay the scenario</H>
    <Gantt x={100} y={310} w={1640} t0={0} t1={14} lw={230} rowH={118} ticks={[0, 2, 4, 6, 8, 10, 12, 14]} rows={[{t: 'ceiling', sub: 'System Ceiling', c: C.amber}, ...HML]}
      bars={[
        {row: 3, a: 0, b: 1, at: 0, d: 6}, {row: 3, a: 1, b: 3, at: 'l', lock: true, t: 'section', dur: 30}, {row: 0, a: 1, b: 3, at: 'l', d: 8, c: C.amber, t: '7', dur: 30},
        {row: 1, a: 2, b: 3, at: 'h', d: 6, ghost: true, c: C.gold, t: '7 ≯ 7'}, {row: 2, a: 2.4, b: 3, at: 'm', d: 6, ghost: true, c: C.violet},
        {row: 1, a: 3, b: 4, at: 'hrun'}, {row: 2, a: 4, b: 11, at: 'hrun', d: 14, dur: 40}, {row: 3, a: 11, b: 12, at: 'hrun', d: 50},
      ]}
      marks={[{row: 1, t: 2, kind: 'rel', at: 'h', label: 'H released'}, {row: 2, t: 2.4, kind: 'rel', at: 'm', label: 'M released: 5 ≯ 7'}, {t: 3, kind: 'line', at: 'done', label: 'unlock: ceiling drops', c: C.green}]} />
    <Foot at="one" y={880} s={36}>H was delayed by exactly one Critical Section of one lower Task.</Foot>
  </Fill>
);

export const S0505: React.FC = () => (
  <Fill>
    <H color={C.green} sub="proven for the kernel, not assumed">What the policy guarantees</H>
    <Bul y={300} s={36} gap={20} h={138} color={C.green} items={[
      {at: 'bb', t: 'Bounded blocking', sub: 'delayed at most once, by at most the longest Critical Section of a lower Task on a Resource whose Ceiling is at or above its priority: the B of the equation'},
      {at: 'nd', t: 'No deadlock', sub: 'a Job never waits for a lock, so there is no cycle of waiters'},
      {at: 'nq', t: 'No lock queues', sub: 'lock never blocks: the kernel raises the ceiling and runs the closure'},
      {at: 'stack', t: 'Jobs nest like a stack', sub: 'running Jobs, in order of start, have strictly increasing priority: their saved registers fit on one stack'},
    ]} />
    <Svg>{[0, 1, 2].map(i => <rect key={i} x={1560} y={0} width={0} height={0} />)}</Svg>
  </Fill>
);

export const S0506: React.FC = () => (
  <Fill>
    <H sub="the System Ceiling in hardware">One register</H>
    <Flow s={30} nodes={[
      {id: 't', x: 100, y: 330, w: 380, h: 130, t: 'Task body', sub: 'unprivileged', c: C.blue, at: 'lock'},
      {id: 'k', x: 640, y: 330, w: 380, h: 130, t: 'Kernel', sub: 'privileged', c: C.amber, at: 'lock'},
      {id: 'b', x: 1180, y: 310, w: 640, h: 170, t: 'BASEPRI', sub: 'masks every interrupt at or below a level', c: C.gold, at: 'bp', s: 44, subS: 25},
    ]} edges={[{a: 't', b: 'k', at: 'lock', label: 'supervisor call: lock'}, {a: 'k', b: 'b', at: 'lock', d: 8, label: 'raise to the Ceiling'}]} />
    <In at="lock" d={20} x={640} y={490} w={1180}><T s={26} w={600} c={C.dim}>unlock restores the previous level</T></In>
    <In at="unpriv" x={100} y={490} w={520}><T s={26} w={700} c={C.red}>cannot touch BASEPRI: cannot subvert the policy</T></In>
    <Box at="cost" x={100} y={610} w={840} h={300} c={C.amber} k="The cost" s={32}>A long Critical Section in a low-priority Task delays every higher Task that shares the Resource.</Box>
    <Box at="tune" x={980} y={610} w={840} h={300} c={C.green} k="Visible, not a surprise" s={28} from="right">In the demonstration, a section in a priority-5 Task put the priority-7 Task right at its 10 ms deadline; the section was shortened.<T s={25} c={C.dim} style={{marginTop: 8}}>The Analyzer names the Critical Section behind each Task's blocking term.</T></Box>
  </Fill>
);
