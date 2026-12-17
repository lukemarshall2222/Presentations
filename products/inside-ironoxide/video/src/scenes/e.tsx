import React from 'react';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill} from '../kit';
import {Tbl, Flow, Bul, Foot, Box, Chips, IO, m} from '../lib';

const no = (t: React.ReactNode) => <span style={{color: C.red}}>{t}</span>;

// ================================================================ 12 Declaration to binary
export const S1201: React.FC = () => {
  const S = useS();
  const bus = S.on('check') ? S.lin('check', 16) : 0;
  const bus2 = S.on('an') ? S.lin('an', 16) : 0;
  return (
    <Fill>
      <H sub="everything about an Application is fixed before it runs">From one declaration to evidence</H>
      <Flow s={27} ls={20} nodes={[
        {id: 'cr', x: 800, y: 290, w: 320, h: 96, t: 'Partition crates', sub: 'the Task bodies', c: C.violet, at: 'build'},
        {id: 'd', x: 100, y: 440, w: 260, h: 110, t: 'Declaration', sub: 'the single source', c: C.gold, at: 'decl'},
        {id: 'g', x: 440, y: 440, w: 260, h: 110, t: 'Generator', sub: 'code + linker script', c: C.blue, at: 'gen', subS: 19},
        {id: 'b', x: 800, y: 440, w: 320, h: 110, t: 'Compiler and linker', c: C.slate, at: 'build'},
        {id: 'e', x: 1200, y: 440, w: 260, h: 110, t: 'Linked binary', c: C.teal, at: 'elf'},
        {id: 'r', x: 1560, y: 440, w: 260, h: 110, t: 'Hardware rig', sub: 'measures the binary', c: C.amber, at: 'rig', subS: 19},
        {id: 'c', x: 1200, y: 670, w: 260, h: 110, t: 'Build checks', c: C.green, at: 'check'},
        {id: 'a', x: 1560, y: 670, w: 260, h: 110, t: 'Analyzer', c: C.green, at: 'an'},
        {id: 'ev', x: 1200, y: 880, w: 620, h: 100, t: 'Evidence store', sub: 'checks · analysis · measurements', c: C.gold, at: 'ev'},
      ]} edges={[
        {a: 'd', b: 'g', at: 'gen'}, {a: 'g', b: 'b', at: 'build'}, {a: 'cr', b: 'b', at: 'build', as: 'b', bs: 't', c: C.violet}, {a: 'b', b: 'e', at: 'elf'},
        {a: 'e', b: 'c', at: 'check', as: 'b', bs: 't', ao: 60, bo: 60}, {a: 'e', b: 'r', at: 'rig'}, {a: 'r', b: 'a', at: 'an', as: 'b', bs: 't', ao: 60, bo: 60, label: 'timing', lx: 60, ly: -20, c: C.amber},
        {a: 'c', b: 'ev', at: 'ev', as: 'b', bs: 't', bo: -180, c: C.gold}, {a: 'a', b: 'ev', at: 'ev', as: 'b', bs: 't', bo: 180, c: C.gold},
      ]} />
      <Svg>
        {bus > 0 ? <g opacity={bus}>
          <path d={`M570,556 L570,610 L1270,610 L1270,656`} fill="none" stroke={C.blue} strokeWidth={3.5} strokeDasharray="10 8" />
          <polygon points="1270,668 1260,650 1280,650" fill={C.blue} />
          <rect x={720} y={592} width={300} height={36} rx={8} fill={C.bg} />
          <text x={870} y={618} textAnchor="middle" fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={22}>the Generator's Task Model</text>
        </g> : null}
        {bus2 > 0 ? <g opacity={bus2}>
          <path d={`M1270,610 L1630,610 L1630,656`} fill="none" stroke={C.blue} strokeWidth={3.5} strokeDasharray="10 8" />
          <polygon points="1630,668 1620,650 1640,650" fill={C.blue} />
        </g> : null}
      </Svg>
      <In at="ev" d={20} x={100} y={760} w={1000}><T s={40} w={800} c={C.gold}>Nothing downstream is written by hand twice.</T></In>
    </Fill>
  );
};

export const S1202: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="the one place an engineer states the system's structure">The declaration</H>
    <Chips x={100} y={320} at="items" s={34} c={C.gold} step={9} gap={18} items={['Partitions', 'Tasks: kinds and timing', 'Resources', 'Endpoints', 'Signals', 'peripherals', 'fault responses', 'the target board']} />
    <Box at="nothing" x={100} y={560} w={840} h={300} c={C.slate} k="By itself" s={31}>it does nothing. It is the Generator's input: source text, in a crate of its own.</Box>
    <Box at="derived" x={980} y={560} w={840} h={300} c={C.green} k="Downstream" s={31} from="right">everything is derived from it, and nothing in it is repeated by hand elsewhere</Box>
  </Fill>
);

export const S1203: React.FC = () => (
  <Fill>
    <H color={C.blue} sub={<>a host tool that runs at build time · {m('rsk-gen', C.dim)}</>}>The Generator</H>
    <Flow s={29} ls={20} nodes={[
      {id: 'd', x: 100, y: 330, w: 290, h: 110, t: 'Declaration', c: C.gold},
      {id: 't', x: 100, y: 500, w: 290, h: 150, t: 'Target table', sub: <>memory sizes · interrupt lines<br />peripherals</>, c: C.slate, subS: 19},
      {id: 'v', x: 480, y: 330, w: 370, h: 320, t: '1 · Validate', sub: <>every item in one Partition<br />names<br />priorities<br />bounds</>, c: C.amber, at: 'val', subS: 23},
      {id: 'r', x: 940, y: 330, w: 370, h: 320, t: '2 · Derive', sub: <>Ceilings · the priority map<br />lock-stack depth · capacities<br />timer slots · dispatch vectors<br />region sizes</>, c: C.blue, at: 'der', subS: 22},
      {id: 'l', x: 1400, y: 330, w: 420, h: 320, t: '3 · Lay out memory', sub: <>power-of-two regions<br />largest first</>, c: C.teal, at: 'lay', subS: 23},
      {id: 'o', x: 1400, y: 760, w: 420, h: 130, t: 'One directory of files', sub: 'per configuration', c: C.green, at: 'out'},
      {id: 'x', x: 480, y: 760, w: 370, h: 130, t: 'Refused', sub: 'nothing is written', c: C.red, at: 'refuse'},
    ]} edges={[
      {a: 'd', b: 'v', at: 'val', bo: -100}, {a: 't', b: 'v', at: 'val', bo: 80}, {a: 'v', b: 'r', at: 'der'}, {a: 'r', b: 'l', at: 'lay'}, {a: 'l', b: 'o', at: 'out', as: 'b', bs: 't', c: C.green},
      {a: 'v', b: 'x', at: 'refuse', as: 'b', bs: 't', c: C.red, dash: true, label: 'outside its stated conditions', lx: 200, ly: 0},
    ]} />
    <In at="refuse" d={40} x={940} y={790} w={370}><T s={26} w={600} c={C.dim} center>It keeps nothing<br />between runs.</T></In>
  </Fill>
);

export const S1204: React.FC = () => (
  <Fill>
    <H color={C.blue} sub="and who uses each">What the Generator writes</H>
    <Tbl y={300} cols={[6, 6, 14]} s={26} l={2} gap={12} color={C.blue} head={['Output', 'For', 'Contents']} rows={[
      {at: 'p', color: C.violet, c: ['A file per Partition', "that Partition's crate", 'the only handles a Task can use: its own Resources, Signals, Endpoint roles and transfer channels']},
      {at: 's', color: C.amber, c: ['System manifest', 'the kernel', 'the Task table, Ceilings, Budgets, timer slots, the memory view per Partition, the fault responses, a checksum']},
      {at: 'l', color: C.slate, c: ['Two linker scripts', 'the linker', "one code region and one RAM region per Partition, the kernel's regions, the shared code"]},
      {at: 't', color: C.green, c: ['Task Model', 'the checkers, the Analyzer, the rig', 'everything declared and everything derived, marked which is which']},
      {at: 'sum', color: C.gold, l: 1, c: ['Summary', 'review', 'the configuration in plain text']},
    ]} />
  </Fill>
);

export const S1205: React.FC = () => (
  <Fill>
    <H color={C.green} sub="the configuration, for every tool that does not read Rust">The Task Model</H>
    <In at="ver" x={100} y={310} w={620} h={600} from="left">
      <Card color={C.green} pad="24px 28px">
        <T s={24} w={800} c={C.green} style={{letterSpacing: 3}}>VERSIONED DOCUMENT</T><T s={48} w={800}>Task Model</T>
        <T s={24} c={C.dim} style={{marginTop: 22, marginBottom: 12}}>published schemas, for it and for:</T>
        {['execution-time records', 'kernel timing parameters', 'the analysis report', 'the build manifest'].map(t => <div key={t} style={{marginTop: 12}}><Chip color={C.teal} size={27}>{t}</Chip></div>)}
      </Card>
    </In>
    <Bul x={780} y={310} w={1040} s={33} gap={18} color={C.green} h={136} items={[
      {at: 'carry', t: 'Carries the configuration', sub: 'to the checkers, the Analyzer and the rig'},
      {at: 'once', t: 'Written once per configuration', sub: 'no tool changes it'},
      {at: 'recompute', t: 'Not taken on trust', sub: "the Config Checker recomputes the derived values from the declared ones", c: C.gold},
    ]} />
  </Fill>
);

export const S1206: React.FC = () => (
  <Fill>
    <H sub="the pinned Rust toolchain, driven by the generated linker script">From source to binary</H>
    <Flow s={26} ls={20} groups={[{x: 100, y: 300, w: 520, h: 560, label: 'Source', c: C.violet, at: 'src'}]} nodes={[
      {id: 's1', x: 130, y: 340, w: 460, h: 100, t: 'Partition crates', c: C.violet, at: 'src'},
      {id: 's2', x: 130, y: 468, w: 460, h: 100, t: 'System crate', sub: 'includes the system manifest', c: C.blue, at: 'src', d: 30},
      {id: 's3', x: 130, y: 596, w: 460, h: 100, t: "The kernel's three crates", c: C.amber, at: 'src', d: 60},
      {id: 's4', x: 130, y: 724, w: 460, h: 100, t: 'The Task interface', c: C.teal, at: 'src', d: 90},
      {id: 'cc', x: 800, y: 500, w: 400, h: 150, t: 'Compiler and linker', sub: 'trusted', c: C.slate, at: 'cc'},
      {id: 'ld', x: 800, y: 760, w: 400, h: 100, t: 'Generated linker script', c: C.blue, at: 'cc', d: 10, soft: true},
      {id: 'elf', x: 1420, y: 500, w: 400, h: 150, t: 'One linked binary', c: C.green, at: 'elf'},
      {id: 'lint', x: 800, y: 300, w: 400, h: 110, t: 'Profile Lint', sub: 'reads source, changes nothing', c: C.gold, at: 'lint', subS: 19},
      {id: 'viol', x: 1420, y: 300, w: 400, h: 110, t: 'A list of violations', sub: 'heap · unbounded loops · function pointers', c: C.red, at: 'lint', d: 60, subS: 18},
    ]} edges={[
      {a: 's1', b: 'lint', at: 'lint', as: 'r', bs: 'l', c: C.gold, dash: true}, {a: 'lint', b: 'viol', at: 'lint', d: 60, c: C.red},
      {a: 's1', b: 'cc', at: 'cc', as: 'r', bs: 'l', bo: -45, w: 3}, {a: 's2', b: 'cc', at: 'cc', as: 'r', bs: 'l', bo: -15, w: 3}, {a: 's3', b: 'cc', at: 'cc', as: 'r', bs: 'l', bo: 15, w: 3}, {a: 's4', b: 'cc', at: 'cc', as: 'r', bs: 'l', bo: 45, w: 3},
      {a: 'ld', b: 'cc', at: 'cc', d: 10, as: 't', bs: 'b', c: C.blue}, {a: 'cc', b: 'elf', at: 'elf', c: C.green},
    ]} />
    <Box at="fit" x={1420} y={700} w={400} h={160} c={C.red} s={24} pad="14px 18px" from="right">A section that does not fit its region is a <b style={{color: C.red}}>link error</b>: no binary.</Box>
    <Foot at="trust" y={900} s={30} c={C.dim}>These tools are trusted. The checkers that follow read their output.</Foot>
  </Fill>
);

type MS = {t: string; w: number; c: string; sub?: string; split?: boolean};
const MemBar: React.FC<{y: number; at: string; label: string; segs: MS[]}> = ({y, at, label, segs}) => {
  const S = useS();
  const tot = segs.reduce((a, s) => a + s.w, 0); let cx = 100;
  return (
    <>
      <In at={at} x={100} y={y - 56} w={800}><T s={34} w={800} c={C.text}>{label}</T></In>
      {segs.map((s, i) => {
        const w = (1720 * s.w) / tot; const x = cx; cx += w;
        if (!S.on(at, 12 + i * 22)) return null;
        const p = S.ease(at, 16, 12 + i * 22);
        return (
          <div key={i} style={{position: 'absolute', left: x + 3, top: y, width: (w - 6) * p, height: 190, borderRadius: 12, border: `2.5px solid ${s.c}`, background: rgba(s.c, 0.18), overflow: 'hidden', boxSizing: 'border-box'}}>
            {s.split ? <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: '36%', background: rgba(s.c, 0.3), borderRight: `2px dashed ${s.c}`, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 12, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.text}}>stack</div> : null}
            {s.split ? <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: '64%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 12, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.dim}}>data</div> : null}
            <div style={{position: 'absolute', left: s.split ? '36%' : 0, right: 0, top: 22, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, opacity: p, whiteSpace: 'nowrap'}}>{s.t}</div>
            {s.sub ? <div style={{position: 'absolute', left: 0, right: 0, top: 62, textAlign: 'center', fontFamily: FONT, fontSize: 21, fontWeight: 500, color: C.dim, opacity: p, whiteSpace: 'nowrap'}}>{s.sub}</div> : null}
          </div>
        );
      })}
    </>
  );
};

export const S1207: React.FC = () => (
  <Fill>
    <H color={C.teal} sub="each Partition is its own crate, so the linker can place its code and data by archive name">Where everything is placed</H>
    <MemBar y={380} at="flash" label="Flash" segs={[{t: 'Kernel', sub: 'code and tables', w: 5, c: C.amber}, {t: 'Shared code', w: 3, c: C.slate}, {t: 'Partition A', sub: 'code', w: 4, c: C.blue}, {t: 'Partition B', sub: 'code', w: 4, c: C.violet}, {t: 'Partition C', sub: 'code', w: 4, c: C.teal}]} />
    <MemBar y={700} at="ram" label="RAM" segs={[{t: 'Kernel', sub: 'state and stack', w: 5, c: C.amber}, {t: 'Partition A', w: 5, c: C.blue, split: true}, {t: 'Partition B', w: 5, c: C.violet, split: true}, {t: 'Partition C', w: 5, c: C.teal, split: true}]} />
    <In at="ram" d={110} x={100} y={910} w={1720}><T s={26} w={600} c={C.dim}>each Partition's region: its stack first, its data after</T></In>
  </Fill>
);

// ================================================================ 13 Checking the binary
export const S1301: React.FC = () => (
  <Fill>
    <H color={C.green} sub="two independent tools read the linked binary; neither trusts the Generator">Checking the binary</H>
    <Flow s={25} ls={20} groups={[
      {x: 480, y: 290, w: 1340, h: 220, label: 'Link Checker: reads the machine code', c: C.teal, at: 'lk'},
      {x: 480, y: 620, w: 940, h: 220, label: 'Config Checker: recomputes', c: C.violet, at: 'cf'},
    ]} nodes={[
      {id: 'elf', x: 100, y: 340, w: 280, h: 120, t: 'Linked binary', c: C.slate},
      {id: 'tm', x: 100, y: 670, w: 280, h: 120, t: 'Task Model', c: C.green},
      {id: 'cg', x: 520, y: 340, w: 380, h: 130, t: 'Decode every function', sub: 'build the call graph', c: C.teal, at: 'cg'},
      {id: 'st', x: 970, y: 340, w: 380, h: 130, t: 'Worst-case stack', sub: <>per Task and per region<br />stack sizes from the Task Model</>, c: C.teal, at: 'st', subS: 18},
      {id: 'sc', x: 1420, y: 340, w: 360, h: 130, t: 'Scan', sub: 'for what must not be there', c: C.teal, at: 'sc'},
      {id: 're', x: 520, y: 670, w: 400, h: 130, t: 'Recompute', sub: 'Ceilings · capacities · priority map · memory layout', c: C.violet, at: 'cf', subS: 18},
      {id: 'cmp', x: 990, y: 670, w: 390, h: 130, t: 'Compare', sub: 'with the tables it finds in the binary', c: C.violet, at: 'cmp', subS: 18},
      {id: 'f', x: 1500, y: 670, w: 320, h: 130, t: 'Build fails', sub: 'unbounded function, or any mismatch', c: C.red, at: 'fail', subS: 18},
    ]} edges={[
      {a: 'elf', b: 'cg', at: 'cg'}, {a: 'cg', b: 'st', at: 'st'}, {a: 'st', b: 'sc', at: 'sc'}, {a: 'tm', b: 're', at: 'cf', c: C.green},
      {a: 're', b: 'cmp', at: 'cmp'}, {a: 'st', b: 'cmp', at: 'cmp', d: 20, as: 'b', bs: 't', label: 'stack bounds', lx: 100, ly: 10, c: C.teal},
      {a: 'cmp', b: 'f', at: 'fail', c: C.red}, {a: 'sc', b: 'f', at: 'fail', d: 6, as: 'b', bs: 't', c: C.red},
    ]} />
    <In at="fail" d={30} x={100} y={890} w={1720}><T s={28} w={600} c={C.dim} center>each recomputes what it checks</T></In>
  </Fill>
);

export const S1302: React.FC = () => (
  <Fill>
    <H color={C.teal} sub={<>reads the machine code · {m('rsk-linkcheck', C.dim)}</>}>The Link Checker</H>
    <In at="scan" x={100} y={300} w={400}><T s={24} w={800} c={C.red} style={{letterSpacing: 2}}>ITS SCANS LOOK FOR</T></In>
    <Chips x={100} y={344} at="scan" d={10} s={27} c={C.red} step={20} items={['recursion', 'unresolved calls', "a privileged mask instruction outside the kernel's stubs", 'a reset handler that does not mask interrupts first']} />
    <IO y={500} h={420} s={26} at={['in', 'kept', 'out']}
      in={['the binary', "the Task Model's stack sizes", 'its Task-to-Partition map']}
      kept={['nothing between runs']}
      out={['a stack-bounds file: the worst case per Task and per region', "the kernel's main-stack bound", 'a list of violations']} />
  </Fill>
);

export const S1303: React.FC = () => (
  <Fill>
    <H color={C.violet} sub={<>a second reader of the binary, written independently of the Generator · {m('rsk-cfgcheck', C.dim)}</>}>The Config Checker</H>
    <In at="tables" x={100} y={300} w={900}><T s={24} w={800} c={C.violet} style={{letterSpacing: 2}}>RECOMPUTED VALUES ARE COMPARED WITH</T></In>
    <Chips x={100} y={344} at="tables" d={10} s={28} c={C.violet} step={18} items={['the configuration image', 'the memory layout', 'the vector table', 'the zero table', 'the peripheral windows', 'where Endpoint storage lies']} />
    <IO y={500} h={420} s={27} at={['in', 'in', 'out']}
      in={['the binary', 'the Task Model', "the Link Checker's stack bounds"]}
      kept={['nothing between runs']}
      out={['the number of values checked', 'each one that does not match', <b style={{color: C.red}}>any difference fails the build</b>]} />
  </Fill>
);

export const S1304: React.FC = () => (
  <Fill>
    <H color={C.gold} sub={<>for the Protocols declared over Endpoints · {m('rsk-proto', C.dim)}</>}>The Protocol Checker</H>
    <Flow s={28} ls={21} nodes={[
      {id: 't', x: 100, y: 380, w: 300, h: 140, t: "The Protocol's text", c: C.slate, at: 'text'},
      {id: 'v', x: 500, y: 360, w: 400, h: 180, t: 'Check', sub: <>no reachable state where<br />every role waits</>, c: C.green, at: 'v', subS: 22},
      {id: 'p', x: 980, y: 360, w: 380, h: 180, t: 'Project', sub: 'onto each role', c: C.gold, at: 'proj', subS: 22},
      {id: 'o', x: 1440, y: 360, w: 380, h: 180, t: 'Per-role operations', sub: 'what the Task interface exposes', c: C.teal, at: 'ops', subS: 21},
    ]} edges={[{a: 't', b: 'v', at: 'v'}, {a: 'v', b: 'p', at: 'proj'}, {a: 'p', b: 'o', at: 'ops'}]} />
    {[['A verdict', C.green], ['Per-channel bounds', C.gold], ['The role types', C.teal]].map(([t, c], i) => (
      <In key={t} at="out" d={i * 14} x={100 + i * 584} y={680} w={552} h={150} from="up"><Node color={c} s={36}>{t}</Node></In>
    ))}
    <In at="out" x={100} y={624} w={300}><T s={24} w={800} c={C.dim} style={{letterSpacing: 3}}>OUT</T></In>
  </Fill>
);

const CHK = (rows: [string, string, string, string, string][]) => rows.map(([at, a, b, c, col]) => ({at, color: col, c: [a, b, c]}));

export const S1305: React.FC = () => (
  <Fill>
    <H color={C.green} sub="each property goes to the cheapest tool that can establish it; tests are evidence, not proof">Which tool catches which mistake</H>
    <Tbl y={290} cols={[12, 9, 5]} s={23} l={2} gap={7} head={['Property', 'Established by', 'Symptom']} rows={CHK([
      ['r1', 'A Task body touches only its declared state and Resources', 'the generated context type gives it nothing else', 'compile error', C.blue],
      ['r2', "A lock's reference cannot escape; locks nest last-in first-out; no re-entry", 'the closure-scoped lock, under the borrow checker', 'compile error', C.blue],
      ['r3', 'Bodies are synchronous and run to completion', 'the Job wrapper requires a plain function', 'compile error', C.blue],
      ['r4', 'No mutable statics, no unbounded loop, no relative delay, no unsafe code', 'the Profile Lint', 'build error naming a rule', C.gold],
      ['r5', 'No recursion, no unresolved indirect call, no allocator, no floating-point instruction in a Task without the FPU', 'the Link Checker', 'build error', C.teal],
      ['r6', 'Ceilings, capacities and the memory map match the declaration', 'the Config Checker', 'build error', C.violet],
    ])} />
  </Fill>
);

export const S1306: React.FC = () => (
  <Fill>
    <H color={C.green} sub="the rest take more than a build">Which tool catches which mistake</H>
    <Tbl y={286} cols={[12, 9, 5]} s={22} l={2} gap={6} head={['Property', 'Established by', 'Symptom']} rows={CHK([
      ['r7', 'The chip is what the configuration assumes', "the kernel's boot checks", 'safe state at boot', C.amber],
      ['r8', 'Mutual exclusion, bounded blocking, deadlock freedom, drift-free release, minimum spacing, overrun detection whatever the ceiling', 'kernel proofs in Verus, over a model of the hardware', 'verification failure', C.green],
      ['r9', "The kernel's unsafe hardware layer", 'bounded model checking with Kani', 'verification failure', C.green],
      ['r10', 'Every deadline met, with blocking and overheads', 'the Analyzer', 'analysis report: fail', C.gold],
      ['r11', 'Task bodies panic-free, preserving Resource invariants (levels A and B)', 'the Application prover, Creusot', 'proof failure', C.green],
      ['r12', 'Release latency, kernel entry costs, execution-time records', 'the hardware rig, with a logic analyser', 'measurement', C.amber],
    ])} />
    <In at="types" x={100} y={850} w={1720} h={110}>
      <Card color={C.blue} soft pad="14px 24px"><T s={25} w={600}>The type system gives only the <b style={{color: C.blue}}>first three rows</b>. Not deadlock freedom, timing, panic freedom or stack bounds: each of those is assigned to a proof or an analysis.</T></Card>
    </In>
  </Fill>
);

// ================================================================ 14 Timing evidence
export const S1401: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="three nRF52840 boards, a logic analyser, and the host software that drives them">The hardware rig</H>
    <Flow s={25} ls={19} nodes={[
      {id: 'h', x: 100, y: 440, w: 280, h: 130, t: 'Host software', sub: 'flash · run · read back', c: C.blue, at: 'rig', subS: 19},
      {id: 'b1', x: 480, y: 310, w: 300, h: 110, t: 'Board 1', sub: 'runs the binary under test', c: C.amber, at: 'rig', d: 10, subS: 19},
      {id: 'b2', x: 480, y: 450, w: 300, h: 110, t: 'Board 2', sub: 'generates stimulus', c: C.gold, at: 'rig', d: 30, subS: 19},
      {id: 'b3', x: 480, y: 590, w: 300, h: 110, t: 'Board 3', c: C.slate, at: 'rig', d: 40},
      {id: 'la', x: 100, y: 620, w: 280, h: 100, t: 'Logic analyser', c: C.teal, at: 'rig', d: 50},
    ]} edges={[
      {a: 'h', b: 'b1', at: 'does', as: 'r', bs: 'l', label: 'instrumented build', lx: -190, ly: -70}, {a: 'b2', b: 'b1', at: 'does', d: 30, as: 't', bs: 'b', c: C.gold},
    ]} />
    <In at="does" x={100} y={760} w={700}><T s={25} w={600} c={C.dim}>flash an instrumented build, run a scenario for a set time, read back what the kernel recorded about itself</T></In>
    {[['m1', 'How long each kind of kernel entry took', C.amber], ['m2', 'The lag from a nominal Release instant to the Release', C.gold], ['m3', "Each Job's execution time, from the Budget accounting", C.teal], ['m4', 'Response times, stack use, branch coverage', C.violet]].map(([cue, t, c], i) => (
      <In key={cue} at={cue} x={880 + (i % 2) * 480} y={310 + Math.floor(i / 2) * 200} w={460} h={180} from="right">
        <Card color={c} pad="16px 22px"><T s={22} w={800} c={c} style={{letterSpacing: 2}}>MEASURES</T><T s={28} w={700} lh={1.2}>{t}</T></Card>
      </In>
    ))}
    <Box at="also" x={880} y={730} w={940} h={190} c={C.green} k="It also runs" s={26} from="up">tests that compare the chip with the hardware model, rule by rule, and the boot-check and isolation suites</Box>
  </Fill>
);

export const S1402: React.FC = () => (
  <Fill>
    <H color={C.amber} sub="the hardware rig">What happens to data there</H>
    <IO y={310} h={620} s={25} at={['in', 'kept', 'out']}
      in={['a rig build of the binary: the flight code plus a trace ring and trace pins', <span style={{color: C.gold}}>so the instrumentation's cost is inside the measurements</span>, 'a scenario']}
      kept={['on the target, during a run: a statistics record and a trace ring, in kernel RAM', 'on the host: the built binaries, overwritten by the next build']}
      out={['kernel timing parameters', 'execution-time records', 'each carries: the hash of the binary it was measured on, the clock, the scenario, the observed maximum with the margin applied', 'one report per run', <span style={{color: C.dim}}>the binaries themselves are not kept</span>]} />
  </Fill>
);

export const S1403: React.FC = () => (
  <Fill>
    <H color={C.gold} sub={<>never trusts a number it cannot tie to a specific binary · {m('rsk-rta', C.dim)}</>}>The Analyzer</H>
    <Flow s={24} ls={19} nodes={[
      {id: 'rig', x: 100, y: 400, w: 240, h: 110, t: 'Rig run', c: C.amber, at: 'flow'},
      {id: 'et', x: 420, y: 310, w: 400, h: 120, t: 'Execution-time records', sub: 'per Task and per Critical_Section', c: C.teal, at: 'flow', d: 20, subS: 19},
      {id: 'kt', x: 420, y: 470, w: 400, h: 130, t: 'Kernel timing parameters', sub: <>cost of each kernel entry · release jitter<br />longest masked span</>, c: C.teal, at: 'flow', d: 60, subS: 18},
      {id: 'tm', x: 900, y: 670, w: 190, h: 100, t: 'Task Model', c: C.green, at: 'an', s: 22},
      {id: 'bm', x: 1110, y: 670, w: 190, h: 100, t: <>Build<br />manifest</>, c: C.slate, at: 'an', s: 22},
      {id: 'an', x: 940, y: 420, w: 320, h: 170, t: 'Analyzer', sub: 'per Task: response time vs deadline', c: C.gold, at: 'an', s: 32, subS: 18},
      {id: 'rep', x: 1400, y: 310, w: 420, h: 190, t: 'Report', sub: <>pass or fail · utilisation<br />each Task's response time and deadline<br />the hashes of every input</>, c: C.green, at: 'rep', subS: 19},
      {id: 'rej', x: 1400, y: 540, w: 420, h: 110, t: 'Record rejected', sub: 'its binary hash is not in the manifest', c: C.red, at: 'rej', subS: 19},
      {id: 'up', x: 1400, y: 690, w: 420, h: 100, t: 'Timed-automata model', sub: 'on request: a cross-check in Uppaal', c: C.violet, at: 'upp', soft: true, subS: 19},
    ]} edges={[
      {a: 'rig', b: 'et', at: 'flow', d: 20, c: C.amber}, {a: 'rig', b: 'kt', at: 'flow', d: 60, c: C.amber},
      {a: 'et', b: 'an', at: 'an', bo: -40}, {a: 'kt', b: 'an', at: 'an', d: 4, bo: 20}, {a: 'bm', b: 'an', at: 'an', d: 8, as: 't', bs: 'b', bo: 60, c: C.slate}, {a: 'tm', b: 'an', at: 'an', d: 8, as: 't', bs: 'b', bo: -60, c: C.green},
      {a: 'an', b: 'rep', at: 'rep', c: C.green}, {a: 'an', b: 'rej', at: 'rej', c: C.red, dash: true}, {a: 'an', b: 'up', at: 'upp', c: C.violet, dash: true, as: 'r', bs: 'l', ao: 60},
    ]} />
    <In at="calc" x={100} y={830} w={1720} h={130}>
      <Card color={C.gold} soft pad="14px 24px">
        <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.text, display: 'flex', flexWrap: 'wrap', gap: 10, height: '100%', alignItems: 'center'}}>
          <span style={{color: C.gold}}>response time</span>=<span>execution time</span>+<span style={{color: C.red}}>blocking by one lower Critical_Section</span>+<span style={{color: C.amber}}>kernel overheads</span>+<span style={{color: C.violet}}>interference of higher Tasks</span><span style={{color: C.green}}>≤ deadline</span>
        </div>
      </Card>
    </In>
    <In at="larger" x={100} y={600} w={300}><T s={21} w={600} c={C.dim}>several sets of timing parameters: it takes the larger value of each</T></In>
    <In at="ph" x={420} y={680} w={400}><T s={21} w={700} c={C.amber}>placeholder timing: the report says so, and is not timing evidence</T></In>
  </Fill>
);

export const S1404: React.FC = () => {
  const S = useS();
  const ch = S.on('change');
  return (
    <Fill>
      <H color={C.teal} sub="a measurement belongs to the binary it was taken on">The life of a timing record</H>
      <In at="one" x={100} y={330} w={760} h={260} from="left">
        <Card color={ch ? C.red : C.teal} pad="22px 26px"><T s={24} w={800} c={C.teal} style={{letterSpacing: 2}}>EXECUTION-TIME RECORD</T><T s={34} w={700}>measured on binary</T><T s={56} w={700} mono c={C.teal}>9f3a…c2</T></Card>
      </In>
      <In at="one" d={10} x={1060} y={330} w={760} h={260} from="right">
        <Card color={ch ? C.amber : C.green} pad="22px 26px"><T s={24} w={800} c={C.green} style={{letterSpacing: 2}}>BUILD MANIFEST</T><T s={34} w={700}>{ch ? 'the code changed: binary' : 'lists binary'}</T><T s={56} w={700} mono c={ch ? C.amber : C.green}>{ch ? '41d7…0e' : '9f3a…c2'}</T></Card>
      </In>
      <In at="one" d={20} x={860} y={410} w={200}><T s={90} w={800} c={ch ? C.red : C.green} center>{ch ? '≠' : '='}</T></In>
      <In at="one" d={30} x={100} y={620} w={1720}><T s={30} w={700} c={ch ? C.red : C.green} center>{ch ? 'the record no longer matches the manifest' : 'valid for this one binary only'}</T></In>
      <Box at="notused" x={100} y={720} w={840} h={200} c={C.red} s={29}>Not used as timing evidence until the rig has run again on the new binary.</Box>
      <Box at="latest" x={980} y={720} w={840} h={200} c={C.slate} s={29} from="right">Only the latest record of each configuration is in the tree. Earlier ones are in the repository's history.</Box>
    </Fill>
  );
};

// ================================================================ 15 Proofs and the verification job
export const S1501: React.FC = () => {
  const cols: [string, string, string, string, string[], string][] = [
    ['verus', 'Verus', C.green, 'the flight source', ['the kernel', 'the Task interface', 'verified cores of the host tools: the Analyzer, the Generator’s arithmetic, the Config Checker’s core, the Protocol Checker'], 'per crate: a count of verified functions, or the failing obligation'],
    ['aen', 'Charon + Aeneas → Lean', C.violet, 'the compiled crates, translated to Lean definitions', ['the kernel logic and entry code', 'the register drivers', 'the tools'], 'hand-written theorems must all check for the build to succeed'],
    ['kani', 'Kani', C.amber, 'the compiled kernel code, with symbolic inputs', ["the kernel's hardware module", 'the drivers', 'at the demonstration’s sizes'], 'each harness passes, or yields a counterexample'],
    ['cre', 'Creusot', C.blue, 'the Task bodies, with contracts as attributes', ['the Application prover'], 'per member: proved, or the failing goal, under two solver pairs'],
  ];
  return (
    <Fill>
      <H color={C.green} sub="what each one reads, and what it reports">Four proof tools</H>
      {cols.map(([cue, name, c, reads, items, rep], i) => (
        <In key={cue} at={cue} x={100 + i * 436} y={296} w={412} h={540} from="up">
          <Card color={c} pad="18px 20px">
            <T s={i === 1 ? 27 : 36} w={800} c={c} style={{height: 48}}>{name}</T>
            <T s={19} w={800} c={C.dim} style={{letterSpacing: 2, marginTop: 8}}>READS</T><T s={23} w={600} lh={1.2}>{reads}</T>
            {items.map((it, n) => <div key={n} style={{display: 'flex', gap: 8, marginTop: 8}}><div style={{width: 7, height: 7, borderRadius: 4, background: c, marginTop: 11, flexShrink: 0}} /><T s={20} c={C.dim} lh={1.2}>{it}</T></div>)}
            <div style={{position: 'absolute', left: 20, right: 20, bottom: 18}}><T s={19} w={800} c={C.dim} style={{letterSpacing: 2}}>REPORTS</T><T s={22} w={600} lh={1.2}>{rep}</T></div>
          </Card>
        </In>
      ))}
      <Svg>{cols.map((c, i) => <Arrow key={i} x1={306 + i * 436} y1={842} x2={306 + i * 436} y2={882} at="ev" d={i * 4} color={C.gold} w={4} />)}</Svg>
      <In at="ev" d={10} x={100} y={888} w={1720} h={80}><Node color={C.gold} s={30}>Every verdict goes to the evidence store</Node></In>
    </Fill>
  );
};

export const S1502: React.FC = () => (
  <Fill>
    <H color={C.red} sub="a fifth entry guards the proofs themselves">The mutation register</H>
    <Flow s={27} ls={20} nodes={[
      {id: 'm', x: 100, y: 330, w: 380, h: 140, t: 'A registered change', sub: 'to a source or Lean file', c: C.amber, at: 'mut'},
      {id: 'c', x: 580, y: 330, w: 340, h: 140, t: 'A copy of the tree', sub: 'with the change applied', c: C.slate, at: 'mut', d: 50},
      {id: 'p', x: 1020, y: 330, w: 300, h: 140, t: 'The named proof', c: C.violet, at: 'rej'},
      {id: 'ok', x: 1440, y: 290, w: 380, h: 100, t: 'Rejects it', sub: 'as it must', c: C.green, at: 'rej', d: 20},
      {id: 'bad', x: 1440, y: 430, w: 380, h: 110, t: 'It survives', sub: 'the statement says nothing', c: C.red, at: 'surv'},
    ]} edges={[{a: 'm', b: 'c', at: 'mut', d: 50}, {a: 'c', b: 'p', at: 'rej'}, {a: 'p', b: 'ok', at: 'rej', d: 20, c: C.green}, {a: 'p', b: 'bad', at: 'surv', c: C.red}]} />
    <Box at="data" x={100} y={620} w={840} h={290} c={C.blue} k="The provers' data" s={28}>They read source, and write only logs and verdicts. Nothing they produce is linked into a binary.</Box>
    <Box at="reg" x={980} y={620} w={840} h={290} c={C.gold} k="Written by hand" s={28} from="right">The registers of assumptions, mutations, witnesses and the trusted base: checked against the sources by the static check command.</Box>
  </Fill>
);

export const S1503: React.FC = () => {
  const st: [string, string, string, string][] = [
    ['rev', 'Static checks', 'on one revision', C.slate], ['gen', 'Generate and build', 'every configuration', C.blue], ['chk', 'Three build checks', 'on each binary', C.teal], ['prv', 'Provers and tests', '', C.green],
    ['spk', 'Emulator and rig runs', '', C.amber], ['an', 'Analyzer', 'and the conformance suite', C.gold], ['end', 'The number of violations', '', C.red],
  ];
  return (
    <Fill>
      <H color={C.green} sub="one command runs all of it">The verification job</H>
      <In x={1100} y={140} w={720}><div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.green, textAlign: 'right'}}>$ cargo xtask verify</div></In>
      {st.map(([cue, t, sub, c], i) => (
        <In key={cue} at={cue} x={100 + i * 247} y={310} w={232} h={170} from="left"><Node color={c} s={24} sub={sub || undefined} subS={18}>{t}</Node></In>
      ))}
      <Svg>{st.slice(1).map(([cue], i) => <Arrow key={cue} x1={334 + i * 247} y1={395} x2={346 + i * 247} y2={395} at={cue} color={C.dim} w={4} />)}</Svg>
      <IO y={560} h={370} s={25} at={['in', 'in', 'out']}
        in={['the working tree', 'the committed rig records', 'the attached boards']}
        kept={['a build directory of its own', 'emptied at the start of each run, unless told otherwise']}
        out={['the build manifest: the hash of every binary and tool', 'one evidence item per result']} />
    </Fill>
  );
};

export const S1504: React.FC = () => (
  <Fill>
    <H color={C.gold} sub="each evidence item names its inputs by hash">The evidence store</H>
    <Flow s={28} ls={21} nodes={[
      {id: 'ev', x: 100, y: 400, w: 400, h: 180, t: 'Evidence store', sub: 'one item per result', c: C.gold},
      {id: 'tr', x: 720, y: 310, w: 1100, h: 150, t: 'Traceability matrix', sub: 'every acceptance criterion, with its evidence', c: C.teal, at: 'tr', subS: 23},
      {id: 'rq', x: 720, y: 520, w: 1100, h: 150, t: 'Requirements evidence', sub: 'each requirement in prose, with the contracts cited for it', c: C.violet, at: 'rq', subS: 23},
    ]} edges={[{a: 'ev', b: 'tr', at: 'docs', label: 'generated', lx: -10, ly: -40}, {a: 'ev', b: 'rq', at: 'docs', d: 8}]} />
    <Box at="hash" x={100} y={740} w={840} h={190} c={C.red} s={27}>A cited contract is <b style={{color: C.red}}>hashed</b>: a changed contract fails the check until its row has been read again.</Box>
    <Box at="over" x={980} y={740} w={840} h={190} c={C.slate} s={27} from="right">The store is overwritten by the next job. The two documents stay in the tree.</Box>
  </Fill>
);
