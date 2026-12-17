import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill} from '../kit';
import {Tbl, Flow, Code, Bul, Gantt, Foot, Box, Chips, m, hi} from '../lib';

// ================================================================ 0 Hook
export const S0001: React.FC = () => (
  <Fill>
    <In x={100} y={110} w={1720}><T s={58} w={800}>Every 10 ms: read the wheel sensor, decide.</T></In>
    <Gantt x={100} y={250} w={1640} t0={0} t1={40} lw={250} rowH={130} ticks={[0, 10, 20, 30, 40]}
      rows={[{t: 'brake control', sub: 'one piece of work', c: C.blue}]}
      bars={[{row: 0, a: 0, b: 30, at: 'late', c: C.red, t: 'answer arrives at 30 ms', dur: 40}]}
      marks={[{row: 0, t: 0, kind: 'rel', label: 'sensor read'}, {row: 0, t: 10, kind: 'dl', label: 'needed by', c: C.gold}]} />
    <In at="right" x={420} y={480} from="pop"><Chip color={C.green} size={38}>value: correct ✓</Chip></In>
    <In at="fail" x={860} y={480} from="pop"><Chip color={C.red} size={38} solid>result: failure — the wheel has locked</Chip></In>
    <In at="q" x={100} y={590} w={1720}><T s={48} w={800} center>How do you show, <span style={{color: C.gold}}>before it runs</span>, that an answer can never be late?</T></In>
    {[['declare', 'everything up front', C.blue, 'decl'], ['check', 'the binary that comes out', C.teal, 'check'], ['measure', 'it on real hardware', C.gold, 'measure'], ['prove', 'the rest', C.green, 'prove']].map(([a, b, c, cue], i) => (
      <In key={a} at={cue} x={100 + i * 440} y={760} w={400} h={170} from="pop">
        <Card color={c} pad="18px 24px"><T s={46} w={800} c={c}>{a}</T><T s={28} w={500} c={C.dim} style={{marginTop: 6}}>{b}</T></Card>
      </In>
    ))}
    <Svg>{[0, 1, 2].map(i => <Arrow key={i} x1={506 + i * 440} y1={845} x2={534 + i * 440} y2={845} at={['check', 'measure', 'prove'][i]} color={C.dim} w={5} />)}</Svg>
  </Fill>
);

export const S0002: React.FC = () => {
  const S = useS();
  const p = S.sp('title', 0, {damping: 13});
  return (
    <Fill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{textAlign: 'center', transform: `scale(${0.86 + 0.14 * p})`, opacity: Math.min(1, p * 1.5)}}>
        <T s={44} w={700} c={C.dim} style={{letterSpacing: 10, textTransform: 'uppercase'}}>Inside</T>
        <T s={190} w={800} lh={1.02}><span style={{color: C.amber}}>Iron</span>Oxide</T>
      </div>
      <In at="sub" x={0} y={700} w={1920}><T s={50} w={600} c={C.text} center>Every part, from one declaration to a <span style={{color: C.green, fontWeight: 800}}>deadline that holds</span></T></In>
      <Chips x={100} y={820} center at="sub" d={14} step={5} s={30} items={[{t: 'declare', c: C.blue}, {t: 'check', c: C.teal}, {t: 'measure', c: C.gold}, {t: 'prove', c: C.green}]} />
    </Fill>
  );
};

// ================================================================ 1 Software that must not be late
export const S0101: React.FC = () => {
  const S = useS();
  const pins = S.ease('chip', 20);
  const blk = (cue: string, x: number, y: number, w: number, h: number, t: string, sub: string, c: string) => (
    <In at={cue} x={x} y={y} w={w} h={h} from="pop"><Node color={c} s={32} sub={sub} subS={22}>{t}</Node></In>
  );
  return (
    <Fill>
      <H sub="a small computer on one chip">A microcontroller</H>
      <Svg>
        {S.on('chip') ? <rect x={150} y={330} width={720} height={500} rx={34} fill={rgba(C.slate, 0.07)} stroke={rgba(C.slate, 0.8)} strokeWidth={4} opacity={pins} /> : null}
        {S.on('chip') ? Array.from({length: 12}, (_, i) => (
          <g key={i} opacity={pins}>
            <rect x={196 + i * 54} y={330 - 26 * pins} width={18} height={26} fill={C.slate} />
            <rect x={196 + i * 54} y={830} width={18} height={26 * pins} fill={C.slate} />
          </g>
        )) : null}
      </Svg>
      {blk('core', 190, 370, 300, 200, 'Processor core', 'Cortex-M4', C.blue)}
      {blk('flash', 530, 370, 300, 95, 'Flash', 'the program', C.violet)}
      {blk('ram', 530, 475, 300, 95, 'RAM', 'the data', C.teal)}
      {blk('periph', 190, 600, 640, 190, 'Peripherals', 'timers · serial ports · analogue converters · pin controllers', C.gold)}
      <Box at="m4" x={960} y={330} w={860} c={C.blue} k="The Cortex-M4 IronOxide targets" s={32}>
        tens of megahertz<br />no cache<br />no operating system of its own<br />a few hundred kilobytes of memory
      </Box>
      <In at="where" x={960} y={626} w={860}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Where chips like it sit</T></In>
      <Chips x={960} y={672} w={860} at="where" d={4} c={C.amber} s={27} items={['pacemakers', 'insulin pumps', 'car brake controllers', 'aircraft actuators', 'industrial robots', 'railway signalling']} />
    </Fill>
  );
};

export const S0102: React.FC = () => (
  <Fill>
    <H color={C.red}>Two ways to fail</H>
    <In at="wrong" x={100} y={320} w={820} h={300} from="left">
      <Card color={C.red}><T s={26} w={800} c={C.red} style={{letterSpacing: 2}}>1</T><T s={50} w={800} lh={1.15}>The wrong value</T><T s={32} c={C.dim} style={{marginTop: 14}}>the failure every programmer knows</T></Card>
    </In>
    <In at="latev" x={1000} y={320} w={820} h={300} from="right">
      <Card color={C.amber}><T s={26} w={800} c={C.amber} style={{letterSpacing: 2}}>2</T><T s={50} w={800} lh={1.15}>The right value, too late</T><T s={32} c={C.dim} style={{marginTop: 14}}>30 ms late: the wheel has already locked</T></Card>
    </In>
    <In at="hard" x={100} y={690} w={1720} h={230}>
      <Card color={C.gold} soft pad="26px 34px">
        <T s={54} w={800} c={C.gold}>Hard real-time</T>
        <In at="dl" x={34} y={104} w={1650}><T s={38} w={600}>Each piece of work has a deadline. Missing it is a <span style={{color: C.red, fontWeight: 800}}>failure</span>, not a slowdown.</T></In>
      </Card>
    </In>
  </Fill>
);

export const S0103: React.FC = () => {
  const S = useS();
  const sweep = S.on('inter') ? 0.5 + 0.5 * Math.sin((S.f - S.at('inter')) / 9) : 0;
  const N = 34;
  return (
    <Fill>
      <H sub="the first thing that makes it hard">Nobody can test their way to confidence</H>
      <In at="inter" x={100} y={316} w={900}><T s={26} w={700} c={C.dim}>one activity, instruction by instruction</T></In>
      <Svg>
        {S.on('inter') ? Array.from({length: N}, (_, i) => <rect key={i} x={100 + i * 26} y={362} width={20} height={50} rx={5} fill={rgba(C.blue, 0.6)} opacity={S.lin('inter', 10)} />) : null}
        {S.on('inter') ? (
          <g transform={`translate(${112 + sweep * (N - 1) * 26},0)`}>
            <line x1={0} y1={520} x2={0} y2={426} stroke={C.amber} strokeWidth={5} />
            <polygon points="0,416 -11,438 11,438" fill={C.amber} />
            <text x={0} y={556} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={26}>an interrupt arrives… exactly when?</text>
          </g>
        ) : null}
        {S.on('week') ? Array.from({length: 40 * 9}, (_, i) => {
          const lit = [3, 47, 88, 131, 190, 222, 301, 340].includes(i);
          return <circle key={i} cx={1090 + (i % 40) * 18.5} cy={330 + Math.floor(i / 40) * 22} r={6} fill={lit ? C.green : rgba(C.slate, 0.22)} opacity={S.lin('week', 14, (i % 40) * 0.3)} />;
        }) : null}
      </Svg>
      <In at="week" d={10} x={1080} y={534} w={740}><T s={26} w={600} c={C.dim}>a week of testing: a <span style={{color: C.green, fontWeight: 800}}>tiny fraction</span> of the interleavings</T></In>
      <In at="std" x={100} y={640} w={760}>
        <T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12}}>Certification standards ask for analysis</T>
        <div style={{display: 'flex', gap: 16}}><Chip color={C.blue} size={32} mono>DO-178C</Chip><T s={30} c={C.dim} style={{paddingTop: 8}}>aircraft</T></div>
        <div style={{display: 'flex', gap: 16, marginTop: 14}}><Chip color={C.blue} size={32} mono>IEC 62304</Chip><T s={30} c={C.dim} style={{paddingTop: 8}}>medical devices</T></div>
      </In>
      <Box at="arg" x={900} y={640} w={920} c={C.gold} k="Analysis" s={36} from="right">
        A written argument, with evidence, that the <span style={{color: C.gold, fontWeight: 800}}>worst case</span> still meets every deadline.
        <T s={28} w={500} c={C.dim} style={{marginTop: 10}}>The worst case, not the typical one.</T>
      </Box>
    </Fill>
  );
};

export const S0104: React.FC = () => {
  const S = useS();
  const L = ['A', 'B', 'C', 'D', 'E'];
  return (
    <Fill>
      <H sub="the second thing that makes it hard">One chip, work of different importance</H>
      <In at="two" x={100} y={320} w={390} h={130} from="left"><Node color={C.red} s={34} sub="must not have bugs">brake logic</Node></In>
      <In at="two" d={6} x={520} y={320} w={390} h={130} from="left"><Node color={C.slate} s={34} sub="is allowed some">diagnostic logger</Node></In>
      <In at="levels" x={100} y={500} w={820}><T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Criticality levels</T></In>
      {L.map((l, i) => {
        const c = [C.red, C.amber, C.gold, C.teal, C.slate][i];
        const h = 60 + (4 - i) * 46 * S.ease('cost', 24, i * 2);
        return (
          <In key={l} at="levels" d={i * 4} x={100 + i * 164} y={560} w={150} h={300} from="pop">
            <div style={{position: 'absolute', left: 0, bottom: 0, width: 150, height: h, borderRadius: 16, background: rgba(c, 0.25), border: `3px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 4}}>
              <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: c}}>{l}</span>
            </div>
          </In>
        );
      })}
      <In at="levels" d={10} x={100} y={872} w={400}><T s={24} w={600} c={C.red}>failure is catastrophic</T></In>
      <In at="levels" d={14} x={640} y={872} w={280}><T s={24} w={600} c={C.slate} style={{textAlign: 'right'}}>no safety effect</T></In>
      <In at="cost" x={520} y={500} w={400}><T s={24} w={700} c={C.gold} style={{textAlign: 'right'}}>cost of development ↑</T></In>
      <Box at="rp" x={1010} y={320} w={810} c={C.green} k="Robust partitioning" s={32} from="right">
        Prove that low-level code <span style={{color: C.green, fontWeight: 800}}>cannot disturb</span> high-level code, then spend the expensive effort only where it counts.
      </Box>
      <In at="sp" x={1010} y={590} w={390} h={270} from="up"><Card color={C.blue}><T s={40} w={800} c={C.blue}>Spatial</T><T s={30} w={500} style={{marginTop: 10}}>memory and peripherals</T></Card></In>
      <In at="tp" x={1430} y={590} w={390} h={270} from="up"><Card color={C.gold}><T s={40} w={800} c={C.gold}>Temporal</T><T s={30} w={500} style={{marginTop: 10}}>processor time</T></Card></In>
    </Fill>
  );
};

export const S0105: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="what it is, and what it is for">IronOxide</H>
    <Flow s={36} nodes={[
      {id: 'k', x: 100, y: 330, w: 480, h: 150, t: 'A kernel', sub: 'runs on the chip', c: C.blue, at: 'k'},
      {id: 'g', x: 100, y: 510, w: 480, h: 150, t: 'Code generators', sub: 'run at build time', c: C.teal, at: 'g'},
      {id: 'v', x: 100, y: 690, w: 480, h: 150, t: 'A verification toolchain', sub: 'checks, measures, proves', c: C.green, at: 'v'},
      {id: 'r', x: 900, y: 360, w: 840, h: 190, t: 'This kind of software, written in Rust', c: C.amber, at: 'purpose', s: 38},
      {id: 'e', x: 900, y: 610, w: 840, h: 200, t: 'The evidence', sub: 'it meets its deadlines and keeps its Partitions apart', c: C.gold, at: 'purpose', d: 14, s: 38, subS: 28},
    ]} edges={[
      {a: 'k', b: 'r', at: 'purpose', as: 'r', bs: 'l'}, {a: 'g', b: 'r', at: 'purpose', d: 3, as: 'r', bs: 'l'}, {a: 'v', b: 'e', at: 'purpose', d: 16, as: 'r', bs: 'l'},
    ]} />
    <In at="rsk" x={100} y={890} w={1720}><T s={34} w={600} c={C.dim} center>every crate name starts with {m('rsk', C.amber)}: {m('rsk-logic')} · {m('rsk-kernel')} · {m('rsk-gen')} · {m('rsk-analyzer')} …</T></In>
  </Fill>
);

// ================================================================ 2 Restrict the model
export const S0201: React.FC = () => (
  <Fill>
    <H color={C.red} sub="what a general-purpose operating system gives you">Ordinary concurrency does not fit</H>
    <Chips x={100} y={300} s={23} c={C.slate} step={5} items={['threads created at any time', 'mutexes a thread can block on', 'condition variables', 'unbounded queues', 'timers you can set and cancel']} />
    <In at="conv" x={1330} y={136} w={500}><Chip color={C.red} size={30} solid>convenient — and unanalysable</Chip></In>
    <Tbl y={376} cols={[5, 9]} s={26} l={2} color={C.red} head={['The question a safety argument asks', 'The answer in this model']} rows={[
      {at: 'q1', l: 3, c: ['How long can a high-priority thread wait for a mutex?', <>As long as the holder takes, plus any middle-priority thread that runs in between: <b style={{color: C.red}}>priority inversion</b>. It stalled the Mars Pathfinder lander in 1997 until a watchdog reset it.</>]},
      {at: 'q2', c: ['Can two threads deadlock?', 'If each can take two locks in either order, yes.']},
      {at: 'q3', c: ['How much memory will the queue need?', 'Unknown, so it is allocated at run time, and allocation can fail.']},
      {at: 'q4', c: ['How many threads exist?', 'Any number, so the worst-case schedule cannot be computed in advance.']},
    ]} />
  </Fill>
);

export const S0202: React.FC = () => (
  <Fill>
    <H sub="the real-time community's answer, from the 1980s and 1990s">Not a cleverer scheduler</H>
    <Flow s={34} nodes={[
      {id: 'all', x: 100, y: 360, w: 420, h: 250, t: 'All programs', sub: 'threads, mutexes, queues…', c: C.slate, soft: true},
      {id: 'res', x: 700, y: 395, w: 420, h: 180, t: 'The programs that remain', c: C.blue, at: 'restrict'},
      {id: 'mod', x: 1300, y: 330, w: 520, h: 140, t: 'A mathematical model', c: C.gold, at: 'restrict', d: 12},
      {id: 'prf', x: 1300, y: 510, w: 520, h: 140, t: 'Proofs about the model', c: C.green, at: 'prove'},
    ]} edges={[
      {a: 'all', b: 'res', at: 'restrict', label: 'restrict the model'}, {a: 'res', b: 'mod', at: 'restrict', d: 12}, {a: 'mod', b: 'prf', at: 'prove'},
    ]} />
    <Box at="fp" x={100} y={700} w={1040} c={C.blue} k="The model" s={36}>Fixed-priority preemptive scheduling<br />with ceiling-based locking</Box>
    <Box at="arith" x={1190} y={700} w={630} c={C.green} k="The payoff" s={32} from="right">A few lines of arithmetic, and the arithmetic has been proven sound.</Box>
  </Fill>
);

export const S0203: React.FC = () => (
  <Fill>
    <H color={C.violet} sub="Ravenscar, Yorkshire, 1997: a subset of Ada's concurrency that fits the model">The Ravenscar profile</H>
    <Tbl y={292} cols={[10, 7, 9]} s={27} l={2} color={C.violet} gap={6} head={['Restriction', 'What it removes', 'What it buys']} rows={[
      {at: 'r1', c: ['All tasks declared at the top level; never created or destroyed', 'Dynamic task creation', 'A finite, known set to analyse; no allocation']},
      {at: 'r2', l: 1, c: ['Each task has one fixed priority', 'Priority changes at run time', 'A fixed schedule to analyse']},
      {at: 'r3', c: ['A task is a loop with exactly one point where it waits', 'Waiting mid-work, timeouts, waiting for several things', 'Each iteration runs to completion: one execution time']},
      {at: 'r4', c: ['Shared data only through protected objects with ceiling locking', 'Mutexes a task can block on', 'Bounded blocking, no deadlock, no priority inversion']},
      {at: 'r5', l: 1, c: ['No task waits inside a protected operation', 'Blocking while holding a lock', 'The same']},
      {at: 'r6', l: 1, c: ['Delays are to absolute instants, never relative', '"Sleep for 10 ms", which drifts', 'Periodic work that stays on its grid']},
      {at: 'r7', l: 1, c: ['Every queue has length one; no dynamic memory', 'Unbounded buffers', 'Memory known at build time']},
    ]} />
  </Fill>
);

export const S0204: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="Ravenscar, carried to Rust on the Cortex-M4">What IronOxide adds</H>
    <Chips x={100} y={292} s={25} c={C.violet} step={5} items={['checked by response-time analysis', 'SPARK: proved free of run-time errors', 'satellites · avionics · railways']} />
    {[
      ['a1', C.blue, '1 · Spatial partitioning', <>Every Task body runs <b>unprivileged</b>, behind a memory protection unit that confines it to its own Partition.<T s={28} c={C.dim} style={{marginTop: 16}}>A wild pointer in the logger faults the logger.</T></>],
      ['a2', C.gold, '2 · Temporal partitioning', <>The kernel measures each Job and stops or records one that exceeds its <b>Budget</b>. It enforces a minimum spacing on interrupt-driven Tasks.<T s={28} c={C.dim} style={{marginTop: 16}}>A chattering sensor line cannot flood the processor.</T></>],
      ['a3', C.green, '3 · Generated configuration and proof', <>One declaration feeds a generator. Independent checkers recompute what it derived and compare with the binary.<T s={28} c={C.dim} style={{marginTop: 16}}>Proven: the kernel's logic (Verus), Task bodies (Creusot), the analyser's arithmetic.</T></>],
    ].map(([cue, c, k, body]: any, i) => (
      <Box key={cue} at={cue} x={100 + i * 584} y={372} w={552} h={540} c={c} s={32} pad="22px 26px"><T s={32} w={800} c={c} style={{marginBottom: 14}}>{k}</T>{body}</Box>
    ))}
  </Fill>
);

export const S0205: React.FC = () => (
  <Fill>
    <H sub="the closest existing Rust project, and the rule list">RTIC, and the Profile</H>
    <In x={100} y={310} w={380} h={110} from="left"><Node color={C.slate} s={40}>RTIC</Node></In>
    <In at="keep" x={100} y={470} w={380} h={110} from="left"><Node color={C.amber} s={40}>IronOxide</Node></In>
    <Box x={520} y={310} w={420} h={270} c={C.slate} soft k="Shared mechanism" s={27} d={8}>the interrupt controller as the scheduler<br />ceiling locking through priority masking</Box>
    <In at="keep" d={6} x={100} y={620} w={840}><T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>What IronOxide changes</T></In>
    <Bul x={100} y={664} w={840} s={29} gap={10} color={C.amber} items={[
      {at: 'c1', t: 'the privilege model'}, {at: 'c2', t: "the kernel's position above every ceiling"}, {at: 'c3', t: 'the generated and checked configuration'},
    ]} />
    <Box at="profile" x={1010} y={310} w={810} h={400} c={C.violet} k="The Profile" s={30} from="right">
      <T s={52} w={800} mono c={C.violet}>PR-01 … PR-36</T>
      <T s={25} w={500} c={C.dim} style={{marginBottom: 14}}>plus PR-37 to PR-39, reserved</T>
      each rule is recorded with:
      <Chips x={24} y={262} w={770} at="profile" d={10} s={25} c={C.violet} items={['the guarantee it supports', 'how it is enforced', 'its Ada counterpart']} />
    </Box>
    <Code at="err" x={1010} y={750} w={810} s={23} term code={`error: [PR-03] a Task declares exactly one Priority\n  --> decl/src/lib.rs`} />
  </Fill>
);

// ================================================================ 3 Tasks, Jobs, Releases
export const S0301: React.FC = () => (
  <Fill>
    <H sub="four words carry the whole system">Task, Job, Release, Partition</H>
    <Box at="task" x={100} y={300} w={840} h={330} c={C.blue} s={28} pad="18px 26px">
      <T s={44} w={800} c={C.blue}>Task</T>
      <T s={28} w={600} style={{marginTop: 4}}>a recurring activity: a name, a priority, a body (a function)</T>
      <In at="notthread" x={26} y={150} w={790}><T s={25} w={600} c={C.red}>not a thread:</T><T s={25} w={500} c={C.dim}>no stack of its own between runs · no loop you write · no state the kernel keeps beyond “when is it next due”</T></In>
    </Box>
    <Box at="job" x={980} y={300} w={840} h={330} c={C.teal} s={28} pad="18px 26px" from="right">
      <T s={44} w={800} c={C.teal}>Job</T>
      <T s={28} w={600} style={{marginTop: 4}}>one execution of the body, first statement to return</T>
      <T s={25} w={500} c={C.dim} style={{marginTop: 14}}>cannot pause, wait for a message, or sleep<br />the single wait point is the return</T>
    </Box>
    <Box at="release" x={100} y={660} w={840} h={250} c={C.gold} s={28} pad="18px 26px">
      <T s={44} w={800} c={C.gold}>Release</T>
      <T s={28} w={600} style={{marginTop: 4}}>the instant a Job becomes eligible to run</T>
    </Box>
    <Box at="partition" x={980} y={660} w={840} h={250} c={C.violet} s={28} pad="18px 26px" from="right">
      <T s={44} w={800} c={C.violet}>Partition</T>
      <T s={28} w={600} style={{marginTop: 4}}>a group of Tasks with its own memory and its own fault policy</T>
    </Box>
  </Fill>
);

export const S0302: React.FC = () => (
  <Fill>
    <H sub="where Releases come from is the Task's kind">Periodic and sporadic</H>
    <Gantt at="per" x={100} y={330} w={1640} t0={0} t1={44} lw={230} rowH={120} ticks={[]}
      rows={[{t: 'periodic', sub: 'released by the clock', c: C.blue}]}
      bars={[{row: 0, a: 4, b: 7, at: 'per', d: 10}, {row: 0, a: 14, b: 22, at: 'abs', c: C.amber, t: 'runs late'}, {row: 0, a: 24, b: 27, at: 'abs', d: 20}, {row: 0, a: 34, b: 37, at: 'abs', d: 26}]}
      marks={[4, 14, 24, 34].map((t, i) => ({row: 0, t, kind: 'rel' as const, at: 'per', d: i * 4, label: ['offset', '+ period', '+ 2 · period', '+ 3 · period'][i]}))} />
    <In at="abs" x={1010} y={300} w={810}><T s={27} w={700} c={C.amber} style={{textAlign: 'right'}}>absolute instants: the next Release stays on its grid — no drift</T></In>
    <Gantt at="spor" x={100} y={540} w={1640} t0={0} t1={44} lw={230} rowH={130} ticks={[]}
      rows={[{t: 'sporadic', sub: 'released by an event', c: C.teal}]}
      bars={[{row: 0, a: 5, b: 15, at: 'mit', ghost: true, c: C.gold, t: 'MIT'}, {row: 0, a: 5, b: 7, at: 'spor', d: 8, c: C.teal}, {row: 0, a: 24, b: 34, at: 'mit', d: 8, ghost: true, c: C.gold, t: 'MIT'}, {row: 0, a: 24, b: 26, at: 'spor', d: 14, c: C.teal}, {row: 0, a: 34, b: 36, at: 'enf', d: 10, c: C.teal}]}
      marks={[{row: 0, t: 5, kind: 'rel', at: 'spor', label: 'event'}, {row: 0, t: 24, kind: 'rel', at: 'spor', d: 6, label: 'event'}, {row: 0, t: 29, kind: 'rel', at: 'enf', c: C.red, label: 'too early: deferred'}]} />
    <Chips x={330} y={700} at="spor" d={10} s={24} c={C.teal} items={['a peripheral interrupt: timer, pin edge, transfer complete', 'or a Signal another Task raises']} />
    <Box at="mit" x={100} y={780} w={840} c={C.gold} k="Minimum inter-arrival time (MIT)" s={28}>two Releases are never closer than this</Box>
    <Box at="enf" x={980} y={780} w={840} c={C.green} k="Enforced by the kernel" s={28} from="right">early events are deferred or discarded, so the promise is safe to analyse against</Box>
  </Fill>
);

export const S0303: React.FC = () => (
  <Fill>
    <H sub="carried by every Task">Deadline, Budget, priority</H>
    <Box at="dl" x={100} y={300} w={552} h={280} c={C.red} s={26} pad="16px 22px"><T s={38} w={800} c={C.red}>Deadline</T>relative to the Release: the Job must have finished by then<T s={23} c={C.dim} style={{marginTop: 8}}>at most the period or MIT, so at most one Job of a Task is ever in flight</T></Box>
    <Box at="bud" x={684} y={300} w={552} h={280} c={C.gold} s={26} pad="16px 22px"><T s={38} w={800} c={C.gold}>Budget</T>the longest the body may execute: a time or a cycle count<T s={23} c={C.dim} style={{marginTop: 8}}>≥ the measured worst-case execution time; used by the analyser and enforced by the kernel</T></Box>
    <Box at="pri" x={1268} y={300} w={552} h={280} c={C.blue} s={26} pad="16px 22px"><T s={38} w={800} c={C.blue}>Priority</T>1 to 7, 7 the most urgent<T s={23} c={C.dim} style={{marginTop: 8}}>fixed at build time</T></Box>
    <Gantt at="pic" x={100} y={650} w={1640} t0={0} t1={40} lw={250} rowH={150} ticks={[0, 10, 20, 30, 40]}
      rows={[{t: 'one Task', sub: 'period 10 · deadline 10', c: C.blue}]}
      bars={[0, 10, 20, 30].map((t, i) => ({row: 0, a: t, b: t + 3, at: 'pic', d: 8 + i * 8, t: '3 ms'}))}
      marks={[...[0, 10, 20, 30].map((t, i) => ({row: 0, t, kind: 'rel' as const, at: 'pic', d: i * 8, label: 'R'})), ...[10, 20, 30, 40].map((t, i) => ({row: 0, t: t - 0.25, kind: 'dl' as const, at: 'pic', d: 12 + i * 8, label: 'D'}))]} />
  </Fill>
);
