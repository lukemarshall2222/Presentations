import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill} from '../kit';
import {Tbl, Flow, Code, Bul, Gantt, Foot, Box, Chips, Seq, m} from '../lib';

const Kind: React.FC<{n: string; t: string; c: string}> = ({n, t, c}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '8px 18px', borderRadius: 14, border: `2px solid ${c}`, background: rgba(c, 0.14), marginRight: 12, marginTop: 10}}>
    <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c}}>{n}</span><span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.text}}>{t}</span>
  </div>
);

// ================================================================ 18 Timing in practice
export const S1801: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="the contract between the Application and the analysis">The timing attributes</H>
    <Tbl y={290} cols={[6, 20]} s={25} l={2} gap={7} color={C.gold} rows={[
      {at: 'p', color: C.blue, c: ['Period, or minimum inter-arrival time', "a release inside the minimum is deferred; more deferrals than the Partition's threshold is a fault of the Partition"]},
      {at: 'o', color: C.slate, c: ['Offset', 'the delay of the first release after boot, for periodic Tasks only; never broken, it only spreads releases']},
      {at: 'd', color: C.red, l: 1, c: ['Deadline', "breaking it triggers the Partition's deadline-miss response"]},
      {at: 'b', color: C.amber, l: 1, c: ['Budget', 'breaking it triggers the overrun response']},
      {at: 'pr', color: C.violet, c: ['Priority, 1 to 7', 'two Tasks of one Partition may share one; the kernel still dispatches the earlier release first']},
    ]} />
    <Box at="hw" x={100} y={740} w={1720} h={190} c={C.amber} k="On the real chip" s={27}>the kernel charges every segment of a Job to its Budget, including the supervisor calls it makes. That is why the demonstration's Budgets were raised after the first hardware measurements.</Box>
  </Fill>
);

const tickBars = (at: string, row = 0) => Array.from({length: 10}, (_, i) => ({row, a: i * 10, b: i * 10 + 1, at, d: i * 2, c: C.gold}));
const TK = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
export const S1802: React.FC = () => (
  <Fill>
    <H color={C.blue} sub="two periodic Tasks">Tasks that collide</H>
    <In at="slow" x={900} y={150} w={920}><T s={23} w={600} c={C.dim} style={{textAlign: 'right'}}>slow prints {m('s', C.teal)} when it starts, {m('S', C.teal)} when it ends</T></In>
    <In at="o5" x={100} y={286} w={600}><T s={24} w={800} c={C.teal}>OFFSET 5 ms</T></In>
    <Gantt x={100} y={322} w={1720} t0={0} t1={100} rowH={62} s={24} ticks={TK} rows={[{t: 'tick', sub: '10 ms · prio 2', c: C.gold}, {t: 'slow', sub: '25 ms · prio 1', c: C.teal}]}
      bars={[...tickBars('tick'), ...[5, 30, 55, 80].map((a, i) => ({row: 1, a, b: a + 3, at: 'o5', d: i * 6, c: C.teal}))]} />
    <In at="o8" x={100} y={546} w={600}><T s={24} w={800} c={C.amber}>OFFSET 8 ms</T></In>
    <Gantt at="o8" x={100} y={582} w={1720} t0={0} t1={100} rowH={62} s={24} ticks={TK} rows={[{t: 'tick', c: C.gold}, {t: 'slow', c: C.teal}]}
      bars={[...tickBars('o8'), {row: 1, a: 8, b: 10, at: 'o8', d: 8, c: C.teal}, {row: 1, a: 11, b: 12, at: 'o8', d: 14, c: C.teal}, {row: 1, a: 33, b: 36, at: 'o8', d: 20, c: C.teal}, {row: 1, a: 58, b: 60, at: 'o8', d: 26, c: C.teal}, {row: 1, a: 61, b: 62, at: 'o8', d: 30, c: C.teal}, {row: 1, a: 83, b: 86, at: 'o8', d: 36, c: C.teal}]}
      marks={[{t: 10, kind: 'line', at: 'o8', d: 40, c: C.red}]} />
    <Box at="pre" x={100} y={810} w={840} h={140} c={C.amber} s={26} pad="14px 22px"><span style={{fontFamily: MONO, fontSize: 34, color: C.amber, marginRight: 18}}>s T S</span>a T between the two S's: preemption, by priority</Box>
    <Box at="swap" x={980} y={810} w={840} h={140} c={C.violet} s={24} pad="14px 22px" from="right"><span style={{fontFamily: MONO, fontSize: 34, color: C.violet, marginRight: 18}}>s S T</span>priorities swapped: tick is late by up to 3 ms, still well inside its deadline</Box>
  </Fill>
);

export const S1803: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="by hand, with 3 ms of work">The arithmetic</H>
    <In at="t" x={100} y={300} w={840} h={210}><Card color={C.gold} pad="18px 26px"><T s={26} w={800} c={C.gold}>tick · nothing above it</T><T s={54} w={700} mono>R = 1 ms</T><T s={24} c={C.dim}>deadline 10 ms</T></Card></In>
    <In at="s" x={980} y={300} w={840} h={210} from="right"><Card color={C.teal} pad="18px 26px"><T s={26} w={800} c={C.teal}>slow · tick above it</T><T s={54} w={700} mono>3 → 3 + 1 = 4 → 4</T><T s={24} c={C.dim}>R = 4 ms · deadline 25 ms</T></Card></In>
    <Box at="an" x={100} y={560} w={840} h={370} c={C.blue} k="The Analyzer itself is stricter" s={28}>
      <div style={{marginTop: 6, lineHeight: 1.6}}>· each Task's <b style={{color: C.blue}}>Budget</b> as its execution time<br />· every offset treated as zero<br />· the kernel's overheads added</div>
    </Box>
    <Box at="bud" x={980} y={560} w={840} h={370} c={C.red} k="Cut slow's Budget to 2 ms, leave its loop at 3" s={27} from="right">Under emulation: the run is still clean.<br /><br />On hardware: the kernel would log an overrun and end the Job after 2 ms, so the capital {m('S', C.red)} would never print.</Box>
  </Fill>
);

export const S1804: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="each event has a kind, a Task and a Partition">Reading the event log in the safe state</H>
    <Code x={100} y={286} w={1140} s={19.5} code={`
use rsk_kernel::arch::{KernelOps, System};
use rsk_kernel::logic::log::{EV_DEADLINE_MISS, EV_OPERATING_END,
                             EV_OVERRUN, EV_SAFE_STATE};

#[allow(unused_labels)]
pub fn halt() -> ! {
    let k = Sys::kernel().get();
    let len = k.log_len();
    let mut late = 0u32;
    let mut unexpected = 0u32;
    let mut i = 0;
    'events: while i < len {
        // \`k.log_task(i)\` and \`k.log_partition(i)\` say whose event it is.
        let kind = k.log_kind(i);
        if kind == EV_DEADLINE_MISS || kind == EV_OVERRUN {
            late += 1;
        } else if kind != EV_OPERATING_END && kind != EV_SAFE_STATE {
            unexpected += 1;
        }
        i += 1;
    }
    hw::semihosting_exit(if late == 0 && unexpected == 0 { 0 } else { 1 });
}`} hl={[{at: 'loop', a: 7, b: 14, c: C.blue}, {at: 'late', a: 15, b: 16, c: C.red}, {at: 'unexp', a: 17, b: 18, c: C.amber}, {at: 'exit', a: 22, b: 22, c: C.green}, {at: 'bound', a: 12, b: 12, c: C.gold}, {at: 'clean', a: 0, b: 0}]} />
    <Bul x={1280} y={286} w={540} s={24} gap={8} h={92} items={[
      {at: 'loop', c: C.blue, t: 'Walk the log', sub: 'through the kernel handle'},
      {at: 'late', c: C.red, t: 'late', sub: 'overruns and deadline misses'},
      {at: 'unexp', c: C.amber, t: 'unexpected', sub: 'anything but the two closing events'},
      {at: 'exit', c: C.green, t: 'Exit 0', sub: 'only if both counts are zero'},
      {at: 'bound', c: C.gold, t: "The loop's bound", sub: 'is the log capacity'},
    ]} />
    <In at="clean" x={1280} y={790} w={540} h={170} from="right">
      <Card color={C.green} soft pad="12px 18px"><T s={21} w={800} c={C.green} style={{letterSpacing: 2}}>A CLEAN RUN: EXACTLY TWO EVENTS</T>
        <T s={23} w={600} lh={1.4}>{m('10', C.green)} the operating duration ended<br />{m('18', C.green)} the safe state was entered</T></Card>
    </In>
  </Fill>
);

export const S1805: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="two experiments with the deadline-miss response">Try it</H>
    <Box at="d2" x={100} y={300} w={1720} h={290} c={C.amber} k="Give slow a deadline of 2 ms, with its 3 ms loop" s={28}>
      <div>{[0, 1, 2, 3].map(i => <Kind key={i} n="7" t="deadline miss" c={C.red} />)}</div>
      <T s={26} c={C.dim} style={{marginTop: 16}}>one for each of slow's Jobs: the safe state can count them against the four Releases</T>
    </Box>
    <Box at="stop" x={100} y={630} w={1720} h={300} c={C.red} k="Then change the deadline-miss response to stopping the Partition" s={28} from="up">
      <div><Kind n="7" t="deadline miss" c={C.red} /><Kind n="17" t="Partition stopped" c={C.violet} /></div>
      <T s={26} c={C.dim} style={{marginTop: 16}}>tick's count stops as well, because the whole Partition stopped</T>
    </Box>
  </Fill>
);

export const S1806: React.FC = () => {
  const S = useS();
  const steps = [8, 6, 5];
  return (
    <Fill>
      <H color={C.gold} sub="arithmetic decides every deadline">Where the Analyzer fits</H>
      <Bul x={100} y={296} w={1720} s={29} gap={10} h={104} items={[
        {at: 'run', c: C.blue, t: 'The verification job runs it on the generated Task Model', sub: "with the rig's measured records, or with placeholders when none exist"},
        {at: 'fail', c: C.red, t: 'It fails the job', sub: "if any Task's worst-case response time exceeds its deadline"},
        {at: 'block', c: C.amber, t: 'Its blocking term comes from Critical_Sections', sub: 'a Resource held too long by a low-priority Task is reported as a deadline problem of the high-priority one'},
      ]} />
      <In at="case" x={100} y={660} w={1720} h={280}>
        <Card color={C.gold} pad="16px 26px"><T s={22} w={800} c={C.gold} style={{letterSpacing: 2}}>ONE SUCH CASE, RECORDED IN THE DEMONSTRATION</T>
          <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 14}}>
            <T s={27} w={600} style={{width: 560}}>the sensor Task's section put the control Task exactly at its 10 ms deadline</T>
            {steps.map((v, i) => {
              const on = S.on('case', 60 + i * 110);
              return <React.Fragment key={v}>{i ? <span style={{fontFamily: FONT, fontSize: 40, color: C.dim, opacity: on ? 1 : 0.15}}>→</span> : null}
                <div style={{opacity: on ? 1 : 0.15, textAlign: 'center'}}>
                  <div style={{height: 46, width: v * 34, borderRadius: 10, background: rgba(i === 0 ? C.red : i === 1 ? C.amber : C.green, 0.8)}} />
                  <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, marginTop: 8}}>{v} ms</div>
                </div></React.Fragment>;
            })}
          </div>
        </Card>
      </In>
    </Fill>
  );
};

// ================================================================ 19 Resources and Signals
export const S1901: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="Tasks of one Partition share state only through a declared Resource">Sharing a Resource</H>
    <Flow s={27} ls={21} nodes={[
      {id: 'a', x: 100, y: 320, w: 330, h: 110, t: 'Task, Priority 7', sub: 'lists the Resource', c: C.gold},
      {id: 'b', x: 100, y: 470, w: 330, h: 110, t: 'Task, Priority 5', sub: 'lists the Resource', c: C.blue},
      {id: 'c', x: 100, y: 620, w: 330, h: 110, t: 'Task, Priority 3', sub: 'no handle for it', c: C.slate, soft: true},
      {id: 'r', x: 620, y: 380, w: 360, h: 150, t: 'Resource', sub: 'Ceiling = 7', c: C.teal, at: 'ceil', s: 34, subS: 26},
    ]} edges={[{a: 'a', b: 'r', at: 'ceil', label: 'handle', ly: -36}, {a: 'b', b: 'r', at: 'ceil', d: 6}]} />
    <In at="ceil" d={20} x={560} y={560} w={480}><T s={24} w={600} c={C.dim} center>the generator computes the Ceiling:<br />the highest Priority among its accessors</T></In>
    <Box at="lock" x={1100} y={300} w={720} h={330} c={C.gold} k="Every lock runs under the Stack Resource Policy" s={26} pad="16px 22px" from="right">A Job that holds a Resource cannot be preempted by a Job at or below the Ceiling, so a higher-priority release lands after the unlock.</Box>
    <In at="nev" x={100} y={780} w={1720} h={150}>
      <Card color={C.green} soft pad="16px 26px"><div style={{display: 'flex', gap: 16, alignItems: 'center', height: '100%'}}>
        <T s={27} w={700} c={C.green}>Ruled out by construction:</T>{['deadlock', 'priority inversion', 'a Job blocking on a lock'].map(t => <Chip key={t} color={C.green} size={29}>{t}</Chip>)}</div></Card>
    </In>
  </Fill>
);

export const S1902: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="two Resources, a Signal, three Tasks">A small declaration with all three constructs</H>
    <Code x={100} y={290} w={1060} s={21.5} code={`
partition part0 (level = A, crate = api_ok,
        code = 32.KiB(), ram = 32.KiB(), stack = 4.KiB(),
        fault = RESTART_PARTITION, overrun = RECORD_AND_CONTINUE,
        deadline_miss = RECORD_ONLY, mit_threshold = 10) {
    peripherals = [];
    resource state: u32 = 0;
    resource other: u32 = 0;
    signal tick;
    task alpha (periodic, period = 10.ms(), deadline = 10.ms(),
                budget = 1.ms(), priority = 7,
                resources = [state, other], raises = [tick]);
    task beta (periodic, period = 20.ms(), deadline = 20.ms(),
               budget = 1.ms(), priority = 5, resources = [state]);
    task gamma (sporadic, signal = tick, mit = 5.ms(),
                mit_policy = defer, deadline = 5.ms(),
                budget = 1.ms(), priority = 3);
}`} hl={[{at: 'res', a: 6, b: 7, c: C.teal}, {at: 'sig', a: 8, b: 8, c: C.violet}, {at: 'alpha', a: 9, b: 11, c: C.gold}, {at: 'beta', a: 12, b: 13, c: C.blue}, {at: 'gamma', a: 14, b: 16, c: C.violet}, {at: 'c', a: 6, b: 7, c: C.teal}]} />
    <Bul x={1200} y={290} w={620} s={24} gap={8} h={88} items={[
      {at: 'res', c: C.teal, t: 'Resources: state, other'},
      {at: 'sig', c: C.violet, t: 'Signal: tick'},
      {at: 'alpha', c: C.gold, t: 'alpha: 10 ms, Priority 7', sub: 'both Resources; may raise the Signal'},
      {at: 'beta', c: C.blue, t: 'beta: 20 ms, Priority 5', sub: 'uses state'},
      {at: 'gamma', c: C.violet, t: 'gamma: sporadic, Priority 3', sub: 'released by the Signal; minimum 5 ms'},
    ]} />
    <In at="c" x={1200} y={790} w={620} h={150} from="right">
      <Card color={C.teal} pad="14px 20px"><T s={21} w={800} c={C.teal} style={{letterSpacing: 2}}>CEILINGS</T>
        <T s={25} w={600} lh={1.35}>{m('state', C.teal)}: alpha and beta → <b>7</b><br />{m('other', C.teal)}: alpha alone → <b>7</b></T></Card>
    </In>
  </Fill>
);

export const S1903: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="the closure is the Critical_Section">The bodies</H>
    <Code x={100} y={290} w={1060} s={21} code={`
use rsk::Mutex;

api_decl::rsk_partition_part0!();

pub fn alpha(mut cx: rsk_ctx::Alpha) {
    Mutex::lock(&mut cx.state, |s| *s += 1);  // through the trait
    let n = cx.other.lock(|o| {               // or the inherent method
        *o += 1;
        *o
    });
    if n > 3 {
        let _ = cx.tick.raise();  // releases gamma;
                                  // false if the MIT deferred it
    }
}

pub fn beta(mut cx: rsk_ctx::Beta) {
    cx.state.lock(|s| *s = 0);
}

pub fn gamma(_cx: rsk_ctx::Gamma) {}`} hl={[{at: 'a1', a: 6, b: 6, c: C.teal}, {at: 'a2', a: 7, b: 10, c: C.teal}, {at: 'a3', a: 11, b: 14, c: C.violet}, {at: 'b', a: 17, b: 19, c: C.blue}, {at: 'cs', a: 7, b: 10, c: C.gold}, {at: 'svc', a: 6, b: 6, c: C.amber}, {at: 'nest', a: 0, b: 0}]} />
    <Bul x={1200} y={290} w={620} s={24} gap={8} h={198} items={[
      {at: 'cs', c: C.gold, t: 'The closure', sub: 'receives exclusive access to the data, returns a value, and cannot call anything that waits: nothing in the interface waits'},
      {at: 'svc', c: C.amber, t: 'The lock is a supervisor call', sub: 'the kernel checks this Task declared the Resource, raises the system ceiling, runs the closure, restores the ceiling'},
      {at: 'nest', c: C.red, t: 'Nesting', sub: 'the same Resource inside its own closure: a borrow error, not a run-time deadlock. Different Resources: fine, released last-in, first-out'},
    ]} />
  </Fill>
);

const R3 = [{t: 'alpha', sub: 'prio 7', c: C.gold}, {t: 'mid', sub: 'prio 6', c: C.violet}, {t: 'beta', sub: 'prio 5', c: C.blue}];
const TK2 = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
export const S1904: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="beta holds state for 3 ms from 9; mid is released at 11 with 5 ms of work, and uses no Resource">See the ceiling work</H>
    <In at="mx" x={100} y={284} w={900}><T s={24} w={800} c={C.red}>UNDER A MUTEX</T></In>
    <Gantt at="setup" x={100} y={318} w={1720} t0={8} t1={20} rowH={56} s={23} ticks={TK2} rows={R3}
      bars={[{row: 2, a: 9, b: 10, at: 'setup', d: 10, c: C.blue, lock: true}, {row: 0, a: 10, b: 10.25, at: 'mx', c: C.gold}, {row: 0, a: 10.25, b: 17, at: 'mx', d: 14, c: C.red, ghost: true, t: 'blocked'},
        {row: 2, a: 10.25, b: 11, at: 'mx', d: 22, c: C.blue, lock: true}, {row: 1, a: 11, b: 16, at: 'mx', d: 150, c: C.violet}, {row: 2, a: 16, b: 17, at: 'mx', d: 330, c: C.blue, lock: true}, {row: 0, a: 17, b: 18, at: 'mx', d: 430, c: C.gold}]}
      marks={[{row: 0, t: 10, kind: 'rel', at: 'setup', d: 20, c: C.gold}, {row: 1, t: 11, kind: 'rel', at: 'setup', d: 30, c: C.violet}]} />
    <In at="srp" x={100} y={560} w={900}><T s={24} w={800} c={C.green}>UNDER THE STACK RESOURCE POLICY · CEILING 7</T></In>
    <Gantt at="srp" x={100} y={594} w={1720} t0={8} t1={20} rowH={56} s={23} ticks={TK2} rows={R3}
      bars={[{row: 2, a: 9, b: 12, at: 'srp', c: C.blue, lock: true, dur: 60}, {row: 0, a: 12, b: 13, at: 'unlock', c: C.gold}, {row: 1, a: 13, b: 18, at: 'unlock', d: 40, c: C.violet}]}
      marks={[{row: 0, t: 10, kind: 'rel', at: 'srp', d: 60, c: C.gold, label: '7 is not above 7'}, {row: 1, t: 11, kind: 'rel', at: 'srp', d: 200, c: C.violet, label: '6 is not above 7'}]} />
    <Foot at="cmp" y={870} s={34} c={C.green}>alpha is blocked for 2 ms, whatever mid does.</Foot>
  </Fill>
);

export const S1905: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="the demonstration measures its own blocking">Counting blocked releases</H>
    <Flow s={25} ls={20} groups={[{x: 100, y: 310, w: 1100, h: 200, label: 'sensor', c: C.blue, at: 'flag'}]} nodes={[
      {id: 'a', x: 130, y: 360, w: 260, h: 110, t: 'flag = 1', c: C.teal, at: 'flag'},
      {id: 'b', x: 470, y: 360, w: 360, h: 110, t: 'its Critical_Section', c: C.blue, at: 'flag', d: 10},
      {id: 'c', x: 910, y: 360, w: 260, h: 110, t: 'flag = 0', c: C.teal, at: 'flag', d: 20},
      {id: 'k', x: 470, y: 600, w: 700, h: 120, t: 'control', sub: 'counts each time it runs right after such a section', c: C.gold, at: 'flag', d: 80},
    ]} edges={[{a: 'a', b: 'b', at: 'flag', d: 10}, {a: 'b', b: 'c', at: 'flag', d: 20}, {a: 'b', b: 'k', at: 'flag', d: 80, as: 'b', bs: 't', c: C.gold, dash: true}]} />
    <In at="nine" x={1280} y={310} w={540} h={410} from="pop"><Card color={C.gold} pad="20px 26px"><T s={24} w={800} c={C.gold} style={{letterSpacing: 2}}>BLOCKED RELEASES</T><T s={170} w={800} mono c={C.gold} lh={1}>9</T><T s={26} c={C.dim}>reported by the safe state, in a 200 ms run</T></Card></In>
    <Code at="inv" x={100} y={770} w={920} s={24} code={`resource in_cs: u32 = 0 invariant |v: u32| v@ <= 1;`} hl={[{at: 'inv', a: 1, b: 1, c: C.green}]} />
    <In at="inv" d={10} x={1060} y={760} w={760}><T s={24} w={600} lh={1.3}><b style={{color: C.green}}>An invariant is optional.</b> It matters only to the Application prover, which assumes it on entry to each lock and must prove it on exit. Written in Pearlite, Creusot's specification language.</T></In>
  </Fill>
);

export const S1906: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="the software release source">Signals and sporadic Tasks</H>
    <Bul x={100} y={292} w={1720} s={28} gap={8} h={100} items={[
      {at: 'raise', c: C.violet, t: 'Raising it is a kernel call', sub: 'that records a release of the bound sporadic Task'},
      {at: 'when', c: C.blue, t: "The release takes effect when the raising Job's Priority allows", sub: 'at once if the sporadic Task is more urgent; after the raising Job ends if it is less'},
      {at: 'defer', c: C.amber, t: 'A raise inside the minimum inter-arrival time is deferred, and raise returns false', sub: 'more consecutive deferrals than the threshold is a fault of the Partition'},
    ]} />
    <In at="demo" x={100} y={640} w={840} h={300}>
      <Card color={C.green} pad="14px 22px"><T s={21} w={800} c={C.green} style={{letterSpacing: 2}}>IN THE DEMONSTRATION</T>
        <T s={25} w={600} lh={1.3}>control raises its Signal every third Job</T>
        <svg width={790} height={120} style={{marginTop: 6}}>
          <line x1={10} y1={70} x2={780} y2={70} stroke={C.dim} strokeWidth={3} />
          {[0, 30, 60, 90].map(t => <g key={t}><rect x={10 + t * 8} y={78} width={160} height={16} rx={6} fill={rgba(C.amber, 0.55)} /><line x1={10 + t * 8} y1={30} x2={10 + t * 8} y2={70} stroke={C.violet} strokeWidth={5} /><text x={10 + t * 8 + 8} y={28} fill={C.text} fontFamily={MONO} fontSize={20}>{t}</text></g>)}
          <text x={10} y={116} fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={19}>20 ms minimum after each raise</text>
        </svg>
        <T s={24} w={700} c={C.green}>every 30 ms against a 20 ms minimum: every raise is accepted</T></Card>
    </In>
    <Box at="try" x={980} y={640} w={840} h={300} c={C.amber} k="To experiment" s={25} pad="14px 22px" from="right">Lengthen the minimum past the raise interval and watch the log: each deferral shows as a kind-<b style={{fontFamily: MONO, color: C.amber}}>9</b> event. Lower the threshold, and the Partition's fault response follows.</Box>
  </Fill>
);

// ================================================================ 20 Interrupts, Partitions, Endpoints
export const S2001: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="each becomes a window the Partition can read and write, and nothing else can">Peripherals a Partition owns</H>
    <In at="q" x={100} y={300} w={600}><T s={24} w={800} c={C.blue} style={{letterSpacing: 2}}>UNDER EMULATION</T></In>
    <Chips x={100} y={342} at="q" d={6} s={29} c={C.blue} step={12} items={['two timers', 'a dual timer', 'two serial ports', 'a pin port']} />
    <In at="n" x={100} y={450} w={600}><T s={24} w={800} c={C.teal} style={{letterSpacing: 2}}>ON THE nRF52840</T></In>
    <Chips x={100} y={492} at="n" d={6} s={29} c={C.teal} step={14} items={['the pin-event block', 'port zero', 'a serial bus master', 'a timer', 'a real-time counter', 'a pulse-width modulator', 'the analogue converter', 'a serial port']} />
    <Box at="k" x={100} y={720} w={1720} h={190} c={C.amber} k="The kernel owns the rest" s={29}>in particular its time-base timer. The summary lists which.</Box>
  </Fill>
);

export const S2002: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="a sporadic Task bound to a peripheral is released by that peripheral's interrupt">Interrupt releases</H>
    <Seq y={290} step={72} s={24} lanes={[{t: 'Peripheral', c: C.gold}, {t: 'Kernel: intake handler', c: C.amber}, {t: 'The Task’s Job', c: C.blue}]} steps={[
      {a: 0, b: 1, t: 'interrupt, taken at the kernel’s level', at: 'take', c: C.gold},
      {a: 1, t: 'timestamp · mask the line · check the spacing', at: 'ts'},
      {a: 1, b: 2, t: 'pend the Task’s dispatch vector', at: 'ts', d: 110, c: C.amber},
      {a: 2, b: 0, t: 'acknowledge the event in the peripheral', at: 'job', c: C.blue},
      {a: 2, t: 'return', at: 'job', d: 70},
      {a: 1, b: 0, t: 'unmask the line', at: 'unmask', c: C.green},
    ]} />
    <In at="unmask" x={100} y={820} w={840} h={130}><Card color={C.green} soft pad="12px 22px"><T s={25} w={600}>Unmasked at the <b style={{color: C.green}}>later</b> of: one minimum inter-arrival time after the event, and the Job's end.</T></Card></In>
    <In at="ack" x={980} y={820} w={840} h={130} from="right"><Card color={C.blue} soft pad="12px 22px"><T s={25} w={600}>The Job must acknowledge the event itself: the kernel knows nothing about the peripheral's registers.</T></Card></In>
  </Fill>
);

export const S2003: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="the demonstration's second Partition, with the dual timer">A timer-driven sporadic Task</H>
    <Code x={100} y={290} w={1000} s={19.5} title="declaration" code={`
partition part1 (level = C, crate = p1_demo_part1, ...
                 mit_threshold = 10) {
    peripherals = [CMSDK_DUALTIMER];
    state log.count: u32 = 0;
    state pulse.count: u32 = 0;
    task log (periodic, period = 40.ms(), deadline = 40.ms(),
              budget = 6.ms(), priority = 2);
    task pulse (sporadic, binds = CMSDK_DUALTIMER, mit = 15.ms(),
                mit_policy = defer, deadline = 15.ms(),
                budget = 500.us(), priority = 4);
}`} hl={[{at: 'decl', a: 3, b: 10, c: C.amber}, {at: 'log', a: 0, b: 0}]} />
    <Code at="log" x={100} y={690} w={1000} s={19.5} title="bodies" code={`
pub fn log(mut cx: rsk_ctx::Log) {
    if cx.count.get() == 0 { pulse_source::start(); }
    cx.count.with(|c| *c = c.saturating_add(1));
}
pub fn pulse(mut cx: rsk_ctx::Pulse) {
    pulse_source::acknowledge();
    cx.count.with(|c| *c = c.saturating_add(1));
}`} hl={[{at: 'log', a: 1, b: 4, c: C.blue}, {at: 'pulse', a: 5, b: 8, c: C.gold}, {at: 't18', a: 0, b: 0}]} />
    <Bul x={1140} y={290} w={680} s={24} gap={8} h={96} items={[
      {at: 'decl', c: C.amber, t: 'Level C, owns the dual timer', sub: 'pulse is bound to it; minimum 15 ms'},
      {at: 'log', c: C.blue, t: 'log starts the timer', sub: 'in its first Job'},
      {at: 'pulse', c: C.gold, t: 'pulse clears the interrupt', sub: 'and counts'},
    ]} />
    <Box at="t18" x={1140} y={610} w={680} h={130} c={C.green} s={24} pad="12px 20px" from="right">Timer period <b style={{color: C.green}}>18 ms</b>, longer than the 15 ms minimum: every event is accepted.</Box>
    <Box at="fast" x={1140} y={756} w={680} h={200} c={C.red} k="A timer faster than the minimum" s={22} pad="12px 20px" from="right">early events are deferred, the source stays masked until the window ends, fewer Jobs run than events arrive: the kernel protecting the system from a peripheral that fires too often</Box>
  </Fill>
);

export const S2004: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="when its Job takes well under one">Why is pulse's deadline 15 ms?</H>
    <Box at="sensor" x={100} y={300} w={840} h={260} c={C.blue} k="What stands in its way" s={28}>The sensor Task has a higher Priority and a long Job, and control runs twice in any 15 ms window.</Box>
    <In at="an" x={980} y={300} w={840} h={260} from="right"><Card color={C.gold} pad="18px 26px"><T s={22} w={800} c={C.gold} style={{letterSpacing: 2}}>THE ANALYSIS: PULSE'S WORST-CASE RESPONSE</T><T s={84} w={700} mono c={C.gold}>&gt; 10 ms</T></Card></In>
    <Tbl y={600} cols={[5, 19]} s={27} l={1} gap={8} mono={[0]} rows={[
      {at: 'two', color: C.red, c: ['2 ms', 'the kernel logged a miss at every Release that coincided with the sensor’s section']},
      {at: 'two', d: 150, color: C.amber, c: ['10 ms', 'the Analyzer rejected the set']},
      {at: 'two', d: 150, color: C.green, c: ['15 ms', 'the declared deadline']},
    ]} />
    <Box at="hw" x={100} y={800} w={1720} h={140} c={C.teal} soft s={25}>On the nRF board the same Task is released by an edge on a pin, which is how the rig measures release latency. The source is selected by a build feature; the declaration does not change.</Box>
  </Fill>
);

export const S2005: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="just another Partition block: its own crate, its own manifest, its own entry in the workspace metadata">A second Partition</H>
    <Flow s={26} ls={20} groups={[{x: 100, y: 310, w: 620, h: 290, label: 'Partition one', c: C.blue}, {x: 1200, y: 310, w: 620, h: 290, label: 'Partition two', c: C.violet}]} nodes={[
      {id: 'a', x: 140, y: 360, w: 540, h: 90, t: 'its own code · RAM · windows', c: C.blue, soft: true},
      {id: 'dt', x: 140, y: 480, w: 540, h: 90, t: 'owns the dual timer', c: C.gold, at: 'try'},
      {id: 'b', x: 1240, y: 360, w: 540, h: 90, t: 'its own code · RAM · windows', c: C.violet, soft: true},
      {id: 'w', x: 1240, y: 480, w: 540, h: 90, t: 'a Task writes to the dual timer', c: C.red, at: 'try'},
      {id: 'e', x: 800, y: 360, w: 320, h: 90, t: 'Endpoint', sub: 'the only way across', c: C.teal, at: 'only'},
    ]} edges={[{a: 'a', b: 'e', at: 'only'}, {a: 'e', b: 'b', at: 'only'}, {a: 'w', b: 'dt', at: 'try', d: 20, c: C.red, dash: true, label: 'outside its view', ly: -36}]} />
    <Box at="share" x={100} y={650} w={840} h={290} c={C.green} k="Partitions share nothing" s={25} pad="14px 22px">No Resource crosses the boundary. A fault in one is handled by that Partition's response, while the others keep their deadlines. The summary shows each with its own disjoint code, RAM and windows.</Box>
    <Box at="try" d={40} x={980} y={650} w={840} h={290} c={C.red} k="Try it" s={25} pad="14px 22px" from="right">The kernel logs a kind-<b style={{fontFamily: MONO, color: C.red}}>2</b> event, a memory fault, against the second Partition, and applies its fault response. The first Partition's counts are unaffected.</Box>
  </Fill>
);

export const S2006: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="telemetry: a 32-bit integer from control, in the first Partition, to log, in the second">A plain Endpoint</H>
    <Code x={100} y={290} w={1060} s={20} code={`
endpoint telemetry: u32 { ctl => part0.control,
                          sink => part1.log ops = 4 }
    capacity = 4, payload = 4;

// in control
match cx.telemetry.send(&cx.count.get()) {
    Ok(()) => {}
    Err(rsk::SendError::PeerChanged) => { /* the peer Partition
                                             restarted or stopped */ }
    Err(_) => cx.telemetry_full.with(|f| *f = f.saturating_add(1)),
}

// in log: drain at most the capacity per Job
let mut i = 0u32;
'drain: while i < 4 {
    match cx.telemetry.recv() {
        Ok(Some(v)) => { cx.telemetry_last.set(v); i += 1; }
        Ok(None) | Err(_) => break 'drain,
    }
}`} hl={[{at: 'decl', a: 1, b: 3, c: C.teal}, {at: 'ops', a: 2, b: 3, c: C.gold}, {at: 'send', a: 5, b: 10, c: C.blue}, {at: 'recv', a: 12, b: 19, c: C.violet}, {at: 'cap', a: 3, b: 3, c: C.gold}, {at: 'peer', a: 7, b: 8, c: C.red}, {at: 'val', a: 0, b: 0}]} />
    <Bul x={1200} y={290} w={620} s={22} gap={7} h={124} items={[
      {at: 'ops', c: C.gold, t: 'ops · capacity · payload', sub: 'operations a Job may perform per release · queue length in each direction · bytes per message'},
      {at: 'cap', c: C.green, t: 'Capacity 4 is exactly enough', sub: 'a send every 10 ms, a drain every 40: four accumulate'},
      {at: 'two', c: C.amber, t: 'Capacity 2', sub: 'two sends refused in every 40 ms. The sender is never delayed: it learns the message was not taken'},
      {at: 'peer', c: C.red, t: 'PeerChanged', sub: 'so stale state on one side is never mistaken for fresh messages'},
      {at: 'val', c: C.violet, t: 'Level C to level A', sub: 'the level-A role names a validation function: total, from a message to true or false'},
    ]} />
  </Fill>
);

export const S2007: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="the Ping Protocol, bound to two Tasks: capacity 1, payload 8 bytes (the label word plus the integer)">A Protocol-governed Endpoint</H>
    <Code x={100} y={286} w={1130} s={18.5} code={`
endpoint ping: protocol Ping { a => part0.alpha, b => part0.beta }
    capacity = 1, payload = 8;

pub fn alpha(mut cx: rsk_ctx::Alpha) {
    use rsk_roles::ping_a::{NotReceived, NotSent, RecvS1, State};
    let next = match cx.ping.take(State::Empty) {
        State::S0(a) => match a.send_req(1) {
            Ok(a1) => State::S1(a1),
            Err(NotSent::Full(a0)) | Err(NotSent::Refused(a0))
            | Err(NotSent::PeerChanged(a0)) => State::S0(a0),
        },
        State::S1(a) => match a.try_recv() {
            Ok(RecvS1::Rep(_, a0)) => State::S0(a0),
            Err(NotReceived::Empty(a1)) | Err(NotReceived::Unexpected(a1))
            | Err(NotReceived::Rejected(a1)) => State::S1(a1),
            Err(NotReceived::PeerChanged(a0)) => State::S0(a0),
        },
        other => other,
    };
    cx.ping.store(next);
}`} hl={[{at: 'decl', a: 1, b: 2, c: C.teal}, {at: 'proj', a: 0, b: 0}, {at: 'take', a: 6, b: 6, c: C.blue}, {at: 's0', a: 7, b: 11, c: C.gold}, {at: 's1', a: 12, b: 17, c: C.violet}, {at: 'store', a: 20, b: 20, c: C.green}, {at: 'b', a: 0, b: 0}]} />
    <In at="proj" x={1270} y={286} w={550} h={200} from="right">
      <Card color={C.teal} pad="12px 18px"><T s={20} w={800} c={C.teal} style={{letterSpacing: 2}}>ROLE a, PROJECTED</T>
        <T s={22} w={600} lh={1.3}>send to b either <b style={{color: C.gold}}>Req</b>, then receive <b style={{color: C.gold}}>Rep</b> and loop; or <b style={{color: C.red}}>Stop</b>, then end</T>
        <T s={19} c={C.dim} style={{marginTop: 6}}>bound: one message in flight each way</T></Card>
    </In>
    <Bul x={1270} y={500} w={550} s={22} gap={6} h={86} items={[
      {at: 'take', c: C.blue, t: 'Take the state out of its slot'},
      {at: 's0', c: C.gold, t: 'State 0: send a request', sub: 'a failure hands state 0 back'},
      {at: 's1', c: C.violet, t: 'State 1: try to receive', sub: 'peer changed: restart from 0'},
      {at: 'store', c: C.green, t: 'Store the state back', sub: 'forgetting it: violation, kind 12'},
    ]} />
    <In at="b" x={1270} y={878} w={550}><T s={21} w={600} c={C.dim}>Role b mirrors it: receive a request or a Stop; sending the reply returns it to state 0.</T></In>
  </Fill>
);

export const S2008: React.FC = () => (
  <Fill>
    <H color={C.green} sub="for every role of a Protocol-governed Endpoint, the generator also writes a starter function">Starting from a skeleton</H>
    <Bul x={100} y={292} w={840} s={27} gap={10} h={150} items={[
      {at: 'shape', c: C.blue, t: 'The full shape', sub: 'an arm for every state, every message a receive may deliver, every way a send or receive can fail, each handing its state back'},
      {at: 'todo', c: C.amber, t: 'A to-do marker', sub: 'stands wherever the decision is yours'},
      {at: 'copy', c: C.green, t: 'Copy it into the Partition crate', sub: 'and call it from the Task body. It compiles as it stands; a Job that reaches a marker panics, so none may remain'},
    ]} />
    <In at="gen" x={980} y={292} w={840} h={120} from="right"><Card color={C.slate} pad="14px 22px"><T s={20} w={800} c={C.dim} style={{letterSpacing: 2}}>WRITTEN BY THE GENERATOR</T><T s={30} w={700} mono c={C.green}>gen/skeletons/ping_a.rs</T></Card></In>
    <Box at="filled" x={980} y={432} w={840} h={260} c={C.gold} k="Filling it in changes three things" s={24} pad="14px 22px" from="right">
      <div style={{lineHeight: 1.4}}>1 · the choice in state 0 becomes the one send this Task makes<br />2 · the payload and the use of the reply are written<br />3 · the allow attribute is deleted with the last marker<br /><span style={{color: C.dim}}>every error arm stays as generated</span></div>
    </Box>
    <Box at="regen" x={980} y={712} w={840} h={228} c={C.violet} k="Why you edit a copy" s={23} pad="14px 22px" from="right">No build reads the skeletons, and the generator rewrites them whenever the declaration changes. Your code is never overwritten; after a Protocol change, the fresh skeleton shows the states your copy must now cover.</Box>
  </Fill>
);

export const S2009: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="a role declared as coming after another Endpoint">Gated roles, and larger conversations</H>
    <Flow s={25} ls={20} nodes={[
      {id: 'g', x: 100, y: 320, w: 480, h: 130, t: 'Role on the gating Endpoint', sub: 'opens the gate on every completed receive', c: C.green, at: 'open', subS: 19},
      {id: 'gate', x: 700, y: 330, w: 220, h: 110, t: 'gate', c: C.gold, at: 'gate', q: true},
      {id: 'r', x: 1040, y: 320, w: 480, h: 130, t: 'The gated role’s function', sub: 'tests the gate first; returns while it is closed', c: C.amber, at: 'gate', subS: 19},
    ]} edges={[{a: 'g', b: 'gate', at: 'open', c: C.green, label: 'opens', ly: -36}, {a: 'gate', b: 'r', at: 'gate', c: C.gold}]} />
    <In at="open" d={30} x={100} y={480} w={1420}><T s={25} w={600} c={C.dim}>Same Task, same Job: call the gating role's function first, the gated one after it.</T></In>
    <In at="tri" x={100} y={570} w={1060} h={370}>
      <Card color={C.violet} pad="14px 22px"><T s={21} w={800} c={C.violet} style={{letterSpacing: 2}}>THE DEMONSTRATION'S THREE-PARTY PROTOCOL</T>
        <svg width={1010} height={280}>
          {[[150, 70, 'one role', 'chooses', C.gold], [760, 70, 'a second', 'learns the choice from the label it receives', C.blue], [505, 220, 'the third', 'sees the merge of both branches', C.teal]].map(([x, y, a, b, c]: any, i) => (
            <g key={i}><rect x={x - 130} y={y - 34} width={260} height={68} rx={16} fill={rgba(c, 0.2)} stroke={c} strokeWidth={2.5} /><text x={x} y={y + 9} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26}>{a}</text>
              <text x={x} y={i === 2 ? y + 58 : y - 46} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={600} fontSize={20}>{b}</text></g>
          ))}
          <line x1={285} y1={70} x2={620} y2={70} stroke={C.dim} strokeWidth={4} /><polygon points="628,70 612,61 612,79" fill={C.dim} />
          <line x1={760} y1={108} x2={620} y2={196} stroke={C.dim} strokeWidth={4} /><line x1={150} y1={108} x2={370} y2={196} stroke={C.dim} strokeWidth={4} />
        </svg>
      </Card>
    </In>
    <Box at="chain" x={1200} y={570} w={620} h={370} c={C.teal} k="A chain" s={28} from="right">adds an end-to-end deadline across Tasks and Endpoints
      <div style={{fontFamily: MONO, fontSize: 19, color: C.teal, marginTop: 18, lineHeight: 1.4}}>chain telemetry_path {'{'}<br />&nbsp;&nbsp;part0.control -&gt; part1.log<br />{'}'} deadline = 100.ms();</div>
    </Box>
  </Fill>
);
