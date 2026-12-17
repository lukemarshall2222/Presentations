import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill} from '../kit';
import {Tbl, Flow, Code, Bul, Gantt, Foot, Box, Chips, Seq, m} from '../lib';

// ================================================================ 6 Walls in time and space
export const S0601: React.FC = () => {
  const S = useS();
  const fill = S.on('charge') ? Math.min(1.12, (S.f - S.at('charge')) / Math.max(1, S.at('resp') - S.at('charge'))) : 0;
  return (
    <Fill>
      <H color={C.gold} sub="the analysis assumes every Job runs for at most its declared time">Budgets</H>
      <In at="untrusted" x={100} y={300} w={1720}><T s={30} w={600}>A Task in a less trusted Partition may not honour that:</T></In>
      <Chips x={100} y={352} at="untrusted" d={8} s={30} c={C.red} items={['a bug', 'an unbounded input', 'a measurement that missed a path']} />
      <Box at="void" x={1100} y={300} w={720} c={C.red} soft s={28} from="right">If nothing stops it, every assumption about the Tasks it can preempt is void.</Box>
      <In at="charge" x={100} y={520} w={1720}><T s={24} w={800} c={C.gold} style={{letterSpacing: 2, textTransform: 'uppercase'}}>The kernel charges every Job to its Budget, with a hardware timer</T></In>
      <Svg>
        {S.on('charge') ? (
          <g>
            <rect x={100} y={580} width={1100} height={80} rx={18} fill={rgba(C.gold, 0.1)} stroke={C.gold} strokeWidth={3} />
            <rect x={100} y={580} width={1100 * Math.min(1, fill)} height={80} rx={18} fill={rgba(fill >= 1 ? C.red : C.gold, 0.8)} />
            <line x1={1200} y1={560} x2={1200} y2={680} stroke={C.red} strokeWidth={5} />
            <text x={1200} y={716} textAnchor="middle" fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={26}>Budget</text>
            {fill >= 1 ? <rect x={1200} y={580} width={Math.min(60, (fill - 1) * 800)} height={80} fill={rgba(C.red, 0.5)} /> : null}
            <Arrow x1={1280} y1={620} x2={1400} y2={620} at="resp" color={C.red} />
          </g>
        ) : null}
      </Svg>
      <In at="resp" d={6} x={1410} y={560} w={410} h={120} from="right"><Node color={C.red} s={28}>the Partition's<br />overrun response</Node></In>
      <In at="charge" d={8} x={100} y={770} w={1100}><T s={27} c={C.dim}>one Job's execution time, accumulating</T></In>
    </Fill>
  );
};

export const S0602: React.FC = () => (
  <Fill>
    <H color={C.red} sub="what the kernel may do when a limit is broken">A closed set of responses</H>
    <Tbl y={290} cols={[7, 15, 7]} s={27} l={2} gap={7} mono={[0]} head={['Response', 'What happens', 'Allowed for']} rows={[
      {at: 'endjob', color: C.amber, l: 3, c: ['END_JOB', 'The Job is ended on the spot; the next Release follows the normal schedule. If it held a Resource, this escalates to a Partition restart, so no other Job sees half-updated data.', 'faults, overruns']},
      {at: 'restart', color: C.violet, c: ['RESTART_PARTITION', 'Every Job of the Partition is ended, its RAM re-initialised, its message roles reset and its peers told. Releases resume at the next grid points.', 'faults, overruns, deadline misses']},
      {at: 'stop', color: C.red, l: 1, c: ['STOP_PARTITION', 'Like a restart, then no further Release until reset.', 'faults, overruns, deadline misses']},
      {at: 'safe', color: C.red, c: ['SAFE_STATE', 'The whole system enters its declared safe state.', 'faults, overruns, deadline misses; always for kernel faults']},
      {at: 'rec', color: C.teal, l: 1, c: ['RECORD_ONLY', 'The event is logged; the Job continues.', 'deadline misses only']},
      {at: 'rac', color: C.green, c: ['RECORD_AND_CONTINUE', 'The overrun is logged once; the Job completes.', 'overruns of the highest-criticality Partition only']},
    ]} />
  </Fill>
);

export const S0603: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="why the most trusted Partition alone may overrun">Temporal partitioning</H>
    <Box at="trusted" x={100} y={310} w={840} h={330} c={C.green} k="The most trusted Partition" s={31}>may overrun: stopping it would be worse than the overrun<T s={27} c={C.dim} style={{marginTop: 12}}>the Analyzer charges it its full Budget regardless</T></Box>
    <Box at="others" x={980} y={310} w={840} h={330} c={C.amber} k="Every other Partition" s={31} from="right">the Analyzer can rely on the kernel stopping an overrunning Job</Box>
    <In at="indep" x={100} y={690} w={1720} h={200}><Card color={C.gold} soft pad="26px 34px"><T s={38} w={800} center lh={1.3}>The analysis of the trusted Partition does not depend on<br />how the untrusted ones behave.</T></Card></In>
  </Fill>
);

export const S0604: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="the Budget must cover the worst-case execution time, and that must be measured">Measured, not guessed</H>
    <Flow s={30} nodes={[
      {id: 'rig', x: 100, y: 330, w: 460, h: 170, t: 'Hardware-in-the-loop rig', sub: 'every Job, on the nRF52840 board', c: C.teal, at: 'rig'},
      {id: 'rec', x: 730, y: 330, w: 460, h: 170, t: 'Execution-time record', sub: 'longest observed + a margin', c: C.gold, at: 'rig', d: 8},
      {id: 'an', x: 1360, y: 330, w: 460, h: 170, t: 'Analyzer', sub: 'refuses a Budget below the record', c: C.red, at: 'refuse'},
    ]} edges={[{a: 'rig', b: 'rec', at: 'rig', d: 8}, {a: 'rec', b: 'an', at: 'refuse'}]} />
    <Box at="emu" x={100} y={600} w={1720} c={C.amber} k="Under emulation" s={32}>
      There is no cycle counter, so Budgets are <b style={{color: C.amber}}>not enforced</b>: a Job that runs long only misses its deadline.
      <T s={28} c={C.dim} style={{marginTop: 10}}>Remember that when an example appears to work on the emulator.</T>
    </Box>
  </Fill>
);

export const S0605: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="the same mechanism tames interrupt-driven Tasks">The intake handler</H>
    <Gantt x={100} y={320} w={1640} t0={0} t1={24} lw={250} rowH={116} ticks={[0, 10, 20]} rows={[{t: 'interrupt line', c: C.amber}, {t: 'intake', sub: 'kernel', c: C.teal}, {t: 'Job', sub: 'sporadic Task', c: C.blue}]}
      bars={[
        {row: 1, a: 0, b: 0.6, at: 'intake', d: 6}, {row: 0, a: 0.6, b: 10, at: 'mask', ghost: true, c: C.amber, t: 'line masked', dur: 40},
        {row: 2, a: 0.8, b: 3, at: 'rel'}, {row: 1, a: 10, b: 10.6, at: 'bound', d: 30}, {row: 2, a: 10.8, b: 13, at: 'bound', d: 36}, {row: 0, a: 10.6, b: 20, at: 'bound', d: 34, ghost: true, c: C.amber},
      ]}
      marks={[{row: 0, t: 0, kind: 'rel', at: 'intake', label: 'event', c: C.amber}, {t: 0.3, kind: 'line', at: 'ts', label: 'timestamp', c: C.teal},
        {row: 0, t: 3.5, kind: 'rel', at: 'bound', c: C.red}, {row: 0, t: 6, kind: 'rel', at: 'bound', d: 6, c: C.red}, {row: 0, t: 8, kind: 'rel', at: 'bound', d: 12, c: C.red, label: 'too fast: not taken'}]} />
    <In at="mask" d={10} x={350} y={690} w={1400}><T s={25} w={600} c={C.amber}>masked until one MIT after the event, and until the Job has ended</T></In>
    <Box at="bound" x={100} y={760} w={1060} c={C.teal} k="The bound the Analyzer uses" s={30}>a source that fires faster than its MIT costs at most one intake per window</Box>
    <Box at="thr" x={1200} y={760} w={620} c={C.red} k="Too many deferrals in a row" s={28} from="right">more than {m('mit_threshold', C.red)}: a fault of the Partition</Box>
  </Fill>
);

export const S0606: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="the unit of isolation and of criticality">A Partition</H>
    <Flow s={30} groups={[{x: 100, y: 320, w: 1720, h: 440, label: 'Partition', c: C.violet, at: 'part'}]} nodes={[
      {id: 'lv', x: 140, y: 360, w: 300, h: 160, t: 'Level', sub: 'A to E', c: C.red, at: 'part', d: 6},
      {id: 'cr', x: 470, y: 360, w: 300, h: 160, t: 'Its own crate', sub: 'Rust', c: C.amber, at: 'crate'},
      {id: 'cd', x: 800, y: 360, w: 300, h: 160, t: 'Code region', c: C.blue, at: 'regions'},
      {id: 'rm', x: 1130, y: 360, w: 300, h: 160, t: 'RAM region', c: C.teal, at: 'regions', d: 5},
      {id: 'pw', x: 1460, y: 360, w: 320, h: 160, t: 'Peripheral windows', sub: 'up to five', c: C.gold, at: 'win'},
      {id: 'rs', x: 140, y: 560, w: 960, h: 160, t: 'Its own responses', sub: 'to faults · to overruns · to deadline misses', c: C.red, at: 'resp', soft: true},
      {id: 'tk', x: 1130, y: 560, w: 650, h: 160, t: 'Tasks', sub: 'each belongs to exactly one Partition', c: C.blue, at: 'belong', soft: true},
    ]} />
    <Foot at="belong" d={14} y={830} c={C.violet}>Resources never cross a Partition boundary.</Foot>
  </Fill>
);

const FaultPath: React.FC = () => {
  const S = useS();
  if (!S.on('faults')) return null;
  return <Svg><path d="M420,696 L420,966 L1540,966 L1540,926" fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 9" opacity={S.lin('faults', 14)} /><polygon points="1540,914 1528,936 1552,936" fill={C.red} opacity={S.lin('faults', 14)} /></Svg>;
};

export const S0607: React.FC = () => (
  <Fill>
    <H color={C.blue} sub="the memory protection unit: eight power-of-two, aligned regions">Memory as a running Job sees it</H>
    <Flow s={27} groups={[{x: 560, y: 310, w: 560, h: 600, label: 'What a Job of Partition 1 can reach', c: C.green, at: 'view'}, {x: 1260, y: 310, w: 560, h: 600, label: 'What faults', c: C.red, at: 'faults'}]} nodes={[
      {id: 'j', x: 100, y: 520, w: 340, h: 170, t: 'Job of Partition 1', sub: 'unprivileged', c: C.blue, at: 'load'},
      {id: 'v1', x: 600, y: 350, w: 480, h: 116, t: 'Shared code', sub: 'core library, Task interface · read, execute', c: C.green, at: 'view', d: 4},
      {id: 'v2', x: 600, y: 486, w: 480, h: 116, t: 'Partition 1 code', sub: 'read, execute', c: C.green, at: 'view', d: 14},
      {id: 'v3', x: 600, y: 622, w: 480, h: 116, t: 'Partition 1 RAM', sub: 'read, write', c: C.green, at: 'view', d: 24},
      {id: 'v4', x: 600, y: 758, w: 480, h: 116, t: 'Partition 1 peripherals', c: C.green, at: 'view', d: 34},
      {id: 'f1', x: 1300, y: 350, w: 480, h: 116, t: 'Kernel code, data, stack', c: C.red, at: 'faults', d: 4},
      {id: 'f2', x: 1300, y: 486, w: 480, h: 116, t: "Other Partitions' code and RAM", c: C.red, at: 'faults', d: 30},
      {id: 'f3', x: 1300, y: 622, w: 480, h: 116, t: 'Kernel peripherals', sub: 'timer · clock · watchdog · interrupt controller', c: C.red, at: 'faults', d: 60},
      {id: 'f4', x: 1300, y: 758, w: 480, h: 116, t: 'Below its own stack', c: C.red, at: 'faults', d: 120},
    ]} edges={[{a: 'j', b: 'v3', at: 'view', c: C.green, as: 'r', bs: 'l'}]} />
    <FaultPath />
    <In at="faults" d={10} x={100} y={330} w={420}><T s={24} w={700} c={C.red}>MemManage or BusFault</T></In>
    <In at="unpriv" x={100} y={720} w={300}><T s={24} w={600} c={C.dim}>cannot change the view<br />cannot mask interrupts</T></In>
    <In at="attr" x={100} y={820} w={300}><T s={24} w={700} c={C.amber}>attributed to the Partition: its fault response applies</T></In>
  </Fill>
);

export const S0608: React.FC = () => {
  const S = useS();
  const ov = S.ease('stack', 40, 30);
  return (
    <Fill>
      <H sub="two details that shape what you declare">Stack at the bottom, sizes in powers of two</H>
      <Svg>
        {S.on('stack') ? (
          <g opacity={S.lin('stack', 10)}>
            <rect x={160} y={330} width={520} height={480} rx={14} fill={rgba(C.teal, 0.08)} stroke={C.teal} strokeWidth={4} />
            <rect x={160} y={330} width={520} height={300} rx={14} fill={rgba(C.teal, 0.2)} />
            <text x={420} y={490} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={34}>data</text>
            <rect x={160} y={630} width={520} height={180} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={3} />
            <text x={420} y={700} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={34}>stack ↓</text>
            <rect x={380} y={720} width={80} height={90 + 70 * ov} fill={rgba(C.red, 0.75)} />
            <line x1={120} y1={810} x2={720} y2={810} stroke={C.red} strokeWidth={5} strokeDasharray="10 8" />
            {ov > 0.6 ? <text x={420} y={920} textAnchor="middle" fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={30}>overflow runs off the region: a fault</text> : null}
            <text x={150} y={318} fill={C.teal} fontFamily={FONT} fontWeight={700} fontSize={26}>a Partition's RAM region</text>
          </g>
        ) : null}
      </Svg>
      <Box at="stack" d={10} x={780} y={320} w={1040} c={C.gold} s={29} from="right">An overflow faults before it corrupts anything. That is why a Partition declares {m('stack')} as well as {m('ram')}.</Box>
      <Box at="pow" x={780} y={530} w={1040} c={C.blue} k="Powers of two, aligned" s={29} from="right">
        <span style={{fontFamily: MONO, color: C.gold}}>code = 32.KiB(), ram = 32.KiB()</span>
        <T s={27} c={C.dim} style={{marginTop: 8}}>the generator places Partitions largest first</T>
      </Box>
      <Box at="reject" x={780} y={760} w={1040} c={C.red} soft s={29} from="right">A layout that does not fit the chip is rejected at generation time, not discovered at link time.</Box>
    </Fill>
  );
};

export const S0609: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="a known hole in this kind of isolation, and one more rule">Direct memory access, and validation</H>
    <Flow s={27} nodes={[
      {id: 'p', x: 100, y: 550, w: 380, h: 130, t: 'DMA peripheral', sub: 'writes memory on its own', c: C.amber, at: 'dma'},
      {id: 'r', x: 100, y: 330, w: 380, h: 110, t: 'memory', c: C.slate, at: 'dma'},
      {id: 't', x: 600, y: 320, w: 340, h: 130, t: 'Task', sub: 'registers read-only', c: C.blue, at: 'ro'},
      {id: 'k', x: 600, y: 540, w: 340, h: 150, t: 'Kernel service', sub: "checks the buffer is in the Partition's own RAM", c: C.green, at: 'svc', subS: 21},
    ]} edges={[
      {a: 'p', b: 'r', at: 'dma', c: C.red, dash: true, label: 'bypasses the protection unit', lx: 0, ly: 0},
      {a: 't', b: 'k', at: 'svc', label: 'asks', as: 'b', bs: 't', lx: 50, ly: 0}, {a: 'k', b: 'p', at: 'svc', d: 10, label: 'pointer, length', c: C.green, ly: -40},
    ]} />
    <div style={{position: 'absolute', left: 1000, top: 300, width: 3, height: 620, background: rgba(C.line, 0.8)}} />
    <Flow s={28} nodes={[
      {id: 'lo', x: 1060, y: 330, w: 320, h: 130, t: 'Sender', sub: 'lower level', c: C.slate, at: 'val'},
      {id: 'hi', x: 1500, y: 330, w: 320, h: 130, t: 'Receiver', sub: 'higher level', c: C.gold, at: 'val'},
    ]} edges={[{a: 'lo', b: 'hi', at: 'val', label: 'message'}]} />
    <Box at="val" d={10} x={1060} y={520} w={760} c={C.gold} s={28}>The receiver must declare a <b style={{color: C.gold}}>validation function</b>.</Box>
    <Box at="fault" x={1060} y={670} w={760} c={C.red} soft s={28}>A message that fails it is a fault of the <b>sender</b>.<T s={25} c={C.dim} style={{marginTop: 8}}>The more trusted side never has to trust the less trusted side's data.</T></Box>
    <In at="ro" x={100} y={760} w={840}><T s={25} w={600} c={C.dim}>such peripherals are mapped read-only to their Partition</T></In>
  </Fill>
);

// ================================================================ 7 Messages and Protocols
export const S0701: React.FC = () => {
  const S = useS();
  const sent = S.on('send') ? Math.min(3, Math.floor((S.f - S.at('send')) / 14) + 1) : 0;
  const got = S.on('recv') ? Math.min(2, Math.floor((S.f - S.at('recv')) / 16) + 1) : 0;
  return (
    <Fill>
      <H color={C.teal} sub="how Tasks in different Partitions talk">Endpoints</H>
      <Flow s={30} nodes={[
        {id: 's', x: 100, y: 330, w: 360, h: 170, t: 'Sender Task', sub: 'Partition 1', c: C.blue},
        {id: 'r', x: 1460, y: 330, w: 360, h: 170, t: 'Receiver Task', sub: 'Partition 2', c: C.violet},
      ]} />
      <In at="ep" x={600} y={300} w={720} h={230} from="pop">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.08), padding: '14px 22px'}}>
          <T s={24} w={800} c={C.teal} style={{letterSpacing: 2}}>ENDPOINT · STORAGE IN KERNEL RAM</T>
          <div style={{display: 'flex', gap: 14, marginTop: 20}}>
            {[0, 1, 2, 3].map(i => { const full = i < sent - got; return <div key={i} style={{flex: 1, height: 110, borderRadius: 14, border: `3px solid ${rgba(C.teal, 0.8)}`, background: full ? rgba(C.teal, 0.75) : 'transparent'}} />; })}
          </div>
        </div>
      </In>
      <Svg><Arrow x1={466} y1={415} x2={594} y2={415} at="send" /><Arrow x1={1326} y1={415} x2={1454} y2={415} at="recv" /></Svg>
      <In at="send" x={100} y={560} w={600}><T s={27} w={700} c={C.blue}>send: copies in, never waits</T><T s={24} c={C.dim}>full ⇒ an error; the Job decides</T></In>
      <In at="recv" x={1220} y={560} w={600}><T s={27} w={700} c={C.violet} style={{textAlign: 'right'}}>receive: copies the oldest out</T><T s={24} c={C.dim} style={{textAlign: 'right'}}>nothing there ⇒ says so, never waits</T></In>
      <Chips x={100} y={690} at="decl" s={28} c={C.gold} mono items={['capacity', 'payload', {t: 'ops per Job', at: 'ops', c: C.amber}]} />
      <In at="ops" d={8} x={640} y={696} w={1180}><T s={26} c={C.dim}>the Analyzer charges each operation's kernel cost to the Job that performs it</T></In>
      <Box at="plain" x={100} y={780} w={1720} c={C.slate} k="A plain Endpoint carries any Plain type" s={28}>copyable, no pointers, every bit pattern valid: {m('u32')}, arrays, {m('#[repr(C)]')} structs of such fields</Box>
    </Fill>
  );
};

const PING = `protocol Ping {
    rec L {
        choice at a {
            Req(u32): a -> b;
            Rep(u32): b -> a;
            continue L;
        } or {
            Stop(): a -> b;
            end;
        }
    }
}`;
export const S0702: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="a contract about order, written as a global session type">A Protocol</H>
    <Code at="ping" x={100} y={300} w={760} s={30} title="who sends what to whom, in what sequence" code={PING} hl={[{at: 'loop', a: 2, b: 3}, {at: 'req', a: 4, b: 4}, {at: 'rep', a: 5, b: 6}, {at: 'stop', a: 7, b: 9}]} />
    <Seq x={940} y={300} w={880} at="ping" lanes={[{t: 'role a', c: C.blue}, {t: 'role b', c: C.violet}]} step={88} s={28} steps={[
      {a: 0, t: 'a chooses', at: 'loop', note: true}, {a: 0, b: 1, t: 'Req(u32)', at: 'req'}, {a: 1, b: 0, t: 'Rep(u32)', at: 'rep', c: C.violet}, {a: 0, t: 'continue: loop again', at: 'rep', note: true, c: C.dim}, {a: 0, b: 1, t: 'Stop()', at: 'stop', c: C.red}, {a: 1, t: 'end', at: 'stop', c: C.red},
    ]} />
  </Fill>
);

export const S0703: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="one global description, projected onto each role">The Protocol Checker</H>
    <In x={560} y={300} w={800} h={100} from="pop"><Node color={C.violet} s={32} sub="the global type">protocol Ping</Node></In>
    <Svg><Arrow x1={700} y1={406} x2={520} y2={470} at="a" color={C.blue} /><Arrow x1={1220} y1={406} x2={1400} y2={470} at="b" color={C.violet} /></Svg>
    <Box at="a" x={100} y={480} w={840} c={C.blue} k="role a's local view" s={28}>
      <div style={{fontFamily: MONO, fontSize: 23, color: C.gold}}>{'rec L. b!{ Req(u32). b?{ Rep(u32). L }, Stop(). end }'}</div>
      <T s={26} c={C.dim} style={{marginTop: 8}}>send Req, then receive Rep; or send Stop</T>
    </Box>
    <Box at="b" x={980} y={480} w={840} c={C.violet} k="role b's local view" s={28} from="right">
      <div style={{fontFamily: MONO, fontSize: 23, color: C.gold}}>{'rec L. a?{ Req(u32). a!{ Rep(u32). L }, Stop(). end }'}</div>
      <T s={26} c={C.dim} style={{marginTop: 8}}>receive Req, then send Rep; or receive Stop</T>
    </Box>
    <Bul y={700} s={30} gap={10} h={62} color={C.green} items={[
      {at: 'dl', t: 'checks the Protocol cannot reach a state where every role waits'},
      {at: 'buf', t: 'computes the buffer each channel needs'},
      {at: 'cap', t: 'refuses a declared capacity below it', c: C.red},
    ]} />
  </Fill>
);

export const S0704: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="one Rust type per Protocol state; each operation consumes the state and returns the next">A typestate interface</H>
    <Flow s={34} nodes={[
      {id: 's0', x: 140, y: 340, w: 400, h: 190, t: 'S0', sub: <>send_req<br />send_stop</>, c: C.blue, at: 's0', subS: 27},
      {id: 's1', x: 860, y: 340, w: 400, h: 190, t: 'S1', sub: 'try_recv', c: C.teal, at: 's1', subS: 27},
      {id: 's2', x: 140, y: 640, w: 400, h: 110, t: 'S2', sub: 'ended', c: C.slate, at: 's1', d: 10},
    ]} edges={[
      {a: 's0', b: 's1', at: 's1', label: 'send_req', as: 'r', bs: 'l', ly: -34}, {a: 's1', b: 's0', at: 's1', d: 12, label: 'try_recv ⇒ Rep', bend: -70, as: 'b', bs: 'b', c: C.teal, ly: 76},
      {a: 's0', b: 's2', at: 's1', d: 10, label: 'send_stop', c: C.slate, lx: -90},
    ]} />
    <In at="types" x={140} y={296} w={1100}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2}}>ROLE a OF PING</T></In>
    <In at="err" x={620} y={640} w={640} from="pop"><Chip color={C.red} size={27} mono>S0.try_recv()  ✗ compile error</Chip></In>
    <Box at="slot" x={1320} y={300} w={500} h={300} c={C.gold} k="Between Jobs" s={27} from="right">the state value lives in a slot in the Task's context<div style={{fontFamily: MONO, fontSize: 26, color: C.gold, marginTop: 12}}>take → step → store</div></Box>
    <Box at="viol" x={1320} y={630} w={500} h={200} c={C.red} soft k="Run-time Protocol violation" s={25} from="right">forgetting to store it, or an unexpected message: logged by the kernel</Box>
    <Foot at="eff" y={870} s={30}>No wrong message at the wrong time; and the right ones, the checker has shown, never deadlock.</Foot>
  </Fill>
);

export const S0705: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="the same machinery, with more roles">Chains and gates</H>
    <Flow s={30} nodes={[
      {id: 'a', x: 140, y: 400, w: 260, h: 110, t: 'Task', c: C.blue, at: 'chain'}, {id: 'b', x: 600, y: 400, w: 260, h: 110, t: 'Task', c: C.blue, at: 'chain'},
      {id: 'g1', x: 1060, y: 380, w: 300, h: 110, t: 'role on X', sub: 'receives', c: C.teal, at: 'after'}, {id: 'g2', x: 1060, y: 600, w: 300, h: 110, t: 'role on Y', sub: 'after = X', c: C.violet, at: 'after'},
    ]} edges={[{a: 'a', b: 'b', at: 'chain', label: 'Endpoint'}, {a: 'g1', b: 'g2', at: 'after', label: 'opens the gate', lx: 120, c: C.gold}]} />
    <Svg><Arrow x1={140} y1={560} x2={860} y2={560} at="chain" d={10} color={C.red} head={false} /><Arrow x1={860} y1={560} x2={140} y2={560} at="chain" d={10} color={C.red} head={false} /></Svg>
    <In at="chain" d={12} x={140} y={580} w={720}><T s={28} w={700} c={C.red} center>one end-to-end deadline</T></In>
    <Box at="chain" x={100} y={700} w={800} c={C.red} k="chain" s={28}>an end-to-end deadline across several Tasks and Endpoints</Box>
    <Box at="after" x={1000} y={760} w={820} c={C.violet} k="after = <endpoint>" s={28} from="right">a role's operations are gated, within a Job, on another role's receive</Box>
  </Fill>
);
