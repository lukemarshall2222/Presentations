// Chapter 3, first half: One method; The ceiling; The lock example; Five lines (S0301–S0304).
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {K, ERR, PRIO} from '../palette';
import {V, LST, CONS, lineOf} from '../values';
import {SvgL, Wall, Shelf, Cook, Code, Console, Lines, Term, Head, Lab, TaskCard, ResTag, Braces, Scale, ez, lin, win, pulse, lerp, clamp01, toqueTop, U, KK} from '../motifs';

// ================================================================ the bain-marie (shared resource as a pot with one handle)
export const BainMarie: React.FC<{x: number; y: number; lid?: number; tag?: string; handleGlow?: number; handleAng?: number; mutTag?: number; children?: React.ReactNode}> =
  ({x, y, lid = 0, tag = 'Mutex', handleGlow = 0, handleAng = 0, mutTag = 0, children}) => (
    <g>
      {/* the insert: a deep steel pot standing in the steam table, its rim at y */}
      <path d={`M ${x - 95} ${y} L ${x + 95} ${y} L ${x + 86} ${y + 150} L ${x - 86} ${y + 150} Z`} fill={K.steel} stroke={K.steelHi} strokeWidth={3} />
      <rect x={x - 102} y={y - 8} width={204} height={14} rx={5} fill={K.steelHi} />
      <path d={`M ${x - 60} ${y + 20} V ${y + 130}`} stroke={rgba('#ffffff', 0.25)} strokeWidth={10} />
      {/* the one long handle */}
      <g transform={`rotate(${handleAng}, ${x + 100}, ${y + 14})`}>
        <rect x={x + 96} y={y + 6} width={190} height={18} rx={9} fill={handleGlow ? `rgb(${lerp(95, 255, handleGlow)},${lerp(104, 120, handleGlow)},${lerp(112, 50, handleGlow)})` : K.steelLo} stroke={K.steelHi} strokeWidth={2} />
        {handleGlow ? <rect x={x + 96} y={y + 2} width={190} height={26} rx={13} fill="none" stroke={rgba('#ff8a3d', 0.5 * handleGlow)} strokeWidth={8} /> : null}
        {mutTag > 0 ? <g opacity={mutTag}>
          <line x1={x + 230} y1={y + 24} x2={x + 230} y2={y + 56} stroke={K.ink} strokeWidth={2} />
          <rect x={x + 196} y={y + 56} width={70} height={30} rx={6} fill={C.panel} stroke={C.gold} strokeWidth={2} />
          <text x={x + 231} y={y + 78} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={19} fill={C.gold}>&amp;mut</text>
        </g> : null}
      </g>
      {/* the lid, no knob: lifts by lid */}
      <g transform={`translate(${-20 * lid}, ${-90 * lid}) rotate(${-14 * lid}, ${x}, ${y})`}>
        <path d={`M ${x - 108} ${y - 4} Q ${x} ${y - 48} ${x + 108} ${y - 4} Z`} fill={K.steelLo} stroke={K.steelHi} strokeWidth={3} />
      </g>
      {/* the tag */}
      <g transform={`translate(${x - 70}, ${y + 60})`}>
        <rect width={140} height={36} rx={8} fill={rgba(K.shared, 0.2)} stroke={K.shared} strokeWidth={2.5} strokeDasharray="7 5" />
        <text x={70} y={26} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={22} fill={K.shared}>{tag}</text>
      </g>
      {children}
    </g>
  );

// ================================================================ S0301 One method
export const S0301: React.FC = () => {
  const S = useS();
  const shelfY = 760, bx = 520, by = 600;
  const frame = ez(S, 'cl', 18) * (1 - ez(S, 'out', 12));
  const lid = ez(S, 'mut', 14) * (1 - ez(S, 'out', 12, 4));
  const grip = ez(S, 'cl', 14, 8) * (1 - ez(S, 'out', 14, 8));
  const ladle = ez(S, 'mut', 16, 10) * (1 - ez(S, 'out', 10));
  const second = ez(S, 'nothing', 18);
  const glass = pulse(S, 'nothing', 24, 16);
  const fooX = 880;
  const handX = lerp(fooX - 50, bx + 260, grip), handY = lerp(shelfY - 70, by + 16, grip);
  return <>
    <Head>One method</Head>
    <SvgL>
      <Wall x={100} y={300} w={940} h={460} id="s301" />
      <Cook x={fooX} y={shelfY} role="sw" level={1} name="task" />
      <Cook x={lerp(-60, 190, second)} y={shelfY} role="sw" level={1} name="other" o={second} red={glass * 0.6} />
      {/* the steam table */}
      <rect x={100} y={by + 140} width={940} height={20} fill={K.steelLo} />
      <BainMarie x={bx} y={by} lid={lid} mutTag={lid} />
      {ladle > 0 ? <g opacity={ladle} transform={`translate(${bx + 10}, ${by - 30 + 40 * ladle})`}>
        <path d="M 0 0 L 120 -150" stroke={K.steelHi} strokeWidth={8} strokeLinecap="round" />
        <ellipse cx={-6} cy={10} rx={30} ry={18} fill={K.steelHi} />
      </g> : null}
      {grip > 0 ? <g>
        <line x1={fooX - 50} y1={shelfY - 70} x2={handX} y2={handY} stroke={K.sw} strokeWidth={14} strokeLinecap="round" />
        <circle cx={handX} cy={handY} r={16} fill={K.sw} />
      </g> : null}
      <Braces x={300} y={360} w={440} h={330} p={frame} label="|shared| { … }" />
      {glass > 0 ? <line x1={300 - 18} y1={380} x2={300 - 18} y2={680} stroke={rgba('#cfe8ff', glass)} strokeWidth={6} /> : null}
      <Shelf x={100} y={shelfY} w={940} />
      {/* the trait as a plaque */}
      <rect x={430} y={shelfY + 50} width={180} height={50} rx={8} fill="#2b3139" stroke={K.steel} strokeWidth={2} opacity={lin(S, 'mx', 12)} />
      <text x={520} y={shelfY + 84} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={K.ink} opacity={lin(S, 'mx', 12)}>lock</text>
    </SvgL>
    <Illus x={110} y={240} at={0} />
    <Lines x={1100} y={300} w={720} s={30} items={[
      {at: 'mx', t: 'each shared resource comes with the `Mutex` trait: one method, `lock`', c: K.shared},
      {at: 'mut', t: 'the closure gets `&mut` to the data', c: C.gold},
      {at: 'nothing', t: 'the closure is the critical section', c: C.gold},
    ]} />
    <Term x={1100} y={720} w={720} at="nothing" d={10} word="critical section" def="code that nothing touching the same data can interrupt" />
  </>;
};

// ================================================================ S0302 The ceiling
/** A wall-mounted salamander (overhead grill) spanning x0..x1, its underside at y. */
export const Salamander: React.FC<{x0: number; x1: number; y: number; ceil?: number | null; o?: number; bracketTop?: number}> = ({x0, x1, y, ceil, o = 1, bracketTop}) => (
  o <= 0 ? null :
  <g opacity={o}>
    {bracketTop !== undefined ? [x0 + 20, x1 - 20].map(bx => <rect key={bx} x={bx - 6} y={bracketTop} width={12} height={y - bracketTop - 40} fill={K.steelLo} />) : null}
    <rect x={x0} y={y - 70} width={x1 - x0} height={70} rx={8} fill="#2f353d" stroke={K.steel} strokeWidth={3} />
    <rect x={x0 + 14} y={y - 12} width={x1 - x0 - 28} height={8} rx={4} fill="#ff6a2a" opacity={0.85} />
    {Array.from({length: Math.floor((x1 - x0 - 60) / 40)}, (_, i) => <rect key={i} x={x0 + 30 + i * 40} y={y - 56} width={20} height={6} rx={3} fill={K.steelLo} />)}
    {ceil !== null && ceil !== undefined ? <g>
      <rect x={(x0 + x1) / 2 - 46} y={y - 62} width={92} height={42} rx={6} fill={rgba(K.shared, 0.25)} stroke={K.shared} strokeWidth={2} />
      <text x={(x0 + x1) / 2} y={y - 31} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={28} fill={K.shared}>⌈{ceil}⌉</text>
    </g> : null}
  </g>
);

export const S0302: React.FC = () => {
  const S = useS();
  const P = V.lock.priorities, ceil = V.lock.ceiling;
  const base = 800, x0 = 120;
  const X = {foo: x0 + 180, bar: x0 + 470, baz: x0 + 800};
  const salY = lerp(base + toqueTop(3) - 70, base + toqueTop(ceil), ez(S, 'ceil', 26));
  const raised = ez(S, 'raise', 18) * (1 - ez(S, 'drop', 16));
  const fooL = P.foo + (ceil - P.foo) * raised;
  const barFwd = S.on('none') ? Math.sin(Math.PI * clamp01((S.f - S.at('none')) / 26)) * (S.f - S.at('none') < 13 ? 1 : 0.4) : 0;
  const barIn = ez(S, 'drop', 18, 14);
  const bazT = S.on('free') ? clamp01((S.f - S.at('free')) / 70) : 0;
  const bazIn = Math.sin(Math.PI * bazT);
  const threads = ez(S, 't0', 20, 10);
  return <>
    <Head>The ceiling</Head>
    <SvgL>
      <Wall x={x0} y={260} w={920} h={540} id="s302" />
      <Scale x={x0} w={920} y={base} p={1} lit={S.on('ceil', 20) ? ceil : -1} />
      <Salamander x0={X.foo - 110} x1={X.bar + 110} y={salY} ceil={S.on('ceil', 20) ? ceil : null} bracketTop={260} />
      {/* the shared pot, with threads from its users */}
      <g transform={`translate(${x0 + 640}, ${base - 70}) scale(0.5)`}><BainMarie x={0} y={0} tag="shared" /></g>
      {threads > 0 ? [X.foo, X.bar].map(cx => <path key={cx} d={`M ${cx + 40} ${base - 40} Q ${(cx + x0 + 640) / 2} ${base - 140} ${x0 + 600} ${base - 60}`} fill="none" stroke={rgba(K.shared, 0.8)} strokeWidth={3} strokeDasharray={`${900 * threads} 900`} />) : null}
      <Cook x={lerp(X.bar, X.bar - 60, barFwd) + lerp(0, -40, barIn)} y={base} role="sw" level={P.bar} name="bar" prio={P.bar} num s={1 + 0.04 * barFwd} />
      <Cook x={X.foo} y={base} role="sw" level={fooL} name="foo" prio={P.foo} num />
      <Cook x={lerp(X.baz, X.foo + 160, bazIn)} y={base} role="sw" level={P.baz} name="baz" prio={P.baz} num s={1 + 0.08 * bazIn} />
      <Shelf x={x0} y={base} w={920} />
      {S.on('icpp') ? <g opacity={lin(S, 'icpp', 12)}>
        <text x={x0 + 20} y={base + 70} fontFamily={MONO} fontWeight={800} fontSize={34} fill={K.shared}>ICPP</text>
        <text x={x0 + 160} y={base + 70} fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.dim}>· SRP</text>
      </g> : null}
    </SvgL>
    <Illus x={x0 + 10} y={200} at={0} />
    <Lines x={1100} y={260} w={720} s={29} items={[
      {at: 'ceil', t: 'ceiling = the highest priority of any task that uses the resource', c: K.shared},
      {at: 'raise', t: 'lock: raise your own priority to the ceiling, until the closure ends', c: C.gold},
      {at: 'icpp', t: 'Immediate Ceiling Priority Protocol (ICPP), part of the stack resource policy (SRP)', c: C.dim},
    ]} />
  </>;
};

// ================================================================ S0303 The lock example
const LOCK_CARDS = (S: ReturnType<typeof useS>, x: number, y: number, at: KK = 0, threads = 1, glow = 0) => {
  const P = V.lock.priorities, ceil = V.lock.ceiling;
  return <>
    <TaskCard x={x} y={y} name="foo" role="sw" prio={P.foo} at={at} glow={glow} />
    <TaskCard x={x} y={y + 80} name="bar" role="sw" prio={P.bar} at={at} />
    <TaskCard x={x} y={y + 160} name="baz" role="sw" prio={P.baz} at={at} />
    <ResTag x={x + 300} y={y + 40} name="shared" kind="shared" ceil={ceil} at={at} lit={threads > 1 ? 1 : 0} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {[0, 80].map(dy => <path key={dy} d={`M ${x + 200} ${y + 26 + dy} C ${x + 250} ${y + 26 + dy} ${x + 260} ${y + 62} ${x + 300} ${y + 62}`} fill="none" stroke={K.shared} strokeWidth={threads > 1 ? 4 : 2.5} opacity={0.9} />)}
    </svg>
  </>;
};
export const S0303: React.FC = () => {
  const S = useS();
  const code = LST('S3.3');
  const con = CONS('S3.4');
  const rows = 20, n = code.split('\n').length;
  const L = (t: string, from = 0) => lineOf(code, t, from);
  const fooAt = L('async fn foo');
  const top = (i: number) => Math.max(0, Math.min(n - rows, i - 6));
  const calls: [string, string, number][] = [
    ['a', 'hprintln!("A")', L('hprintln!("A")')], ['lk', '.lock(', L('c.shared.shared.lock(')], ['inc', '*shared += 1', L('*shared += 1')],
    ['sb', 'bar::spawn()', L('bar::spawn()')], ['b', '"B - shared = {}"', L('"B - shared = {}"')], ['sz', 'baz::spawn()', L('baz::spawn()')],
    ['e', '"E"', L('hprintln!("E")')], ['ex', 'debug::exit', L('debug::exit')],
    ['bl', '.lock(', L('let shared = c.shared.shared.lock(')], ['d', '"D - shared = {}"', L('"D - shared = {}"')], ['c', '"C"', L('hprintln!("C")')],
  ];
  const comment = L('// when omitted priority');
  return <>
    <Head>The lock example</Head>
    <Code x={90} y={190} w={1120} rows={rows} s={22} code={code}
      scroll={[[0, 0], ['dd', top(comment)], ['i', top(L('foo::spawn()'))], ['a', top(L('hprintln!("A")'))], ['e', top(L('hprintln!("E")'))], ['bl', top(L('let shared = c.shared.shared.lock('))], ['c', n - rows]]}
      hl={[
        {at: 'dd', a: comment, c: K.dayDot},
        {at: 'ceil', a: L('#[task(shared = [shared])]'), b: L('#[task(priority = 2, shared = [shared])]'), sub: 'shared = [shared]', c: K.shared},
        {at: 'baz', a: L('#[task(priority = 3)]'), c: C.dim},
        {at: 'i', a: L('foo::spawn()'), sub: 'foo::spawn()'},
        ...calls.map(([k, sub, a]) => ({at: k, a, sub})),
        {at: 'c', d: 40, a: -1},
      ]}
      sticker={{at: 'dd', line: comment, text: `software task: ${V.defaults.software}`}} />
    {LOCK_CARDS(S, 1300, 260, 0, S.on('ceil') ? 2 : 1, pulse(S, 'dd', 20, 8))}
    <Lab x={1300} y={520} s={22} c={C.dim} wt={600} o={lin(S, 'baz', 10)}>baz: no thread, no shared</Lab>
    <Console x={1260} y={640} w={600} cmd={con.cmd} s={19} rows={5} lines={[]} empty={<span style={{fontStyle: 'italic'}}>nothing printed yet</span>} />
  </>;
};

// ================================================================ S0304 Five lines (pause beat)
export const S0304: React.FC = () => {
  const S = useS();
  const code = LST('S3.3');
  const con = CONS('S3.4');
  const rows = 25, n = code.split('\n').length;
  const P = V.lock.priorities;
  const who = (t: string) => {
    // the task that printed each line, from the model's strip
    const seg = V.lock.strip.find(g => g.events.some(e => e[0] === 'print' && e[1] === t))!;
    return seg.task;
  };
  const shade: Record<string, string> = {foo: '#5fd1b5', bar: '#3fb39a', baz: '#9be8d4'};
  return <>
    <Head>Five lines</Head>
    <Code x={90} y={190} w={1000} rows={rows} s={20} code={code} scroll={[[0, n - rows]]} />
    <Lab x={1150} y={200} w={500} s={34} wt={800}>What are the five lines, in order, with their values?</Lab>
    {LOCK_CARDS(S, 1150, 340, 0, 1)}
    <Ring x={1745} y={250} r={60} />
    <Console x={1150} y={620} w={690} cmd={con.cmd} s={22} rows={5} lines={con.lines.map((t, i) => ({t, at: ['a', 'b', 'c', 'd', 'e'][i], who: shade[who(t)]}))} />
    {void P}
  </>;
};
