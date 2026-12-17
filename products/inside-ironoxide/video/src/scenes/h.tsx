import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill} from '../kit';
import {Tbl, Flow, Bul, Foot, Box, Chips, m} from '../lib';

// ================================================================ 21 The full demonstration
export const S2101: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="every construct so far, in one place">The demonstration Application</H>
    {[['p', '3', 'Partitions', 'at three criticality levels', C.violet], ['t', '7', 'Tasks', '', C.blue], ['e', '1 + 4', 'Endpoints', 'one plain, four Protocol-governed, and a chain deadline', C.teal]].map(([cue, n, k, sub, c], i) => (
      <In key={cue} at={cue} x={100 + i * 584} y={300} w={552} h={270} from="up"><Card color={c} pad="18px 26px"><T s={100} w={800} mono c={c} lh={1.05}>{n}</T><T s={36} w={800}>{k}</T><T s={23} c={C.dim}>{sub}</T></Card></In>
    ))}
    <Chips x={100} y={620} at="r" s={29} c={C.gold} step={16} gap={14} items={['two Resources with invariants', 'a Signal', 'a timer-bound sporadic Task', 'a floating-point Task', 'a direct-memory-access request']} />
    <Box at="comments" x={100} y={790} w={1720} h={150} c={C.slate} soft s={28}>Its declaration's comments explain why each number is what it is, and most were changed at least once after a measurement or an analysis.</Box>
  </Fill>
);

export const S2102: React.FC = () => (
  <Fill>
    <H color={C.blue} sub="rate-monotonic priorities, with one explained exception">The seven Tasks</H>
    <Tbl y={286} cols={[4, 3, 3, 16]} s={24} l={1} gap={5} mono={[2]} head={['Task', 'Level', 'Priority', 'Release']} rows={[
      {at: 't1', color: C.gold, c: ['control', 'A', '7', 'every 10 ms']},
      {at: 't2', color: C.violet, c: ['echo', 'A', '6', 'sporadic, released by a Signal, 20 ms minimum']},
      {at: 't3', color: C.blue, c: ['sensor', 'A', '5', 'every 20 ms, offset 5; holds the shared state for 5 ms']},
      {at: 't4', color: C.amber, c: ['pulse', 'C', '4', 'sporadic, on the dual timer']},
      {at: 't5', color: C.teal, c: ['filter', 'B', '3', 'every 25 ms, using floating point']},
      {at: 't6', color: C.slate, c: ['log', 'C', '2', 'every 40 ms']},
      {at: 't7', color: C.green, c: ['sampler', 'B', '1', 'every 100 ms, with the transfer request']},
    ]} />
    <Box at="rm" x={100} y={720} w={552} h={220} c={C.amber} k="The exception" s={23} pad="14px 20px">pulse, at 15, sits below sensor, at 20: the declaration explains why</Box>
    <Box at="lv" x={684} y={720} w={552} h={220} c={C.gold} k="Overruns" s={23} pad="14px 20px" from="up">the most trusted Partition records them and continues; the others end the Job</Box>
    <Box at="vl" x={1268} y={720} w={552} h={220} c={C.violet} k="Validation" s={23} pad="14px 20px" from="right">every message from level C to B or A names a validation function</Box>
  </Fill>
);

export const S2103: React.FC = () => (
  <Fill>
    <H color={C.green} sub="200 ms under emulation; the safe state prints every counter and checks each against an expectation">Running it</H>
    {[['c1', '20', 'control Jobs', C.gold], ['c2', '9', 'blocked releases', C.teal], ['c3', '60–100', 'floating-point state, after 8 filter Jobs', C.blue], ['c4', '1', 'injected rejected reply, with its Partition stop', C.red], ['c5', '2', 'injected Protocol violations', C.amber]].map(([cue, n, t, c], i) => (
      <In key={cue} at={cue} x={100 + i * 348} y={300} w={328} h={260} from="up"><Card color={c} pad="16px 20px"><T s={i === 2 ? 54 : 84} w={800} mono c={c} style={{height: 104, display: 'flex', alignItems: 'center'}}>{n}</T><T s={24} w={600} lh={1.2}>{t}</T></Card></In>
    ))}
    <Box at="flood" x={100} y={610} w={840} h={330} c={C.red} k="A flood variant" s={27}>makes every reply invalid, to show that control keeps its deadlines under a flood of rejections: the temporal-partitioning claim made concrete</Box>
    <Box at="an" x={980} y={610} w={840} h={330} c={C.gold} k="The Analyzer's report, per Task" s={27} from="right">
      <div style={{lineHeight: 1.45}}>· its execution time<br />· its blocking term, with the Critical_Section that determines it<br />· the interference terms<br />· the response time and the slack</div>
    </Box>
  </Fill>
);

export const S2104: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="the same declaration, a board variant for the nRF52840, selected by a build feature, with its own generated directory">On hardware</H>
    <In at="rig" x={100} y={296} w={1720}><T s={27} w={600}>The rig, two or three development kits and a logic analyser, is driven by <b style={{color: C.amber}}>one command with five modes</b>:</T></In>
    <Tbl y={356} cols={[6, 20]} s={26} l={1} gap={7} color={C.amber} rows={[
      {at: 'm1', c: ['Spike only', 'flash, run, read the safe-state report']},
      {at: 'm2', c: ['Release timing', 'release latency, against the stimulus board']},
      {at: 'm3', c: ['Response', 'fault injection: overruns, faults and restarts']},
      {at: 'm4', c: ['Isolation', 'the memory access matrix, and the direct-memory-access cases']},
      {at: 'm5', c: ['Cycles', 'kernel entry costs, written as timing records']},
    ]} />
    <Box at="var" x={100} y={700} w={840} h={240} c={C.blue} s={26}>Each mode is a further declaration variant; the Partition crates select the matching injections by feature.</Box>
    <Box at="iso" x={980} y={700} w={840} h={240} c={C.red} k="The isolation suite" s={26} from="right">each Partition attempts every forbidden access to every other Partition and to the kernel, and each one must fault</Box>
  </Fill>
);

export const S2105: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="both built, checked, measured and analysed by the same tools">Two Applications in the repository</H>
    <In at="demo" x={100} y={296} w={700} h={560} from="left">
      <Card color={C.gold} pad="18px 24px"><T s={22} w={800} c={C.gold} style={{letterSpacing: 2}}>THE DEMONSTRATION</T><T s={32} w={800}>3 Partitions, 7 Tasks</T>
        <T s={23} c={C.dim} style={{marginTop: 12}}>the variants the rig measures:</T>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10}}>{['timing', 'stress', 'measure', 'response', 'isolation', 'cycles', 'coverage'].map(t => <Chip key={t} color={C.gold} size={24}>{t}</Chip>)}</div>
        <T s={23} w={500} lh={1.3} style={{marginTop: 18}}>Sensor-style values pass between Tasks through Resources and Endpoints. The variants differ in load and instrumentation, not in structure.</T></Card>
    </In>
    <In at="pm" x={840} y={296} w={980} h={560} from="right">
      <Card color={C.red} pad="18px 24px"><T s={22} w={800} c={C.red} style={{letterSpacing: 2}}>AN EXPERIMENT</T><T s={32} w={800}>A pacemaker pulse generator, on the kernel</T>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12}}>{['therapy logic', 'hardware layer: pacing and sensing', 'communication Partition', 'diagnostics'].map(t => <Chip key={t} color={C.red} size={23}>{t}</Chip>)}</div>
        <T s={22} w={500} lh={1.3} style={{marginTop: 14}}>Sensed events and timer instants come in; the therapy step decides the next pace and arms a timer compare. Programmed parameters arrive over a serial link, are validated against the specification's limits, and are refused if outside them.</T>
      </Card>
    </In>
    <In at="heart" x={870} y={690} w={440} h={140} from="up"><Card color={C.teal} soft pad="10px 16px"><T s={21} w={600} lh={1.25}><b style={{color: C.teal}}>A simulated heart</b> on the stimulus board: produces sense pulses, observes paces, by scenario</T></Card></In>
    <In at="host" x={1340} y={690} w={450} h={140} from="up"><Card color={C.blue} soft pad="10px 16px"><T s={21} w={600} lh={1.25}><b style={{color: C.blue}}>Host side</b>: the link's command tool, a bridge board, a judge of logic-analyser captures that writes verdicts</T></Card></In>
    <Foot at="same" y={890} s={32}>Nothing is specific to one of them.</Foot>
  </Fill>
);

export const S2106: React.FC = () => (
  <Fill>
    <H color={C.green} sub="the entry point for continuous integration: about forty minutes on a laptop with every tool installed">The verification job, in practice</H>
    <Chips x={100} y={300} at="order" s={26} c={C.green} step={22} gap={12} items={['1 · the static checks', '2 · a network sandbox probe', '3 · the target and host builds', '4 · the generated-file drift check', '5 · the tests and fixtures', '6 · the kernel proofs under Verus', '7 · the Kani harnesses', '8 · the Application prover: every Partition body, every configuration', '9 · the Analyzer', '10 · the emulator run']} />
    <Box at="cheap" x={100} y={640} w={840} h={290} c={C.teal} k="Before it" s={28}>run the four cheap checks that catch almost everything</Box>
    <Box at="one" x={980} y={640} w={840} h={290} c={C.red} k="Then one full run, as confirmation" s={28} from="right">Never run two at once: they share working directories.</Box>
  </Fill>
);

export const S2107: React.FC = () => (
  <Fill>
    <H color={C.blue} sub="every Task body proven panic-free, under its declared Resource invariants">What the Application prover asks</H>
    <Chips x={100} y={296} at="pf" s={25} c={C.blue} step={30} items={['every arithmetic operation: no overflow', 'every index in bounds', 'every unwrap succeeds', 'every loop terminates']} />
    <Bul x={100} y={376} w={1720} s={27} gap={8} h={98} num color={C.green} items={[
      {at: 'i1', t: 'Count with saturating add', sub: 'never a plain plus, on anything the prover cannot bound'},
      {at: 'i2', t: 'Give every time-base loop an invariant and a variant', sub: 'that match the iteration limit in its condition'},
      {at: 'i3', t: 'Give a lock closure a postcondition', sub: 'when it must preserve a Resource invariant'},
      {at: 'i4', t: 'Call generated helpers instead of re-deriving them', sub: 'the generated millisecond conversion carries a contract; a constant function of your own, without one, returns an unconstrained value'},
    ]} />
    <Foot at="mem" y={890} s={29} c={C.dim}>Each Partition and configuration is one proof member, and can be proven alone.</Foot>
  </Fill>
);

// ================================================================ 22 Reference
export const S2201: React.FC = () => {
  const ks: [string, string, string, string][] = [
    ['k1', '1', 'a Task body panicked', C.red], ['k2', '2', "a memory access outside the Partition's view", C.red], ['k6', '6', 'a Budget overrun', C.amber], ['k7', '7', 'a deadline miss', C.amber],
    ['k9', '9', 'a sporadic event inside the minimum inter-arrival time', C.gold], ['k10', '10', 'the operating duration elapsed', C.green], ['k12', '12', 'a Protocol violation', C.violet], ['k16', '16, 17', 'a Partition restarted, or stopped', C.violet],
    ['k18', '18', 'the safe state was entered', C.green], ['k19', '19', 'a Job was ended by a response', C.amber], ['k25', '25', 'a send found the channel full', C.teal], ['k26', '26', 'a validation function rejected a message', C.teal],
  ];
  return (
    <Fill>
      <H color={C.amber} sub="the ones you are most likely to meet">Event kinds</H>
      {ks.map(([cue, n, t, c], i) => (
        <In key={cue} at={cue} x={100 + (i % 2) * 870} y={296 + Math.floor(i / 2) * 108} w={850} h={96} from={i % 2 ? 'right' : 'left'}>
          <Card color={c} pad="0 22px"><div style={{display: 'flex', alignItems: 'center', gap: 22, height: '100%'}}><T s={44} w={800} mono c={c} style={{width: 170, flexShrink: 0}}>{n}</T><T s={27} w={600} lh={1.15}>{t}</T></div></Card>
        </In>
      ))}
    </Fill>
  );
};

export const S2202: React.FC = () => (
  <Fill>
    <H color={C.red} sub="and what they mean">Common errors</H>
    <Tbl y={292} cols={[9, 17]} s={27} l={2} gap={10} head={['You see', 'It means']} rows={[
      {at: 'e1', color: C.gold, c: ['An error with a PR number, at a line of the declaration', 'a Profile rule, named in the message; the fix is usually one attribute']},
      {at: 'e2', color: C.gold, l: 1, c: ['An attribute is required', 'a Task or Partition attribute is missing']},
      {at: 'e3', color: C.gold, l: 1, c: ['A unit takes no arguments', 'a time or size was written without its unit']},
      {at: 'e4', color: C.green, c: ['Generated files are stale', 'the declaration changed after the last generation: regenerate, and commit the generated files with the declaration']},
      {at: 'e5', color: C.blue, c: ['A borrow error on a nested lock', 'you re-entered a Resource inside its own Critical_Section: read the value out first, then lock the other Resource']},
      {at: 'e6', color: C.amber, l: 1, c: ['The lint rejects a static', 'that is state outside the declaration']},
    ]} />
  </Fill>
);

export const S2203: React.FC = () => (
  <Fill>
    <H color={C.red} sub="six more">Common errors</H>
    <Tbl y={292} cols={[9, 17]} s={25} l={2} gap={9} head={['You see', 'It means']} rows={[
      {at: 'e7', color: C.slate, c: ['An emulator run exits with status 2 and no report', 'the safe state found no debugger: semihosting is off. Run through the xtask command, which enables it']},
      {at: 'e8', color: C.red, c: ['Event kind 2 at a memory-mapped write', "the address is outside the Partition's windows: add the peripheral, or check the offset"]},
      {at: 'e9', color: C.violet, c: ['The entry crate says it binds exactly one Application', 'two Application features are enabled, or none']},
      {at: 'e10', color: C.blue, c: ['A proof goal fails on a plus or a divide', 'unbounded arithmetic: use saturating add, and divide only by a value with a contract']},
      {at: 'e11', color: C.gold, c: ['The Analyzer reports a failure for a Task with a short body', "blocking from a lower Task's Critical_Section, or interference from higher Tasks: read the blocking term, then shorten the section or raise the priority"]},
      {at: 'e12', color: C.amber, c: ['A count on hardware lower than under emulation', "Budget overruns are ending Jobs: compare the Budget with the rig's record"]},
    ]} />
  </Fill>
);

export const S2204: React.FC = () => {
  const gs: [string, string, string, string[]][] = [
    ['g1', 'Timing', C.gold, ['Release', 'Job', 'deadline', 'Budget', 'response time', 'WCET', 'WCRT']],
    ['g2', 'Scheduling', C.blue, ['preemption', 'interference', 'blocking', 'rate-monotonic', 'sporadic', 'MIT', 'fixed point']],
    ['g3', 'Sharing', C.teal, ['Resource', 'Critical_Section', 'Ceiling', 'System Ceiling', 'Stack Resource Policy', 'priority inversion']],
    ['g4', 'Isolation', C.violet, ['Partition', 'criticality level', 'MPU', 'NVIC', 'DO-178C']],
    ['g5', 'Messaging', C.amber, ['Signal', 'session type', 'projection', 'typestate']],
    ['g6', 'Run', C.green, ['flight build', 'semihosting', 'safe state', 'operating duration']],
  ];
  return (
    <Fill>
      <H sub="on one screen">The vocabulary</H>
      {gs.map(([cue, k, c, items], i) => (
        <In key={cue} at={cue} x={100 + (i % 3) * 584} y={300 + Math.floor(i / 3) * 330} w={552} h={306} from="up">
          <Card color={c} pad="16px 22px"><T s={34} w={800} c={c}>{k}</T><div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12}}>{items.map(t => <Chip key={t} color={c} size={24}>{t}</Chip>)}</div></Card>
        </In>
      ))}
    </Fill>
  );
};

const Col: React.FC<{at: string; x: number; c: string; k: string; items: React.ReactNode[]; from?: any}> = ({at, x, c, k, items, from = 'up'}) => (
  <In at={at} x={x} y={296} w={552} h={650} from={from}>
    <Card color={c} pad="16px 22px"><T s={22} w={800} c={c} style={{letterSpacing: 2}}>{k}</T>
      {items.map((it, n) => <div key={n} style={{display: 'flex', gap: 10, marginTop: 12}}><div style={{width: 8, height: 8, borderRadius: 4, background: c, marginTop: 12, flexShrink: 0}} /><T s={22.5} w={500} lh={1.25}>{it}</T></div>)}
    </Card>
  </In>
);
export const S2205: React.FC = () => (
  <Fill>
    <H color={C.green} sub="documents, background reading, and three ideas to try">Where to go next</H>
    <Col at="docs" x={100} c={C.blue} k="IN THE REPOSITORY" from="left" items={['the design document: thirteen design decisions, and a comparison with Ada Ravenscar and RTIC', 'the requirements: every rule cited in an error message, and the full response-time equation', "the Profile's restriction table", 'the verification plan', 'the traceability matrix', "the demonstration's commented declaration"]} />
    <Col at="read" x={684} c={C.gold} k="BACKGROUND" items={['Burns and Wellings: real-time systems and programming languages', 'response-time analysis: Joseph and Pandya; Audsley and colleagues', 'the Stack Resource Policy: Baker', 'multiparty session types: Honda, Yoshida and Carbone', "the Ada reference manual's section on Ravenscar, and the guide to the profile's use"]} />
    <Col at="ideas" x={1268} c={C.green} k="THREE IDEAS TO TRY" from="right" items={['Add a chain across the telemetry Endpoint, and watch the Analyzer bound it', 'Move a Partition to level B, with overruns ending the Job, and inject a long Job: see it ended and logged', 'Add a third Partition that talks to the first two with the three-party Protocol']} />
  </Fill>
);

// ================================================================ 23 Recap
export const S2301: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="back to the question">How do you show that an answer can never be late?</H>
    <Bul x={100} y={296} w={1720} s={30} gap={8} h={100} num items={[
      {at: 'r1', c: C.blue, t: 'Restrict the model', sub: 'declared Tasks, fixed priorities, run to completion, ceilings in place of mutexes'},
      {at: 'r2', c: C.violet, t: 'Wall it off', sub: 'a memory view and a Budget for every Partition; a closed set of responses when either is broken'},
      {at: 'r3', c: C.teal, t: 'Generate everything from one declaration', sub: 'and have independent checkers read the binary'},
      {at: 'r4', c: C.amber, t: 'Measure that exact binary', sub: 'and let arithmetic decide every deadline'},
      {at: 'r5', c: C.green, t: 'Prove the kernel', sub: 'whatever the Application'},
    ]} />
    <Foot at="end" y={868} s={38} c={C.gold}>One declaration in. A deadline that holds, with the evidence to show it, out.</Foot>
  </Fill>
);
