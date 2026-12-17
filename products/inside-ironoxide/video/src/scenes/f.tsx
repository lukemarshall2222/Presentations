import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, Ring, rgba, useS, Fill} from '../kit';
import {Tbl, Flow, Code, Bul, Foot, Box, Chips, m} from '../lib';

// ================================================================ 16 A first Application
export const S1601: React.FC = () => (
  <Fill>
    <H color={C.green} sub="what you need, and three commands">Time to build one</H>
    <Bul x={100} y={300} w={800} s={29} gap={14} h={128} color={C.blue} items={[
      {at: 'tool', t: 'Rust 1.95, pinned by the workspace', sub: 'every dependency is vendored: builds need no network'},
      {at: 'need', t: 'The Cortex-M4 hard-float target', sub: 'and the Arm system emulator on your path'},
      {at: 'need', d: 110, t: 'The proof tools', sub: 'only for the full verification job', c: C.slate},
    ]} />
    <Code at="cmds" x={960} y={300} w={860} s={25} term title="terminal" code={`
$ rustup target add thumbv7em-none-eabihf

$ cargo xtask check
  # the static checks, about a minute

$ cargo xtask qemu
  # builds the demonstration, runs it
  # under emulation`} />
    <Box at="emu" x={100} y={760} w={1720} h={170} c={C.amber} k="The emulated board" s={29}>an Arm evaluation board with a Cortex-M4. It has <b style={{color: C.amber}}>no cycle counter</b>, which is why Budgets are not enforced on it.</Box>
  </Fill>
);

const RUN = 'AFCGABDAEABFDACAEBFDAABDFAECABDAFGAEBDACABDFAEDABFADCAEBFAA';
export const S1602: React.FC = () => {
  const S = useS();
  const col: Record<string, string> = {A: C.gold, B: C.blue, F: C.teal};
  const leg = S.on('a'), often = S.on('often');
  return (
    <Fill>
      <H color={C.green} sub="it ends with the safe-state report, and RSK-OK">A good first run</H>
      <In x={100} y={300} w={1720} h={400}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.45)}`, padding: '26px 34px', fontFamily: MONO, color: '#cfe8d6'}}>
          <div style={{fontSize: 40, fontWeight: 700, letterSpacing: 2.4, whiteSpace: 'nowrap'}}>
            {RUN.split('').map((ch, i) => {
              const c = often ? (ch === 'A' ? C.gold : rgba('#cfe8d6', 0.3)) : leg && col[ch] ? col[ch] : S.on('letters') ? '#ffffff' : '#cfe8d6';
              return <span key={i} style={{color: c}}>{ch}</span>;
            })}
          </div>
          <div style={{fontSize: 30, lineHeight: 1.45, marginTop: 18}}>RSK-SAFE-STATE<br />control=20<br />sensor=9<br />log=5<br />...<br /><span style={{color: C.green, fontWeight: 700}}>RSK-OK</span></div>
        </div>
      </In>
      <In at="letters" x={900} y={420} w={880}><T s={27} w={600} c={C.dim} style={{textAlign: 'right'}}>each letter is one Job's one-character debug print:<br />the schedule, interleaving</T></In>
      {[['A', 'control', 'every 10 ms', C.gold, 0], ['B', 'sensor', 'every 20 ms', C.blue, 70], ['F', 'filter', 'every 25 ms', C.teal, 130]].map(([l, n, p, c, d]: any, i) => (
        <In key={l} at="a" d={d} x={100 + i * 400} y={740} w={370} h={110} from="up">
          <Card color={c} pad="12px 20px"><div style={{display: 'flex', alignItems: 'center', gap: 18}}><T s={62} w={800} mono c={c}>{l}</T><div><T s={30} w={700}>{n}</T><T s={24} c={C.dim}>{p}</T></div></div></Card>
        </In>
      ))}
      <In at="often" x={1300} y={740} w={520} h={110} from="right"><Card color={C.gold} soft pad="14px 20px"><T s={25} w={700}>A: far more often than anything else, and never split</T></Card></In>
      <Foot at="often" d={60} y={890} s={32} c={C.gold}>The highest Priority: nothing preempts it.</Foot>
    </Fill>
  );
};

export const S1603: React.FC = () => (
  <Fill>
    <H sub="four crates, plus a fifth directory you never edit">How an Application is laid out</H>
    <Tbl y={292} cols={[4, 6, 16]} s={24} l={3} gap={8} mono={[0]} head={['Directory', 'Role', 'What it holds']} rows={[
      {at: 'decl', color: C.gold, c: ['decl/', 'The declaration crate', 'the declaration block and nothing else; its macro validates the block against every Profile rule, with errors at the offending span, and exports the manifests the other crates invoke']},
      {at: 'sys', color: C.amber, l: 1, c: ['system/', 'The system crate', 'invokes the system manifest; defines the safe-state function']},
      {at: 'part', color: C.violet, c: ['part/', 'One crate per Partition', "invokes that Partition's manifest, which expands to the generated context types, state cells, Resource handles, role types and Job wrappers; then one function per Task"]},
      {at: 'bin', color: C.slate, l: 2, c: ['bin/', 'The binary crate', "no code of its own: one line that links the kernel's entry crate (it owns the vector table and the reset handler), and a 30-line build script"]},
      {at: 'gen', color: C.green, l: 2, c: ['gen/', 'Generated', 'the Task Model, the linker scripts, the manifests, the summary, and starter Task bodies to copy']},
    ]} />
  </Fill>
);

export const S1604: React.FC = () => (
  <Fill>
    <H sub="and two habits that save time">Why four crates, and not one?</H>
    <Bul x={100} y={296} w={1720} s={29} gap={10} h={104} color={C.violet} items={[
      {at: 'link', t: 'One crate per Partition', sub: "the memory layout is arranged at link time, by placing each crate's compiled sections into its Partition's region", c: C.violet},
      {at: 'dep', t: 'The declaration is separate', sub: 'the system crate and every Partition crate depend on it', c: C.gold},
      {at: 'one', t: 'The binary is separate', sub: "exactly one Application may be bound to the kernel's entry crate at a time", c: C.slate},
    ]} />
    <Box at="h1" x={100} y={660} w={840} h={290} c={C.green} k="Habit 1 · after any change to a declaration" s={25} pad="16px 22px">Regenerate and read the summary: the memory map, every Task's converted numbers, every Ceiling, every Endpoint's projection. Most mistakes are visible there before anything runs.</Box>
    <Box at="h2" x={980} y={660} w={840} h={290} c={C.teal} k="Habit 2 · before the forty-minute verification job" s={25} pad="16px 22px" from="right">Run the cheap checks: the static checks, the generated-file drift check, the tests, and an emulator run.</Box>
  </Fill>
);

export const S1605: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="a header, then any number of items">The declaration language</H>
    <Code at="hdr" x={100} y={300} w={840} s={25} plain code={`
rsk::app! {
    <header>;

    partition <name> ( ... ) { ... }

    protocol <Name> { ... }

    endpoint <name>: ... ;

    chain <name> { ... } deadline = <time>;
}`} hl={[{at: 'hdr', a: 2, b: 10}]} />
    <In at="units" x={1000} y={300} w={820}><T s={30} w={800} c={C.gold}>Every quantity carries a unit</T></In>
    <In at="units" d={8} x={1000} y={352} w={300}><T s={22} w={800} c={C.dim} style={{letterSpacing: 2}}>TIMES</T></In>
    <Chips x={1000} y={388} w={820} at="units" d={10} s={24} c={C.teal} step={8} items={['cycles', 'ticks', 'nanoseconds', 'microseconds', 'milliseconds', 'seconds', 'minutes', 'hours']} />
    <In at="units" d={90} x={1000} y={506} w={300}><T s={22} w={800} c={C.dim} style={{letterSpacing: 2}}>SIZES</T></In>
    <Chips x={1000} y={542} w={820} at="units" d={95} s={24} c={C.violet} step={8} items={['bytes', 'kilobytes', 'megabytes']} />
    <Box at="bare" x={1000} y={640} w={820} h={300} c={C.red} k="A bare number where a unit is required" s={25} pad="16px 22px" from="right">is a compile error at that number. A bare <b style={{fontFamily: MONO, color: C.red}}>10</b> that meant milliseconds to the author and ticks to the generator is exactly the mistake the project exists to prevent.</Box>
  </Fill>
);

export const S1606: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="six fields">The header</H>
    <Tbl y={292} cols={[6, 18]} s={25} l={2} gap={8} mono={[0]} color={C.gold} rows={[
      {at: 'target', c: ['target', 'the emulated board, or the nRF52840: it decides the clocks, the peripheral names, the memory map and the interrupt lines']},
      {at: 'profile', l: 1, c: ['profile', 'Ravenscar; a variant named Jorvik is reserved']},
      {at: 'dur', c: ['operating_duration', 'how long the Application runs before the kernel enters the safe state; a real device would declare a long duration, or re-enter from the safe state']},
      {at: 'safe', c: ['safe_state', 'a path to a function that never returns, in the system crate: called when the duration ends, and on any escalated fault']},
      {at: 'log', l: 1, c: ['log_capacity', 'how many events the kernel keeps for the safe state to read']},
      {at: 'fp', l: 1, color: C.slate, c: ['fp_flush_to_zero', 'optional: how floating-point denormals are handled in floating-point Tasks']},
    ]} />
  </Fill>
);

export const S1607: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="its attributes, and what goes inside">A Partition declares</H>
    <Tbl y={288} cols={[9, 17]} s={24} l={1} gap={5} mono={[0]} color={C.violet} rows={[
      {at: 'level', c: ['level', 'its criticality level: A the most critical, E the least']},
      {at: 'crate', c: ['crate', 'the crate that holds its bodies']},
      {at: 'size', c: ['code, ram', 'the sizes of its code and RAM regions, as powers of two']},
      {at: 'stack', c: ['stack', 'the stack, at the bottom of the RAM region']},
      {at: 'resp', c: ['fault, overrun, deadline_miss', 'its three responses']},
      {at: 'thr', c: ['mit_threshold', 'the number of consecutive deferred events that counts as a fault']},
      {at: 'per', c: ['peripherals', 'the peripherals it owns, which become its windows']},
    ]} />
    <In at="inside" x={100} y={690} w={300}><T s={22} w={800} c={C.dim} style={{letterSpacing: 2}}>INSIDE IT</T></In>
    <Chips x={100} y={726} at="inside" d={6} s={30} c={C.teal} step={8} items={['Resources', 'per-Task state', 'Signals', 'Tasks']} />
    <Box at="err" x={100} y={820} w={1720} h={110} c={C.red} soft s={27}>Every validation error names the Profile rule it breaks, at the span of the offending item.</Box>
  </Fill>
);

const EX1 = `
// decl/src/lib.rs
#![no_std]
#![forbid(unsafe_code)]

rsk::app! {
    target = qemu_mps2_an386, profile = Ravenscar,
    operating_duration = 100.ms(),
    safe_state = crate::halt, log_capacity = 16;

    partition main (level = C, crate = tutorial_part,
            code = 32.KiB(), ram = 32.KiB(), stack = 4.KiB(),
            fault = RESTART_PARTITION, overrun = END_JOB,
            deadline_miss = RECORD_ONLY, mit_threshold = 10) {
        peripherals = [];
        state tick.count: u32 = 0;
        task tick (periodic, period = 10.ms(),
                   deadline = 10.ms(), budget = 1.ms(),
                   priority = 1);
    }
}`;

export const S1608: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="one Partition, one Task">The smallest Application</H>
    <Code x={100} y={290} w={1010} s={22.5} code={EX1} hl={[{at: 'attrs', a: 2, b: 3, c: C.slate}, {at: 'hdr', a: 6, b: 8}, {at: 'part', a: 10, b: 14, c: C.violet}, {at: 'state', a: 15, b: 15, c: C.teal}, {at: 'task', a: 16, b: 18, c: C.blue}]} />
    <Bul x={1150} y={290} w={670} s={24} gap={8} h={124} items={[
      {at: 'attrs', c: C.slate, t: 'No standard library, no unsafe code', sub: 'the second is mandatory in every Application crate'},
      {at: 'hdr', c: C.gold, t: '100 ms on the emulated board', sub: 'then it calls a function named halt'},
      {at: 'part', c: C.violet, t: 'Partition main, level C', sub: 'fault: restart · overrun: end the Job · miss: record · no peripherals'},
      {at: 'state', c: C.teal, t: 'Per-Task state, not a Resource', sub: 'only tick touches it: no lock. A static of your own is forbidden'},
      {at: 'task', c: C.blue, t: 'tick: every 10 ms, due within 10', sub: '1 ms per Job, at the lowest Priority'},
    ]} />
  </Fill>
);

export const S1609: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="pulls in its generated manifest, and defines one function per Task, named as the Task is">The Partition crate</H>
    <Code x={100} y={300} w={1010} s={25} code={`
// part/src/lib.rs
#![no_std]
#![forbid(unsafe_code)]

tutorial_decl::rsk_partition_main!();

pub fn tick(mut cx: rsk_ctx::Tick) {
    cx.count.with(|c| *c = c.saturating_add(1));
    rsk::debug(&[b'T']);
}`} hl={[{at: 'cx', a: 7, b: 7, c: C.teal}, {at: 'body', a: 8, b: 9}, {at: 'once', a: 7, b: 10, c: C.blue}, {at: 'sat', a: 8, b: 8, c: C.green}]} />
    <Bul x={1150} y={300} w={670} s={25} gap={10} h={148} items={[
      {at: 'cx', c: C.teal, t: 'The generated context', sub: 'one field for each thing the declaration gave this Task. Here: the counter'},
      {at: 'body', c: C.gold, t: 'Add one, print a T'},
      {at: 'once', c: C.blue, t: 'Called once per Job', sub: "by a generated wrapper, from the Task's vector. No async, no endless loop, no sleep: it returns, and the Job is over"},
      {at: 'sat', c: C.green, t: 'saturating_add, not +', sub: 'the Application prover will ask you to show nothing overflows; a saturating counter needs no argument'},
    ]} />
  </Fill>
);

export const S1610: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="pulls in the other manifest, and supplies the safe state">The system crate</H>
    <Code x={100} y={290} w={1080} s={21.5} code={`
// system/src/lib.rs
#![no_std]
#![forbid(unsafe_code)]

use rsk_kernel::arch::cm4::unsafe_module::hw;

tutorial_decl::rsk_system!();

/// No Health_Monitor event is expected in this run.
pub const TRACE_EXPECT: (u32, u8, u32) = (0, 0xFF, 0);

pub fn halt() -> ! {
    let n = tutorial_part::rsk_state::TICK_COUNT.peek();
    if !hw::debugger_attached() {
        loop { hw::safe_state_idle() }
    }
    hw::semihosting_write(b"\\nRSK-SAFE-STATE\\n");
    // 100 ms at a 10 ms period: ten Jobs.
    hw::semihosting_exit(if n == 10 { 0 } else { 1 });
}`} hl={[{at: 'peek', a: 13, b: 13, c: C.amber}, {at: 'dbg', a: 14, b: 16, c: C.slate}, {at: 'exit', a: 17, b: 19, c: C.green}]} />
    <Bul x={1220} y={290} w={600} s={24} gap={8} h={124} items={[
      {at: 'peek', c: C.amber, t: 'Privileged, in the kernel', sub: "after every Partition has stopped: it may peek at any Partition's state"},
      {at: 'dbg', c: C.slate, t: 'No debugger attached', sub: 'as on a real device: idle forever'},
      {at: 'exit', c: C.green, t: 'Under emulation', sub: 'print a line; exit 0 if the count is ten'},
      {at: 'pattern', c: C.gold, t: 'Count the Jobs, compare', sub: 'with what the schedule predicts: how every example checks itself'},
      {at: 'bin', c: C.blue, t: 'The binary crate', sub: 'adds the generated directory to the linker search path; passes the linker script'},
    ]} />
  </Fill>
);

export const S1611: React.FC = () => (
  <Fill>
    <H sub="five small edits">Wiring it into the workspace</H>
    <Bul x={100} y={292} w={1720} s={28} gap={8} h={100} num color={C.blue} items={[
      {at: 'e1', t: 'Add the four crates to the workspace members'},
      {at: 'e2', t: 'Mark them in the workspace metadata', sub: 'which one is the declaration; the binary is left alone by the main target build'},
      {at: 'e3', t: 'Give the system and binary crates a default feature', sub: 'that selects the emulated board'},
      {at: 'e4', t: "In the kernel's entry crate: an optional dependency and a feature for the new Application", sub: "the one edit outside the Application's own folder", c: C.amber},
      {at: 'e5', t: 'The binary depends on the entry crate with only that feature'},
    ]} />
    <Foot at="note" y={880} s={27} c={C.dim}>The recipe follows the existing Applications: expect to adjust a path or a feature name on the first build.</Foot>
  </Fill>
);

export const S1612: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.green} sub="everything written in milliseconds becomes the integer the kernel and the Analyzer use">Generate, read the summary, run</H>
      <Code x={100} y={290} w={840} s={23} term code={`
$ cargo xtask gen
$ cat apps/tutorial/gen/summary.txt
$ cargo xtask qemu --bin tutorial`} />
      <In at="sum" x={100} y={470} w={840} h={220}>
        <Card color={C.blue} pad="16px 24px"><T s={22} w={800} c={C.blue} style={{letterSpacing: 2}}>THE SUMMARY SHOWS</T>
          <T s={27} w={600} lh={1.35}>one Partition: <b>32 KiB</b> code, <b>32 KiB</b> RAM, <b>4 KiB</b> stack<br />one Task on <b style={{color: C.gold}}>vector 36</b><br /><span style={{color: C.dim, fontSize: 23}}>the first free interrupt line after the kernel's</span></T></Card>
      </In>
      {[['period', '10 ms', '250,000', 'ticks of the 25 MHz time base', C.teal], ['budget', '1 ms', '25,000', 'cycles', C.gold]].map(([k, a, b, u, c], i) => (
        <In key={k} at="conv" d={i * 120} x={1000} y={290 + i * 205} w={820} h={185} from="right">
          <Card color={c} pad="14px 24px"><T s={22} w={800} c={c} style={{letterSpacing: 2}}>{k.toUpperCase()}</T>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 20, fontFamily: MONO, fontWeight: 700, color: C.text}}><span style={{fontSize: 44, color: C.dim}}>{a}</span><span style={{fontSize: 40, color: c}}>→</span><span style={{fontSize: 60}}>{b}</span></div>
            <T s={23} c={C.dim}>{u}</T></Card>
        </In>
      ))}
      <In at="run" x={100} y={730} w={1720} h={200}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, background: '#070b16', border: `2px solid ${rgba(C.green, 0.5)}`, padding: '20px 30px', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: '#cfe8d6', lineHeight: 1.45}}>
          <span style={{letterSpacing: 6}}>{'TTTTTTTTTT'.slice(0, S.on('run') ? Math.min(10, Math.floor((S.f - S.at('run') * 1) / 4)) : 0)}</span><br />RSK-SAFE-STATE <span style={{color: C.green, marginLeft: 40}}>exit 0</span>
        </div>
      </In>
    </Fill>
  );
};

export const S1613: React.FC = () => {
  const S = useS();
  const n = S.on('ans') ? Math.min(15, Math.floor((S.f - S.at('ans')) / 3)) : 0;
  return (
    <Fill>
      <H color={C.amber} sub="pause and try">Try it</H>
      <Box at="q" x={100} y={300} w={900} h={200} c={C.amber} s={34}>Change the period to <b style={{color: C.amber}}>7 ms</b>.<br />How many Jobs run in 100 ms?</Box>
      <Ring x={1400} y={400} r={90} />
      <In at="ans" x={1100} y={300} w={720} h={200} from="pop"><Card color={C.green} pad="14px 26px"><div style={{display: 'flex', alignItems: 'center', gap: 26}}><T s={110} w={800} mono c={C.green}>15</T><T s={27} w={600}>releases at 0, 7, 14, …<br />up to 98</T></div></Card></In>
      {S.on('ans') ? <Svg>
        <line x1={100} y1={590} x2={1820} y2={590} stroke={C.dim} strokeWidth={3} />
        {Array.from({length: n}, (_, i) => <g key={i}><line x1={100 + i * 7 * 17.2} y1={548} x2={100 + i * 7 * 17.2} y2={590} stroke={C.green} strokeWidth={5} /><text x={100 + i * 7 * 17.2} y={626} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={21}>{i * 7}</text></g>)}
        <line x1={1820} y1={540} x2={1820} y2={600} stroke={C.red} strokeWidth={4} /><text x={1820} y={530} textAnchor="end" fill={C.red} fontFamily={MONO} fontSize={22}>100 ms</text>
      </Svg> : null}
      <Box at="two" x={100} y={690} w={840} h={230} c={C.blue} k="Next" s={28}>Put the period back, and shorten the operating duration to <b style={{color: C.blue}}>95 ms</b>: the count is ten again.</Box>
      <Box at="three" x={980} y={690} w={840} h={230} c={C.red} k="Then" s={28} from="right">Remove the Budget: the error tells you every attribute a Task must declare.</Box>
    </Fill>
  );
};

// ================================================================ 17 Task bodies
export const S1701: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="a synchronous function that sees only its generated context: the declaration decides what it can touch">What a Task body can do</H>
    <In at="open" x={100} y={300} w={1720}><T s={29} w={600}>The manifest for the one-Task example expands to about <b style={{color: C.gold}}>seventy lines</b>, in six modules:</T></In>
    <Tbl y={370} cols={[5, 19]} s={27} l={1} gap={10} color={C.violet} rows={[
      {at: 'm1', c: ['Contexts', 'one struct per Task'], color: C.teal},
      {at: 'm2', l: 2, c: ['State handles', 'one read-only handle per state line, for the safe state; the cell itself is private to the Job wrappers'], color: C.blue},
      {at: 'm3', c: ['Resource handles', 'likewise'], color: C.blue},
      {at: 'm4', c: ['Roles', 'one typestate module per Endpoint role'], color: C.gold},
      {at: 'm5', c: ['Target', "the board's clocks and memory map"], color: C.amber},
      {at: 'm6', c: ['Job wrappers', "what the kernel's vectors call: not for you"], color: C.slate},
    ]} />
  </Fill>
);

export const S1702: React.FC = () => (
  <Fill>
    <H sub="small, on purpose">The interface</H>
    <Tbl y={290} cols={[6, 18]} s={24} l={2} gap={7} mono={[0]} color={C.teal} rows={[
      {at: 'pt', c: ['get, set, with', "per-Task state. No lock: only this Task's Jobs touch it, and at most one Job of a Task runs at a time (a proven kernel property)"]},
      {at: 'now', c: ['rsk::now()', 'the monotone time base, in ticks: 25 MHz under emulation, 16 MHz on the nRF chip. Convert through the target module’s helpers; never write a raw tick count']},
      {at: 'dbg', l: 1, c: ['rsk::debug', 'writes to the host console; silent in quiet builds']},
      {at: 'mmio', c: ['rsk::mmio read, write', 'reach the peripheral windows the Partition declared; any other address is a fault']},
      {at: 'spin', l: 1, c: ['spin', 'burns a fixed number of iterations']},
    ]} />
    <In at="none" x={100} y={740} w={1720} h={200}>
      <Card color={C.red} soft pad="16px 26px"><T s={23} w={800} c={C.red} style={{letterSpacing: 2}}>THERE IS NO</T>
        <div style={{display: 'flex', gap: 14, marginTop: 10}}>{['sleep', 'wait', 'timer you can set', 'wall clock'].map(t => <Chip key={t} color={C.red} size={29}>{t}</Chip>)}</div>
        <T s={25} w={600} style={{marginTop: 14}}>Periodic behaviour is expressed by declaring a periodic Task, and by nothing else.</T></Card>
    </In>
  </Fill>
);

export const S1703: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="an unbounded loop has no worst-case execution time, and a Task without one cannot be analysed">Every loop needs a visible bound</H>
    <Code x={100} y={300} w={1100} s={22} code={`
#[allow(unused_labels)]
pub fn tick(mut cx: rsk_ctx::Tick) {
    // Busy for 3 ms by the time base,
    // and at most 10,000,000 iterations.
    let start = rsk::now();
    let mut i = 0u32;
    'busy: while rsk::now().wrapping_sub(start) < rsk_target::ms(3)
                 && i < 10_000_000 {
        i += 1;
    }
    cx.count.with(|c| *c = c.saturating_add(1));
    rsk::debug(&[b'T']);
}`} hl={[{at: 'loop', a: 7, b: 10}, {at: 'label', a: 7, b: 7, c: C.teal}, {at: 'bud', a: 3, b: 4, c: C.red}]} />
    <Bul x={1240} y={300} w={580} s={24} gap={8} h={150} items={[
      {at: 'loop', c: C.gold, t: 'Two conditions', sub: '3 ms by the time base, and an iteration limit the Profile Lint can see'},
      {at: 'label', c: C.teal, t: "The label 'busy is optional", sub: "it names the loop in the lint's export and the loop report; a bounds attribute states a bound the condition does not show"},
    ]} />
    <Box at="bud" x={100} y={730} w={1100} h={210} c={C.red} k="Budget 1 ms, body 3 ms" s={25} pad="14px 22px">Under emulation: nothing happens. On the real chip: the kernel ends the Job after 1 ms and logs an overrun, and the counter never increments.</Box>
    <Box at="fix" x={1240} y={730} w={580} h={210} c={C.green} k="So" s={25} pad="14px 22px" from="right">raise the Budget to <b style={{color: C.green}}>4 ms</b>. The Analyzer would otherwise refuse the configuration, once the rig had measured the body.</Box>
  </Fill>
);

export const S1704: React.FC = () => (
  <Fill>
    <H color={C.red} sub="and the error you get">What you cannot write</H>
    <Tbl y={288} cols={[11, 15]} s={23} l={1} gap={5} head={['You write', 'What happens']} rows={[
      {at: 'r1', color: C.blue, c: ['An asynchronous Task function', 'the Job wrapper requires a plain one: the body does not compile']},
      {at: 'r2', color: C.blue, c: ['A reference kept from inside a lock, after the closure', 'a borrow error']},
      {at: 'r3', color: C.blue, l: 2, c: ['Locking a Resource again inside its own closure', 'a borrow error too: lock takes exclusive access to the handle']},
      {at: 'r4', color: C.gold, l: 2, c: ['A static of your own in a Partition crate', 'the Profile Lint rejects it: declare state or a Resource instead']},
      {at: 'r5', color: C.gold, c: ['A Task declared twice, or without a priority', 'a compile error at the span, naming the rule']},
      {at: 'r6', color: C.gold, c: ['An endless loop, or one with no visible bound', 'rejected by the Profile Lint']},
      {at: 'r7', color: C.teal, c: ['A call to a function that calls itself', 'the Link Checker rejects the binary']},
    ]} />
    <Box at="drift" x={100} y={800} w={1720} h={140} c={C.green} soft s={26}>After each change, regenerate. The drift check tells you when the generated files no longer match the declaration, and the verification job enforces the same.</Box>
  </Fill>
);
