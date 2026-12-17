import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill} from '../kit';
import {Tbl, Flow, Code, Bul, Gantt, Foot, Box, Chips, Seq, IO, m} from '../lib';

const no = (t: React.ReactNode) => <span style={{color: C.red}}>{t}</span>;

// ================================================================ 8 Inside the Kernel
export const S0801: React.FC = () => (
  <Fill>
    <H sub="at run time nothing is created or destroyed">Who runs where</H>
    <Flow s={25} ls={20} groups={[
      {x: 100, y: 300, w: 1720, h: 210, label: 'Kernel: privileged, highest interrupt level, never preempted', c: C.amber, at: 'kern'},
      {x: 500, y: 570, w: 1320, h: 160, label: 'Dispatch: a vector per Task', c: C.teal, at: 'disp'},
      {x: 100, y: 790, w: 1720, h: 160, label: 'Thread mode', c: C.blue, at: 'thr'},
    ]} nodes={[
      {id: 'svc', x: 130, y: 345, w: 310, h: 130, t: 'Supervisor calls', sub: 'from Tasks', c: C.amber, at: 'svc'},
      {id: 'tmr', x: 810, y: 345, w: 310, h: 130, t: 'Time-base timer', sub: 'releases · Budgets · deadlines', c: C.amber, at: 'tmr'},
      {id: 'intk', x: 470, y: 345, w: 310, h: 130, t: 'Interrupt intake', sub: 'sporadic releases', c: C.amber, at: 'intk'},
      {id: 'flt', x: 1490, y: 345, w: 300, h: 130, t: 'Fault handlers', c: C.red, at: 'flt'},
      {id: 'hm', x: 1150, y: 345, w: 310, h: 130, t: 'Health_Monitor', sub: 'applies the declared response', c: C.red, at: 'hm'},
      {id: 'stub', x: 560, y: 600, w: 620, h: 104, t: 'Dispatch stub', sub: "save the preempted Job · load the new Partition's memory view", c: C.teal, at: 'disp', subS: 19},
      {id: 'job', x: 440, y: 820, w: 520, h: 104, t: 'Jobs', sub: "unprivileged · own Partition's memory only", c: C.blue, at: 'thr'},
      {id: 'idle', x: 1040, y: 820, w: 400, h: 104, t: 'Idle', sub: 'the kernel waits for an interrupt', c: C.slate, at: 'thr', d: 60, soft: true},
    ]} edges={[
      {a: 'tmr', b: 'stub', at: 'flow', as: 'b', bs: 't', bo: 270, label: 'pend the vector', lx: 120}, {a: 'intk', b: 'stub', at: 'flow', d: 5, as: 'b', bs: 't', bo: 190}, {a: 'svc', b: 'stub', at: 'flow', d: 10, as: 'b', bs: 'l', ao: 60},
      {a: 'stub', b: 'job', at: 'start', as: 'b', bs: 't', label: 'start the Job', lx: 110, ly: 0, c: C.blue},
      {a: 'job', b: 'svc', at: 'call', as: 'l', bs: 'b', bo: -70, label: 'supervisor call', c: C.amber, lx: -70},
      {a: 'job', b: 'flt', at: 'ill', as: 'r', bs: 'b', dash: true, c: C.red, label: 'illegal access', lx: 110},
      {a: 'flt', b: 'hm', at: 'ill', d: 10, c: C.red}, {a: 'tmr', b: 'hm', at: 'ill', d: 16, c: C.red},
    ]} />
  </Fill>
);

export const S0802: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="the reset path and vector table: the first code that runs">From reset to the first Job</H>
    <Flow s={28} nodes={[
      {id: 'r', x: 100, y: 320, w: 220, h: 120, t: 'Reset', c: C.slate},
      {id: 'm', x: 400, y: 320, w: 300, h: 120, t: 'Mask interrupts', c: C.amber, at: 'mask'},
      {id: 'z', x: 780, y: 320, w: 380, h: 120, t: "Zero each region's data", sub: "every Partition's RAM, and the kernel's", c: C.amber, at: 'zero', subS: 20},
      {id: 'c', x: 1240, y: 300, w: 580, h: 200, t: 'Boot checks', sub: <>core revision · MPU regions · priority bits<br />clock · FPU · table checksums · vector table</>, c: C.gold, at: 'checks', subS: 22},
      {id: 'q', x: 1380, y: 580, w: 300, h: 100, t: 'all pass?', c: C.gold, at: 'checks', d: 30, q: true},
      {id: 'safe', x: 1240, y: 780, w: 580, h: 140, t: 'Safe state', sub: 'nothing enabled · the failed check is recorded', c: C.red, at: 'no', subS: 22},
      {id: 'cfg', x: 760, y: 560, w: 480, h: 140, t: 'Configure', sub: 'priorities · MPU on · eager FPU stacking · watchdog', c: C.blue, at: 'yes', subS: 20},
      {id: 'st', x: 300, y: 560, w: 360, h: 140, t: 'Start', sub: 'arm the first releases, start the time base', c: C.teal, at: 'start', subS: 20},
      {id: 't0', x: 300, y: 790, w: 360, h: 120, t: 'Instant 0', sub: 'Jobs run', c: C.green, at: 't0'},
    ]} edges={[
      {a: 'r', b: 'm', at: 'mask'}, {a: 'm', b: 'z', at: 'zero'}, {a: 'z', b: 'c', at: 'checks'}, {a: 'c', b: 'q', at: 'checks', d: 30, as: 'b', bs: 't', ao: 0},
      {a: 'q', b: 'safe', at: 'no', label: 'no', c: C.red, lx: 40, ly: 0}, {a: 'q', b: 'cfg', at: 'yes', label: 'yes', c: C.green}, {a: 'cfg', b: 'st', at: 'start'}, {a: 'st', b: 't0', at: 't0', c: C.green},
    ]} />
    <In at="no" d={20} x={760} y={800} w={440}><T s={25} w={600} c={C.dim}>the kernel refuses to start on a board the configuration was not built for</T></In>
  </Fill>
);

export const S0803: React.FC = () => (
  <Fill>
    <H color={C.amber} sub={<>the reset path and vector table · {m('rsk-entry', C.dim)}</>}>What happens to data there</H>
    <IO y={320} h={520} s={28} at={['in', 'kept', 'out']}
      in={["the linked binary's tables: the configuration, the memory layout, their checksums", "the processor's identification and configuration registers"]}
      kept={['nothing of its own', "it writes zero over every Partition's RAM and the kernel's RAM before use"]}
      out={['a configured processor: interrupt priorities, the MPU on, the floating-point settings, the watchdog', 'a kernel state at instant 0', 'on a failed check: a record of which check failed']} />
  </Fill>
);

export const S0804: React.FC = () => (
  <Fill>
    <H sub={<>the part of the kernel that decides: plain Rust, no hardware access · {m('rsk-logic', C.dim)}</>}>Kernel logic</H>
    <Chips x={100} y={286} at="logic" s={22} c={C.blue} step={5} items={['the scheduler', "the time base's bookkeeping", 'Budget accounts', 'sporadic intake rules', 'Endpoint index state', 'the event log', "the Health_Monitor's decisions"]} />
    <In at="does" x={100} y={382} w={1720}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.text}}>
        <span style={{color: C.teal}}>an event: timer tick · interrupt · supervisor call · fault</span><span style={{color: C.dim}}>→</span><span>updates the kernel's state</span><span style={{color: C.dim}}>→</span><span style={{color: C.green}}>answers what happens next</span>
      </div>
    </In>
    <IO y={440} h={500} s={22} at={['in', 'kept', 'out']}
      in={['the constant configuration: Tasks, Priorities, Ceilings, Budgets, periods, deadlines, MITs, fault responses', 'the current instant and the cycles since the last charge point, handed in by Kernel_Arch', 'the arguments of a supervisor call, already checked']}
      kept={['one state structure in Kernel RAM', 'per Task: a Release pending, deferred or in progress', 'the stack of preempted Jobs', 'the lock stack and the system ceiling', "each Job's Budget account", 'timer slots: next Release, deadline, Budget event, unmask instant', "each Endpoint's read and write positions", 'the event log · the safe-state flag']}
      out={['decisions only:', 'the Task to start', 'the mask level', 'the next compare instant', 'the actions of a response', <b style={{color: C.green}}>it writes no register and no Partition memory</b>]} />
  </Fill>
);

export const S0805: React.FC = () => (
  <Fill>
    <H color={C.amber} sub={<>the part of the kernel that touches the Cortex-M4F · {m('rsk-kernel', C.dim)}</>}>Kernel_Arch</H>
    {[['stubs', 'Assembly stubs', 'what the processor enters', C.slate], ['cores', 'Entry cores', 'Rust, one per kind of entry', C.amber], ['hw', 'Hardware layer', 'register drivers, single instructions', C.gold]].map(([cue, a, b, c], i) => (
      <In key={cue} at={cue} x={100} y={320 + i * 150} w={480} h={130} from="left"><Node color={c} s={30} sub={b} subS={22}>{a}</Node></In>
    ))}
    <Seq x={620} y={300} w={1200} at="flow" step={70} s={22} lanes={[{t: 'Stub', c: C.slate}, {t: 'Entry core', c: C.amber}, {t: 'Kernel logic', c: C.blue}, {t: 'Hardware', c: C.gold}]} steps={[
      {a: 0, t: 'save the context', at: 'flow'}, {a: 0, b: 1, t: 'call', at: 'flow', d: 40}, {a: 1, b: 3, t: 'read the time', at: 'flow', d: 90, c: C.gold}, {a: 1, b: 2, t: 'the event', at: 'flow', d: 130, c: C.blue},
      {a: 2, b: 1, t: 'the answer', at: 'flow', d: 170, c: C.blue}, {a: 1, b: 3, t: 'view · mask · pend · arm timer', at: 'flow', d: 220, c: C.gold}, {a: 0, t: 'return to the Job', at: 'flow', d: 470, c: C.green},
    ]} />
    <In at="flow" d={230} x={100} y={800} w={480}><T s={23} w={600} c={C.dim}>applies the answer: loads a Partition's memory view, sets the mask level, pends a dispatch vector, arms the timer</T></In>
  </Fill>
);

export const S0806: React.FC = () => (
  <Fill>
    <H color={C.amber} sub={<>Kernel_Arch · {m('rsk-kernel', C.dim)}</>}>What happens to data there</H>
    <IO y={310} h={600} s={25} at={['in', 'kept', 'out']}
      in={["the exception frame the processor stacked: the Job's registers and return address", "the supervisor-call number, read from the Job's code at an address checked to be in flash", "the timer's counter and the cycle counter"]}
      kept={['per preemption level, a record of the interrupted Job: stack pointer, Partition, return word', "the saved registers themselves: on the kernel's main stack", 'the last charge point', 'the extended 64-bit instant']}
      out={["register writes: the MPU's regions, the mask level, interrupt pending and enable bits, the timer compare", "a reply word, written into the caller's exception frame", "a first frame on a Partition's stack when a Job starts"]} />
  </Fill>
);

export const S0807: React.FC = () => (
  <Fill>
    <H sub={<>the only way Task code reaches the kernel · {m('rsk', C.dim)}</>}>The Partition API</H>
    <In at="pack" x={1140} y={150} w={680}><T s={24} w={600} c={C.gold} style={{textAlign: 'right'}}>pack a request word → supervisor call → the kernel checks → a typed result</T></In>
    <Tbl y={290} cols={[5, 13]} s={25} l={1} gap={6} mono={[0]} color={C.teal} rows={[
      {at: 'lock', c: ['lock, unlock', 'a Resource it is declared to access: raises and restores the ceiling']},
      {at: 'now', c: ['now', 'the current instant']},
      {at: 'raise', c: ['raise', 'a Signal it is declared to raise: releases another Task']},
      {at: 'sr', c: ['send, receive', 'an Endpoint role it owns: the kernel copies the message']},
      {at: 'dma', c: ['DMA request, register write', 'an EasyDMA channel of its Partition: the kernel validates the buffer first']},
      {at: 'ret', c: ['return', 'ends the Job'], color: C.green},
      {at: 'panic', c: ['panic', 'reported as a fault of its Partition'], color: C.red},
    ]} />
    <IO y={716} h={220} s={21} at={['data', 'data', 'data']}
      in={['typed handles generated for the Partition: Resources, Signals, Endpoint roles, EasyDMA channels', "the Task's own values"]}
      kept={['nothing in the kernel', "in the Partition's RAM: Resource cells, per-Task state cells, a role's Protocol state"]}
      out={['a request word and up to three arguments in registers', "for a message: the address of a buffer in the Partition's own RAM"]} />
  </Fill>
);

export const S0808: React.FC = () => (
  <Fill>
    <H sub="every call is checked by the kernel before it acts">Can, and cannot</H>
    <Tbl y={292} cols={[1, 1]} s={27} l={2} gap={10} color={C.green} head={['A Task can', 'A Task cannot']} rows={[
      {at: 'r1', c: ["Read and write its own Partition's RAM and the peripherals its Partition owns", no("Touch another Partition's memory, the kernel's memory, or a peripheral it does not own")]},
      {at: 'r2', c: ['Lock a Resource it is declared to access, as often as it likes, one section at a time', no('Lock a Resource it already holds, or one it is not declared for')]},
      {at: 'r3', c: ['Run until it returns or its Budget is spent', no('Wait, sleep or block inside a Critical_Section')]},
      {at: 'r4', c: ['Raise declared Signals and use its declared Endpoint roles', no('Create Tasks, change Priorities, or mask interrupts')]},
      {at: 'r5', c: ['Use floating point, if declared as an FPU Task', no('Program a DMA pointer directly: those registers are read-only to it')]},
    ]} />
  </Fill>
);

export const S0809: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="the Application's own code: each Partition its own crate, each Task one function in it">Partitions and Tasks</H>
    <In at="run" x={100} y={300} w={1720}><T s={29} w={600}>A Job runs <b style={{color: C.blue}}>unprivileged</b>, from its entry to its return, and can be preempted by a Job of higher Priority.</T></In>
    <IO y={390} h={500} s={27} at={['in', 'kept', 'out']}
      in={["the Partition's own RAM and the peripherals it owns", 'messages received from Endpoints', 'the current instant']}
      kept={["static data in the Partition's RAM", <span style={{color: C.amber}}>declared non-zero values are zero at run time: the zero state must be the empty state</span>]}
      out={['writes to its own RAM and peripherals', 'messages sent', <span style={{color: C.red}}>anything else faults: another Partition's memory, the kernel's memory, a kernel peripheral, an address below its own stack</span>]} />
  </Fill>
);

export const S0810: React.FC = () => {
  const S = useS();
  const up = S.on('lock') ? S.ease('lock', 20, 10) : 0;
  return (
    <Fill>
      <H color={C.teal} sub="data shared by Tasks of one Partition; the Critical_Section is the stretch between lock and unlock">Resources, as data</H>
      <Flow s={28} groups={[{x: 100, y: 320, w: 700, h: 300, label: "The Partition's RAM", c: C.violet}, {x: 1020, y: 320, w: 800, h: 300, label: 'Kernel RAM', c: C.amber, at: 'kept'}]} nodes={[
        {id: 'd', x: 180, y: 390, w: 540, h: 170, t: 'the Resource’s data', sub: 'stays here; nothing leaves the Partition', c: C.teal},
        {id: 'ls', x: 1060, y: 390, w: 340, h: 170, t: 'lock stack', c: C.amber, at: 'kept'},
      ]} />
      <In at="kept" x={1440} y={390} w={340} h={170} from="pop">
        <div style={{height: '100%', borderRadius: 20, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.12), position: 'relative', overflow: 'hidden', boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${20 + 60 * up}%`, background: rgba(C.gold, 0.45)}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>system ceiling</div>
        </div>
      </In>
      <Svg><Arrow x1={806} y1={475} x2={1014} y2={475} at="lock" color={C.gold} /></Svg>
      <In at="lock" x={800} y={420} w={220}><T s={22} w={700} c={C.gold} center>lock names<br />the Resource</T></In>
      <Box at="lock" d={10} x={100} y={670} w={840} h={240} c={C.gold} k="Lock, unlock" s={27}>Locking raises the system ceiling to the Resource's Ceiling, so no Task that could touch it starts. Unlocking restores the ceiling that was there before.</Box>
      <Box at="end" x={980} y={670} w={840} h={240} c={C.red} k="If the Health_Monitor ends a Job inside a section" s={27} from="right">the kernel releases the lock and logs one event with the number of Resources released; the data is left as the Job left it</Box>
    </Fill>
  );
};

export const S0811: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="a bounded, one-way queue of fixed-size messages between two Tasks">Endpoints, as data</H>
    <Flow s={27} groups={[{x: 100, y: 330, w: 440, h: 250, label: "Sender's Partition", c: C.blue}, {x: 660, y: 330, w: 600, h: 250, label: 'Kernel RAM: no Partition can write it', c: C.amber, at: 'store'}, {x: 1380, y: 330, w: 440, h: 250, label: "Receiver's Partition", c: C.violet}]} nodes={[
      {id: 's', x: 140, y: 390, w: 360, h: 140, t: "sender's buffer", sub: 'checked: lies in its Partition', c: C.blue, at: 'send', subS: 20},
      {id: 'e', x: 700, y: 390, w: 520, h: 140, t: 'Endpoint storage', sub: 'the message · positions · count', c: C.teal, at: 'store'},
      {id: 'r', x: 1420, y: 390, w: 360, h: 140, t: "receiver's buffer", sub: 'checked: lies in its Partition', c: C.violet, at: 'recv', subS: 20},
    ]} edges={[{a: 's', b: 'e', at: 'store', label: 'copy', ly: -40}, {a: 'e', b: 'r', at: 'recv', label: 'copy the oldest', ly: -40}]} />
    <Box at="rel" x={100} y={660} w={840} c={C.gold} s={29}>A send can also <b style={{color: C.gold}}>release</b> the receiving Task.</Box>
    <Box at="peer" x={980} y={660} w={840} c={C.red} s={29} from="right">When either Partition is stopped or restarted, its channels are emptied and the peer is told.</Box>
  </Fill>
);

export const S0812: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="peripherals that read or write memory on their own: on the nRF52840, SPIM, UARTE and the like">EasyDMA services</H>
    <Flow s={27} nodes={[
      {id: 't', x: 100, y: 330, w: 330, h: 150, t: 'Task', sub: 'pointer, length: read-only to it', c: C.blue, at: 'ro', subS: 19},
      {id: 'k', x: 760, y: 330, w: 340, h: 150, t: 'Kernel', sub: 'checks the buffer', c: C.amber, at: 'chk'},
      {id: 'p', x: 1300, y: 330, w: 520, h: 150, t: "the caller's own peripheral", sub: 'pointer and count registers', c: C.gold, at: 'chk', d: 10, subS: 22},
    ]} edges={[{a: 't', b: 'k', at: 'ask', label: 'channel · buffer · length', ly: -40}, {a: 'k', b: 'p', at: 'chk', d: 10, label: 'writes', ly: -40, c: C.gold}]} />
    <Box at="hold" x={100} y={570} w={840} h={330} c={C.gold} k="Kept" s={29}>which buffer each channel holds<T s={27} c={C.dim} style={{marginTop: 12}}>the Task cannot reach the buffer's bytes while a transfer holds it</T></Box>
    <Box at="other" x={980} y={570} w={840} h={330} c={C.red} k="Any other register write the Task asks for" s={29} from="right">is refused, unless it is a register of its own peripheral that is not a pointer, count or list register</Box>
  </Fill>
);

// ================================================================ 9 A Job's life
export const S0901: React.FC = () => (
  <Fill>
    <H sub="the states of one Task's Job">The life of a Job</H>
    <Flow s={36} ls={22} nodes={[
      {id: 'i', x: 120, y: 520, w: 300, h: 130, t: 'Idle', sub: 'declared at build time', c: C.slate, at: 'idle', subS: 21},
      {id: 'p', x: 640, y: 520, w: 300, h: 130, t: 'Pending', c: C.gold, at: 'pend'},
      {id: 'r', x: 1160, y: 520, w: 300, h: 130, t: 'Running', c: C.green, at: 'run'},
      {id: 'x', x: 1500, y: 300, w: 320, h: 120, t: 'Preempted', c: C.violet, at: 'pre'},
    ]} edges={[
      {a: 'i', b: 'p', at: 'pend', label: 'Release', ly: -40}, {a: 'p', b: 'r', at: 'run', label: 'may start', ly: -40},
      {a: 'r', b: 'x', at: 'pre', as: 't', bs: 'l', label: 'a higher Job starts', lx: -150, ly: -30, c: C.violet}, {a: 'x', b: 'r', at: 'back', as: 'b', bs: 'r', label: 'that Job ends', lx: 130, ly: 30, c: C.violet},
      {a: 'r', b: 'i', at: 'ret', as: 'b', bs: 'b', bend: -170, label: 'the Job returns', ly: 100, c: C.green, ao: -60, bo: 40},
      {a: 'r', b: 'i', at: 'hm', as: 'b', bs: 'b', bend: -360, label: 'ended by the Health_Monitor', ly: 196, c: C.red, ao: 40, bo: -50},
      {a: 'p', b: 'i', at: 'drop', as: 't', bs: 't', bend: 150, label: 'Release dropped by a Partition stop or restart', ly: -96, c: C.red},
    ]} />
    <In at="pend" d={8} x={420} y={600} w={220}><T s={20} w={600} c={C.dim} center>timer or event</T></In>
    <In at="run" d={8} x={830} y={410} w={300}><T s={20} w={600} c={C.dim} center>highest Priority, above the ceiling and the running Job</T></In>
  </Fill>
);

export const S0902: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="three things can release a Job">Release kinds</H>
    <Tbl y={310} cols={[5, 7, 12]} s={29} l={3} gap={14} color={C.gold} head={['Kind', 'Trigger', 'Rule the kernel enforces']} rows={[
      {at: 'p', l: 2, color: C.blue, c: ['Periodic', 'The time-base timer', 'Released at offset + k × period, computed so it never drifts']},
      {at: 'si', color: C.teal, c: ['Sporadic, from an interrupt', "A peripheral's interrupt bound to the Task", 'At most one Release per minimum inter-arrival time; early events are deferred or discarded as declared, and the source is masked meanwhile']},
      {at: 'st', l: 2, color: C.violet, c: ['Sporadic, from a Task', 'A Signal raised, or a message sent to an Endpoint', 'The same spacing rule']},
    ]} />
  </Fill>
);

export const S0903: React.FC = () => (
  <Fill>
    <H color={C.green} sub="the start rule">Which Job runs</H>
    <Flow s={28} nodes={[
      {id: 'p', x: 140, y: 300, w: 460, h: 90, t: 'A Job is pending', c: C.gold, at: 'p'},
      {id: 'a', x: 140, y: 450, w: 460, h: 110, t: <>Priority above the<br />running Job?</>, c: C.amber, at: 'a', q: true, s: 26},
      {id: 'b', x: 140, y: 620, w: 460, h: 110, t: <>Priority above the<br />system ceiling?</>, c: C.amber, at: 'b', q: true, s: 26},
      {id: 's', x: 140, y: 800, w: 460, h: 100, t: 'Starts now, preempting', c: C.green, at: 's'},
      {id: 'w', x: 760, y: 540, w: 240, h: 100, t: 'Waits', c: C.slate, at: 'a', d: 20},
      {id: 'e', x: 700, y: 760, w: 360, h: 130, t: 'Re-examined', sub: 'at every kernel entry', c: C.slate, at: 're', soft: true},
    ]} edges={[
      {a: 'p', b: 'a', at: 'a'}, {a: 'a', b: 'b', at: 'b', label: 'yes', lx: 40, ly: 0, c: C.green}, {a: 'b', b: 's', at: 's', label: 'yes', lx: 40, ly: 0, c: C.green},
      {a: 'a', b: 'w', at: 'a', d: 20, label: 'no', c: C.red, as: 'r', bs: 'l'}, {a: 'b', b: 'w', at: 'b', d: 20, label: 'no', c: C.red, as: 'r', bs: 'l'}, {a: 'w', b: 'e', at: 're', c: C.slate},
    ]} />
    <In at="c1" x={1160} y={300} w={660}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Holds for every Application</T></In>
    <Bul x={1160} y={350} w={660} s={29} gap={16} color={C.green} items={[
      {at: 'c1', t: 'A started Job is never blocked', sub: 'every Resource it will need is free'},
      {at: 'c2', t: 'It waits for a lower Job at most once', sub: 'for at most one Critical_Section'},
      {at: 'c3', t: 'There is no deadlock'},
    ]} />
  </Fill>
);

export const S0904: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="step by step">A preemption</H>
    <Seq y={286} step={56} s={23} lanes={[{t: 'Job A (low)', c: C.blue}, {t: 'Kernel', c: C.amber}, {t: 'Dispatch stub', c: C.teal}, {t: 'Job B (high)', c: C.gold}]} steps={[
      {a: 0, t: 'executing', at: 'a'}, {a: 1, t: "timer: B's Release is due", at: 't', note: true}, {a: 1, t: "mark B pending · charge A's Budget", at: 'k'}, {a: 1, b: 2, t: "pend B's vector", at: 'pv', c: C.amber},
      {a: 2, t: "save A's registers · load B's view", at: 'stub'}, {a: 2, b: 3, t: 'start B', at: 'sb'}, {a: 3, t: 'executes', at: 'bx'}, {a: 3, b: 1, t: 'return (Job end)', at: 'br', c: C.gold},
      {a: 1, b: 2, t: "unwind B's level", at: 'un', c: C.amber}, {a: 2, t: "restore A's registers and view", at: 'rs'}, {a: 2, b: 0, t: 'resume A', at: 'ra', c: C.blue},
    ]} />
  </Fill>
);

// ================================================================ 10 When things go wrong
export const S1001: React.FC = () => (
  <Fill>
    <H sub="on every Job">What the kernel enforces</H>
    {[
      ['space', C.blue, 'Space', ['a memory view per Partition', 'the stack pointer, checked at each kernel entry', 'DMA buffers validated before a transfer']],
      ['time', C.gold, 'Time', ['Budget: execution time per Job', 'deadline: completion checked at its instant', 'minimum inter-arrival time of sporadic sources', 'operating duration: safe state at its end']],
      ['order', C.violet, 'Order', ['the start rule: Priority above the running Job and the ceiling', 'locks released in reverse order', "Endpoint Protocol: each role's next step"]],
    ].map(([cue, c, k, items]: any, i) => (
      <In key={cue} at={cue} x={100 + i * 584} y={310} w={552} h={580}>
        <Card color={c} pad="22px 26px"><T s={52} w={800} c={c}>{k}</T>
          {items.map((it: string, n: number) => <div key={n} style={{display: 'flex', gap: 12, marginTop: 20}}><div style={{width: 10, height: 10, borderRadius: 5, background: c, marginTop: 14, flexShrink: 0}} /><T s={29} w={600} lh={1.25}>{it}</T></div>)}
        </Card>
      </In>
    ))}
  </Fill>
);

export const S1002: React.FC = () => {
  const ev = ['Illegal memory or peripheral access', 'Budget overrun', 'Deadline miss', 'Sporadic source too fast', 'API misuse · rejected DMA request · Protocol violation · stack violation', 'Panic in a Task'];
  const rs = ['Record only', 'Record and continue', 'End the Job', 'Stop the Partition', 'Restart the Partition', 'Safe state for the whole system'];
  const dl = [0, 80, 120, 160, 230, 400];
  return (
    <Fill>
      <H color={C.red} sub="every violation becomes an event in the log, and the declared response is applied">The Health_Monitor</H>
      <Flow s={23} nodes={[
        ...ev.map((t, i) => ({id: 'e' + i, x: 100, y: 300 + i * 100, w: 560, h: 86, t, c: C.amber, at: 'ev', d: dl[i], s: i === 4 ? 20 : 24, from: 'left'})),
        {id: 'hm', x: 780, y: 470, w: 400, h: 250, t: 'Health_Monitor', sub: <>1 · log the event<br />2 · look up the Partition's response<br />3 · apply it</>, c: C.red, at: 'log', s: 32, subS: 22},
        ...rs.map((t, i) => ({id: 'r' + i, x: 1300, y: 300 + i * 100, w: 520, h: 86, t, c: [C.teal, C.green, C.amber, C.red, C.violet, C.red][i], at: 'apply', d: i * 4, s: 25, from: 'right'})),
      ]} edges={[
        ...ev.map((_, i) => ({a: 'e' + i, b: 'hm', at: 'log', d: i * 2, as: 'r' as const, bs: 'l' as const, c: C.amber, w: 3})),
        ...rs.map((_, i) => ({a: 'hm', b: 'r' + i, at: 'apply', d: i * 4, as: 'r' as const, bs: 'l' as const, c: C.red, w: 3})),
      ]} />
      <In at="log" d={10} x={720} y={300} w={520}><T s={22} w={600} c={C.dim} center>a fixed-size log in Kernel RAM:<br />kind · Task · Partition · instant</T></In>
      <In at="closed" x={720} y={780} w={520}><T s={30} w={800} c={C.red} center>A closed set:<br />there are no others.</T></In>
    </Fill>
  );
};

export const S1003: React.FC = () => (
  <Fill>
    <H color={C.red} sub="to the offending Partition, and to everyone else">What each response does</H>
    <Tbl y={290} cols={[7, 6, 7, 9, 5]} s={23} l={2} gap={8} head={['Response', 'The offending Job', 'Other Jobs of the Partition', 'Its Resources and Endpoints', 'Other Partitions']} rows={[
      {at: 'r1', color: C.teal, c: ['Record only, record and continue', 'Continues', 'Unaffected', 'Unaffected', 'Unaffected']},
      {at: 'r2', color: C.amber, c: ['End the Job', 'Ended; Resources it held are released', 'Unaffected', 'Released ones are free', 'Unaffected']},
      {at: 'r3', color: C.red, c: ['Stop the Partition', 'Ended', 'Ended; no further releases', 'Re-initialized; DMA transfers stopped first', 'Unaffected']},
      {at: 'r4', color: C.violet, c: ['Restart the Partition', 'Ended', 'Ended; releases continue', 'Re-initialized, RAM zeroed; DMA transfers stopped first', 'Unaffected']},
      {at: 'r5', color: C.red, c: ['Safe state', 'Ended', 'Every Job in the system ended', 'Not used again', no('Stopped too')]},
    ]} />
    <Box at="iso" x={100} y={780} w={1060} c={C.green} soft s={27}>Other Partitions' Jobs, accounts and timer slots are left as they were.</Box>
    <Box at="kf" x={1200} y={780} w={620} c={C.red} soft s={27} from="right">A fault inside the kernel itself always leads to the safe state.</Box>
  </Fill>
);

export const S1004: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="and why each power is acceptable">What the kernel can do that a Task cannot</H>
    <Tbl y={290} cols={[1, 1]} s={25} l={2} gap={8} color={C.amber} head={['The kernel', 'Why it is acceptable']} rows={[
      {at: 'm', c: ['Reads and writes all memory; the memory protection unit does not confine it', 'Its code is proven; its stack depth is bounded from the binary']},
      {at: 'i', c: ['Masks interrupts while it runs', "The longest masked span is measured and charged to every Task's response time"]},
      {at: 'r', c: ['Writes the registers of the interrupt controller, the timer, the watchdog and the MPU', 'These are reserved to it; a Partition cannot be given them']},
      {at: 'e', l: 1, c: ['Ends Jobs, stops and restarts Partitions', 'Only as the declared response to a recorded event']},
      {at: 'c', l: 1, c: ['Copies messages between Partitions', 'It is the only writer of Endpoint storage']},
    ]} />
    <In at="cannot" x={100} y={770} w={1720} h={150}>
      <Card color={C.red} soft pad="16px 26px"><T s={23} w={800} c={C.red} style={{letterSpacing: 2}}>THE KERNEL CANNOT · EXCLUDED BY BUILD-TIME CHECKS</T>
        <div style={{display: 'flex', gap: 16, marginTop: 12}}>{['allocate memory', 'run floating-point arithmetic', 'call through a function pointer'].map(t => <Chip key={t} color={C.red} size={29}>{t}</Chip>)}</div></Card>
    </In>
  </Fill>
);

// ================================================================ 11 Kernel entries, back to back
type Seg = {k: string; us: number; c: string; t: string};
const CHAIN: Seg[] = [
  {k: 'e1', us: 7, c: C.blue, t: 'svc “now”'}, {k: 'e2', us: 45, c: C.amber, t: 'timer'}, {k: 'e3', us: 57, c: C.amber, t: 'timer: overrun, Job ended'}, {k: 'e4', us: 8, c: C.slate, t: 'unwind'},
  {k: 'e5', us: 42, c: C.amber, t: 'timer'}, {k: 'e6', us: 38, c: C.teal, t: 'intake'}, {k: 'e7', us: 47, c: C.violet, t: 'dispatch'}, {k: 'e8', us: 64, c: C.amber, t: 'timer'}, {k: 'e9', us: 51, c: C.violet, t: 'dispatch'},
];
const Train: React.FC<{x: number; y: number; w: number; h?: number; cue?: (s: Seg, i: number) => string | number; labels?: boolean; hold?: string}> = ({x, y, w, h = 110, cue = s => s.k, labels = true, hold}) => {
  const S = useS();
  const sc = w / 382; let cx = x;
  return (
    <Svg>
      <line x1={x} y1={y + h + 10} x2={x + w} y2={y + h + 10} stroke={C.dim} strokeWidth={3} />
      {CHAIN.map((s, i) => {
        const x0 = cx; cx += s.us * sc + 3 * sc;
        const k = cue(s, i);
        if (!S.on(k, typeof k === 'number' ? i * 3 : 0)) return null;
        const p = S.ease(k, 14, typeof k === 'number' ? i * 3 : 0);
        const inHold = hold && S.on(hold) && (i === 2 || i === 3);
        return (
          <g key={i}>
            <rect x={x0} y={y} width={s.us * sc * p} height={h} rx={8} fill={rgba(s.c, inHold ? 1 : 0.75)} stroke={inHold ? C.red : 'none'} strokeWidth={5} />
            {s.us * sc > 60 || !labels ? null : null}
            <text x={x0 + s.us * sc / 2} y={y + h / 2 + 10} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={s.us * sc > 70 ? 28 : 20} opacity={p}>{s.us}</text>
            {labels ? <text x={i ? x0 + s.us * sc / 2 : x0} y={i % 2 ? y - 14 : y - 44} textAnchor={i ? 'middle' : 'start'} fill={s.c} fontFamily={FONT} fontWeight={700} fontSize={21} opacity={p}>{s.t}</text> : null}
          </g>
        );
      })}
    </Svg>
  );
};

export const S1101: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.amber} sub="how kernel entries queue, and what stays masked">Short entries, long stretches</H>
      <In at="short" x={100} y={320} w={820} h={320}><Card color={C.teal}><T s={26} w={800} c={C.teal} style={{letterSpacing: 2}}>ONE KERNEL ENTRY</T><T s={96} w={700} mono c={C.teal}>25–66 µs</T><T s={28} c={C.dim}>in the measured build</T></Card></In>
      <In at="long" x={1000} y={320} w={820} h={320} from="right"><Card color={C.red}><T s={26} w={800} c={C.red} style={{letterSpacing: 2}}>LONGEST RUN WITHOUT RETURNING TO A JOB</T><T s={96} w={700} mono c={C.red}>330–380 µs</T><T s={28} c={C.dim}>in three-minute stress runs</T></Card></In>
      {S.on('why') ? <Train x={100} y={740} w={1720} h={90} cue={() => S.at('why')} labels={false} /> : null}
      <Foot at="why" y={880} c={C.amber}>Entries run back to back.</Foot>
    </Fill>
  );
};

export const S1102: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.amber} sub="at an entry's return, the processor goes straight into the highest pending handler">Why one entry follows another</H>
      <Flow s={24} ls={21} nodes={[
        {id: 'E', x: 660, y: 290, w: 620, h: 96, t: 'A kernel entry finishes', sub: 'timer · intake · supervisor call · dispatch', c: C.amber, at: 'e', subS: 20},
        {id: 'U', x: 660, y: 432, w: 620, h: 84, t: 'Did it end a Job that was preempted?', c: C.gold, at: 'u', q: true},
        {id: 'EP', x: 100, y: 432, w: 460, h: 84, t: "Unwind that Job's level", sub: 'inside the same handler', c: C.slate, at: 'u', d: 20, subS: 19},
        {id: 'P', x: 660, y: 562, w: 620, h: 84, t: 'A kernel-level interrupt already pending?', c: C.gold, at: 'p', q: true},
        {id: 'N', x: 1380, y: 562, w: 400, h: 84, t: 'Run that entry next', sub: 'no return to a Job', c: C.red, at: 'p', d: 40, subS: 19},
        {id: 'D', x: 660, y: 692, w: 620, h: 84, t: 'A dispatch pending that the Job does not mask?', c: C.gold, at: 'd', q: true, s: 22},
        {id: 'DS', x: 1380, y: 692, w: 400, h: 84, t: 'Run the dispatch stub next', c: C.violet, at: 'd', d: 40},
        {id: 'END', x: 660, y: 836, w: 620, h: 96, t: 'Return to the Job, or to idle', sub: 'the masked stretch ends', c: C.green, at: 'end', subS: 20},
      ]} edges={[
        {a: 'E', b: 'U', at: 'u'}, {a: 'U', b: 'EP', at: 'u', d: 20, label: 'yes', c: C.slate, ly: -34}, {a: 'EP', b: 'P', at: 'p', as: 'b', bs: 'l', c: C.slate}, {a: 'U', b: 'P', at: 'p', label: 'no', lx: 36, ly: 0},
        {a: 'P', b: 'N', at: 'p', d: 40, label: 'yes', c: C.red, ly: -34}, {a: 'N', b: 'E', at: 'p', d: 50, as: 't', bs: 'r', c: C.red}, {a: 'P', b: 'D', at: 'd', label: 'no', lx: 36, ly: 0},
        {a: 'D', b: 'DS', at: 'd', d: 40, label: 'yes', c: C.violet, ly: -34}, {a: 'D', b: 'END', at: 'end', label: 'no', lx: 36, ly: 0, c: C.green},
      ]} />
      {S.on('d', 50) ? <Svg><path d="M1786,734 L1850,734 L1850,318 L1298,318" fill="none" stroke={C.violet} strokeWidth={4} opacity={S.lin('d', 14, 50)} /><polygon points="1286,318 1308,306 1308,330" fill={C.violet} opacity={S.lin('d', 14, 50)} /></Svg> : null}
      <Box at="timer" x={100} y={640} w={480} h={292} c={C.amber} k="Why the time base is pending again so often" s={23} pad="14px 20px">The timer is armed for the next due slot as the entry finishes. If that slot comes due within the <b style={{color: C.amber}}>45 to 65 µs</b> the entry itself needs, the timer has already fired by the time the entry returns.</Box>
    </Fill>
  );
};

export const S1103: React.FC = () => (
  <Fill>
    <H color={C.red} sub="stress run, measured build, 64 MHz: nine entries without a return to a Job">The longest stretch measured: 382 µs</H>
    <Train x={100} y={390} w={1720} h={130} />
    <In x={100} y={540} w={1720}><T s={22} w={600} c={C.dim}>microseconds · the time base was pending again after each of the first four timer-related entries</T></In>
    {[['Timer entries', '4', '208', C.amber], ['Dispatches', '2', '97', C.violet], ['Intake', '1', '38', C.teal], ['Unwind', '1', '8', C.slate], ['Supervisor call', '1', '7', C.blue], ['Between entries', 'stubs, exception entry', '24', C.dim]].map(([a, n, us, c], i) => (
      <In key={a} at="sum" d={i * 22} x={100 + i * 290} y={640} w={270} h={250} from="up">
        <Card color={c} pad="16px 18px"><T s={25} w={800} c={c}>{a}</T><T s={64} w={700} mono>{us}</T><T s={22} c={C.dim}>µs · {i < 5 ? `${n} ${+n > 1 ? 'entries' : 'entry'}` : n}</T></Card>
      </In>
    ))}
  </Fill>
);

export const S1104: React.FC = () => {
  const S = useS();
  const sc = 1720 / 382; let cx = 100; const bx: number[] = [];
  CHAIN.forEach(s => { cx += s.us * sc + 3 * sc; bx.push(cx - 1.5 * sc); });
  return (
    <Fill>
      <H color={C.amber} sub="how long the kernel runs back to back is not how long an interrupt waits">The chain and the hold</H>
      <Train x={100} y={330} w={1720} h={90} cue={() => 0} labels={false} hold="hold" />
      <Svg>
        {bx.slice(0, 8).map((x, i) => i === 2 && S.on('hold') ? null : <Arrow key={i} x1={x} y1={300} x2={x} y2={326} at="arrows" d={i * 3} color={C.green} w={4} dur={8} />)}
        {S.on('hold') ? <g opacity={S.lin('hold', 10)}><line x1={bx[1]} y1={450} x2={bx[3]} y2={450} stroke={C.red} strokeWidth={6} /><text x={(bx[1] + bx[3]) / 2} y={486} textAnchor="middle" fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={26}>one hold: nothing is taken inside</text></g> : null}
      </Svg>
      <In at="arrows" x={900} y={452} w={920}><T s={24} w={700} c={C.green} style={{textAlign: 'right'}}>↑ a pending kernel-level interrupt is taken at each boundary</T></In>
      <Tbl y={540} w={1000} cols={[5, 4, 4]} s={27} l={1} mono={[1, 2]} color={C.amber} head={['Three-minute stress runs', 'Chain', 'Hold']} rows={[
        {at: 'meas', c: ['Measured build', '332 µs', '99 µs']}, {at: 'meas', d: 150, c: ['Instrumented build', '327–328 µs', '107–109 µs']},
      ]} />
      <In at="meas" x={100} y={770} w={1000}><T s={24} w={600} c={C.dim}>chain: entries back to back · hold: one handler plus the unwind it runs before returning — it cannot be interrupted</T></In>
      <Box at="which" x={1160} y={540} w={660} h={330} c={C.red} k="The longest hold, in every run" s={27} from="right">a timer entry that ended an overrunning Job and restarted its Partition, followed by that Job's unwind</Box>
    </Fill>
  );
};

export const S1105: React.FC = () => {
  const S = useS();
  const p = S.on('was') ? S.ease('was', 40, 50) : 0;
  return (
    <Fill>
      <H color={C.gold} sub="measured 2026-11-21">What the analysis charges</H>
      <Box at="charge" x={100} y={290} w={840} h={210} c={C.blue} s={25}>Every kernel entry is charged to the <b style={{color: C.blue}}>event that caused it</b>: each Task's releases, deadlines, Budget events and interrupts, including those of lower-Priority Tasks.</Box>
      <Box at="lk" x={980} y={290} w={840} h={210} c={C.gold} k={<>The blocking term, L_kernel</>} s={25} from="right">only has to cover the one section already in progress when an event arrives</Box>
      <In at="was" x={100} y={530} w={1720} h={150}>
        <Card color={C.gold} soft pad="14px 24px">
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <T s={25} w={600} style={{width: 500}}>L_kernel was the chain from 2026-11-07;<br />it is the <b style={{color: C.green}}>hold</b> since 2026-11-21<br /><span style={{color: C.dim, fontSize: 21}}>the chain's entries were being counted twice</span></T>
            <div style={{flex: 1, position: 'relative', height: 100}}>
              <div style={{position: 'absolute', left: 0, top: 6, height: 38, width: `${100 - 70 * p}%`, background: rgba(p > 0.9 ? C.green : C.red, 0.8), borderRadius: 10}} />
              <div style={{position: 'absolute', left: 0, top: 54, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>about {Math.round(330 - 230 * p)} µs</div>
            </div>
          </div>
        </Card>
      </In>
      <Tbl y={700} cols={[9, 12, 2]} s={22} l={2} gap={6} color={C.slate} head={['Change tried on a branch', 'Result', 'Kept']} rows={[
        {at: 'tried', color: C.red, c: ['Let one timer entry also serve the slots that come due while it runs', <span>{S.on('res') ? 'Timer entry grew from 76 to 110 µs at most, the hold from 108 to 131 µs; the chain did not get shorter' : '…'}</span>, <span>{S.on('res') ? 'No' : ''}</span>]},
        {at: 'cons', color: C.slate, c: ["Considered: run the unwind at the ended Job's own level", 'Would take the unwind (8 to 34 µs) out of the hold', '—']},
      ]} />
    </Fill>
  );
};
