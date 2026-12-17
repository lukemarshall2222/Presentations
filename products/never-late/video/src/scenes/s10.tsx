// Scenes for section 10: The smallest application (S10-1 … S10-5)
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {C, MONO, rgba, useS, In, Svg, Arrow, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Rust, paintRust, Hull, Up, Strike, axis, Ticks, lerp, clamp01, mix, txt, range} from '../motifs';
import {SBox, Fly, Console} from './s8';
type K = string | number;

// ---------------------------------------------------------------- a code card whose spans can be lit by key
export type Seg = string | [string, string];
export const SegCode: React.FC<{x: number; y: number; w: number; s?: number; lh?: number; lines: Seg[][]; vis?: (i: number) => number; band?: (k: string) => number; bandC?: (k: string) => string; seg?: (k: string) => React.CSSProperties; border?: string; title?: string}> =
  ({x, y, w, s = 24, lh = 1.6, lines, vis = () => 1, band = () => 0, bandC = () => C.amber, seg = () => ({}), border = C.lilac, title}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', borderRadius: 18, background: '#0d1117', border: `2.5px solid ${rgba(border, 0.6)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      {title ? <div style={{...txt(24, 700, C.dim, true), padding: '10px 22px', borderBottom: `1.5px solid ${rgba(C.line, 0.9)}`}}>{title}</div> : null}
      <div style={{padding: '12px 0'}}>
        {lines.map((ln, i) => (
          <div key={i} style={{...txt(s, 500, C.text, true), lineHeight: lh, whiteSpace: 'pre', padding: '0 22px', opacity: clamp01(vis(i)), height: s * lh}}>
            {ln.length === 0 ? ' ' : ln.map((g, j) => typeof g === 'string' ? <span key={j} style={{color: C.text}}>{paintRust(g, `${i}_${j}`)}</span> : (
              <span key={j} style={{color: C.text, borderRadius: 5, background: rgba(bandC(g[1]), 0.28 * band(g[1])), boxShadow: band(g[1]) > 0 ? `0 0 0 2px ${rgba(bandC(g[1]), 0.6 * band(g[1]))}` : undefined, display: 'inline-block', ...seg(g[1])}}>{paintRust(g[0], `${i}_${j}`)}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

// ---------------------------------------------------------------- S10-1: the declaration's outline as nested brackets
const UNITS: [string, string | null][] = [['cycles', '8.52s'], ['ticks', '9.16s'], ['ms', '9.96s'], ['KiB', '10.56s'], ['ns', null], ['us', null], ['s', null], ['min', null], ['h', null], ['B', null], ['MiB', null]];
export const F32: React.FC = () => {
  const S = useS();
  const chip = (t: string, k: string, c: string = C.lilac) => (
    <span key={t} style={{display: S.on(k) ? 'inline-block' : 'none', opacity: S.lin(k, 8), transform: `translateY(${(1 - S.ease(k, 10)) * 14}px)`}}><Pill c={c} s={26} mono>{t}</Pill></span>
  );
  const box = (k: string, label: string, style: React.CSSProperties, children?: React.ReactNode) => S.on(k) ? (
    <div style={{position: 'absolute', boxSizing: 'border-box', borderRadius: 16, border: `2.5px dashed ${rgba(C.lilac, 0.6)}`, background: rgba(C.lilac, 0.04), opacity: S.lin(k, 10), padding: '44px 20px 12px', ...style}}>
      <div style={{position: 'absolute', left: 20, top: 8, ...txt(26, 700, C.lilac, true)}}>{label}</div>
      {children}
    </div>
  ) : null;
  const err = S.ease('33.84s', 12);
  return (
    <>
      <In at="1.12s" x={100} y={175} w={1720} h={700} from="fade">
        <div style={{width: 1720, height: 700, boxSizing: 'border-box', borderRadius: 22, border: `3px solid ${rgba(C.lilac, 0.8)}`, background: rgba(C.lilac, 0.04)}}>
          <div style={{...txt(30, 700, C.lilac, true), padding: '10px 22px'}}>rsk::app! {'{'}</div>
          <div style={{position: 'absolute', left: 22, bottom: 6, ...txt(30, 700, C.lilac, true)}}>{'}'}</div>
        </div>
      </In>
      {box('1.12s', 'header', {left: 140, top: 228, width: 1640, height: 140},
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
          {chip('target = qemu_mps2_an386 | nrf52840', '12.72s')}{chip('profile = Ravenscar', '13.52s')}{chip('operating_duration', '15.52s')}{chip('safe_state', '16.48s')}{chip('log_capacity', '18.72s')}
        </div>)}
      {box('2.08s', 'partition', {left: 140, top: 384, width: 1640, height: 340},
        <>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
            {chip('level', '20.96s')}{chip('crate', '21.76s')}{chip('code ram stack', '22.56s')}{chip('fault overrun deadline_miss', '24.16s')}{chip('peripherals', '25.20s')}
          </div>
          <div style={{position: 'absolute', left: 20, right: 20, top: 120, height: 200, boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${rgba(C.lilac, 0.35)}`, padding: '12px 16px'}}>
            <div style={{display: 'flex', gap: 12}}>{chip('resource', '27.84s')}{chip('state', '28.80s')}{chip('signal', '30.16s')}{chip('task', '30.72s')}</div>
            {S.on('31.76s') ? (
              <div style={{marginTop: 16, opacity: S.lin('31.76s', 10)}}>
                <span style={{...txt(26, 500, C.text, true), position: 'relative', display: 'inline-block'}}>{paintRust('task tick (periodic, period = 10.ms(), deadline = 10.ms(), budget = 1.ms());', 'e')}
                  <span style={{position: 'absolute', left: 0, bottom: -6, height: 5, width: `${err * 100}%`, background: C.red, borderRadius: 3}} />
                </span>
                <div style={{...txt(26, 700, C.red, true), marginTop: 12, opacity: S.lin('35.76s', 10)}}>error: [PR-03] a Task declares exactly one Priority</div>
              </div>
            ) : null}
          </div>
        </>)}
      {box('3.04s', 'protocols', {left: 140, top: 740, width: 520, height: 90})}
      {box('3.92s', 'endpoints', {left: 700, top: 740, width: 520, height: 90})}
      {box('4.88s', 'chains', {left: 1260, top: 740, width: 520, height: 90})}
      {/* the shelf of units */}
      {S.on('7.52s') ? (
        <div style={{position: 'absolute', left: 100, top: 912, display: 'flex', gap: 14, alignItems: 'flex-end'}}>
          <span style={{...txt(28, 700, C.dim), marginRight: 8, opacity: S.lin('7.52s', 8)}}>units</span>
          {UNITS.map(([u, k], i) => {
            const lift = k ? S.ease(k, 8) : 0;
            return <span key={u} style={{opacity: S.lin('7.52s', 8, i * 2), transform: `translateY(${-14 * lift}px)`}}><Pill c={C.amber} s={28} mono solid={lift > 0.5}>{u}</Pill></span>;
          })}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S10-2: one bare number laid on two rulers
const L33: Seg[][] = [
  ['rsk::app! {'],
  ['    target = ', ['qemu_mps2_an386', 'qemu'], ', profile = Ravenscar, operating_duration = ', ['100.ms()', 'hund'], ','],
  ['    safe_state = ', ['crate::halt', 'halt'], ', log_capacity = 16;'],
  [],
  ['    partition main (', ['level = C', 'lc'], ', crate = tutorial_part, code = ', ['32.KiB()', 'k32'], ', ram = ', ['32.KiB()', 'k32'], ', stack = ', ['4.KiB()', 'k4'], ','],
  ['                    ', ['fault = RESTART_PARTITION, overrun = END_JOB, deadline_miss = RECORD_ONLY', 'resp'], ','],
  ['                    mit_threshold = 10) {'],
  ['        peripherals = [];'],
  ['        ', ['state tick.count: u32 = 0;', 'state']],
  ['        task tick (periodic, ', ['period = 10', 'per'], ['.ms()', 'unit'], ', ', ['deadline = 10.ms()', 'dl'], ', ', ['budget = 1.ms()', 'bud'], ', ', ['priority = 1', 'prio'], ');'],
  ['    }'],
  ['}'],
];
export const F33: React.FC = () => {
  const S = useS();
  const KEYS: Record<string, string> = {qemu: '3.60s', hund: '5.32s', halt: '7.20s', lc: '10.40s', k32: '11.28s', k4: '14.32s', resp: '16.24s', state: '24.48s', per: '26.84s', dl: '28.48s', bud: '30.24s', prio: '31.76s'};
  const order = Object.keys(KEYS);
  let cur = '';
  order.forEach(k => { if (S.on(KEYS[k])) cur = k; });
  const band = (k: string) => {
    if (k === 'unit') return 0;
    if (k === 'per' && S.on('33.84s')) return S.lin('33.84s', 8);
    if (!S.on(KEYS[k])) return 0;
    const p = S.lin(KEYS[k], 8);
    return S.on('33.28s') ? 0.25 * p : k === cur ? p : 0.35 * p;
  };
  const fall = S.ease('33.84s', 18);
  const vis = (i: number) => i <= 2 || i === 11 ? S.lin('2.88s', 10) : i <= 7 || i === 10 ? S.lin('9.36s', 10) : i === 8 ? S.lin('19.76s', 10) : S.lin('25.28s', 10);
  const TOP = 170, LH = 24 * 1.6;
  const lineY = (i: number) => TOP + 14 + i * LH + LH / 2;
  const NOTES: [string, number, string, React.ReactNode][] = [
    ['3.60s', 1, 'a', 'QEMU'], ['5.32s', 1, 'b', 'runs 100 ms'], ['7.20s', 2, 'c', 'then calls halt'],
    ['10.40s', 4, 'd', 'level C'], ['11.28s', 4, 'e', '32 KiB each'], ['14.32s', 4, 'f', '4 KiB stack'],
    ['16.24s', 5, 'g', 'three responses'], ['24.48s', 8, 'h', <>only <span style={{fontFamily: MONO, color: C.text}}>tick</span> touches it:<br />no lock</>],
  ];
  const noteY = [196, 236, 276, 330, 370, 410, 450, 494];
  // the rulers
  const RX0 = 160, RX1 = 1700;
  const msx = axis(RX0, RX1, 0, 12);
  return (
    <>
      <SegCode x={40} y={TOP} w={1550} s={24} lines={L33} vis={vis} band={band} bandC={k => k === 'per' && S.on('33.84s') ? C.red : C.amber}
        seg={k => k === 'unit' ? {transform: `translate(${fall * 30}px, ${fall * 120}px) rotate(${fall * 30}deg)`, opacity: 1 - fall, color: C.amber} : k === 'per' && S.on('33.84s') ? {color: mix(C.text, C.red, S.lin('33.84s', 8))} : {}} />
      <Svg>
        {NOTES.map(([k, li], i) => S.on(k) ? <line key={i} x1={1592} y1={lineY(li)} x2={1612} y2={noteY[i] + 15} stroke={C.dim} strokeWidth={2} opacity={S.lin(k, 8) * (S.on('33.28s') ? 0.5 : 1)} /> : null)}
      </Svg>
      {NOTES.map(([k, , id, t], i) => <Lb key={id} at={k} x={1620} y={noteY[i]} s={24} c={C.amber} wt={700} wrap w={280} dim="33.28s">{t}</Lb>)}
      {/* the caret under the bare 10 */}
      {S.on('35.68s') ? <Svg><polygon points="622,602 610,624 634,624" fill={C.red} opacity={S.lin('35.68s', 8)} transform={`translate(0, ${(1 - S.ease('35.68s', 10)) * 20})`} /></Svg> : null}
      {/* two rulers */}
      {S.on('38.00s') ? (
        <Svg>
          <g opacity={S.lin('38.00s', 10)}>
            <line x1={RX0} y1={760} x2={RX1} y2={760} stroke={C.dim} strokeWidth={3} />
            {range(0, 13).map(t => <line key={t} x1={msx(t)} y1={752} x2={msx(t)} y2={768} stroke={C.dim} strokeWidth={2} />)}
            <rect x={RX0} y={712} width={(msx(10) - RX0) * S.ease('38.00s', 20)} height={34} rx={6} fill={rgba(C.amber, 0.5)} stroke={C.amber} strokeWidth={2} />
            <Tx x={RX0 - 20} y={770} a="end" s={28} c={C.text}>ms</Tx>
            <Tx x={msx(10)} y={800} s={26} c={C.amber} mono>10 ms</Tx>
          </g>
        </Svg>
      ) : null}
      {S.on('39.44s') ? (
        <Svg>
          <g opacity={S.lin('39.44s', 10)}>
            <line x1={RX0} y1={880} x2={RX1} y2={880} stroke={C.dim} strokeWidth={3} />
            <rect x={RX0} y={842} width={2} height={34} fill={C.red} />
            <Tx x={RX0 - 20} y={890} a="end" s={28} c={C.text}>ticks</Tx>
            <Tx x={RX0 + 20} y={866} a="start" s={26} c={C.red} mono>10 ticks</Tx>
            <Tx x={RX0 + 170} y={866} a="start" s={26} c={C.dim} w={600}>= 0.4 µs at 25 MHz</Tx>
          </g>
        </Svg>
      ) : null}
      <Lb at="44.52s" x={960} w={1200} center y={930} s={34} c={C.amber} wt={800}>every number carries its unit</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S10-3: the context as an issued kit with one item; ten Ts
const BODY = ['tutorial_decl::rsk_partition_main!();', '', 'pub fn tick(mut cx: rsk_ctx::Tick) {', '    cx.count.with(|c| *c = c.saturating_add(1));', "    rsk::debug(&[b'T']);", '}'];
const HALT = ['// system crate (abridged)', 'pub fn halt() -> ! {', '    let n = tutorial_part::rsk_state::TICK_COUNT.peek();', '    hw::semihosting_write(b"\\nRSK-SAFE-STATE\\n");', '    hw::semihosting_exit(if n == 10 { 0 } else { 1 });', '}'];
export const F34: React.FC = () => {
  const S = useS();
  const bvis = (i: number) => i === 0 ? S.lin('2.24s', 10) : i === 3 ? S.lin('13.48s', 10) : i === 4 ? S.lin('18.00s', 10) : i === 1 ? 0 : S.lin('4.00s', 10);
  const hvis = (i: number) => S.lin('19.04s', 10, i * 2);
  const hhl = S.on('26.56s') ? [4] : S.on('23.36s') ? [3] : S.on('21.80s') ? [2] : [];
  const SX = axis(240, 1700, 0, 100);
  const pair = S.ease('33.84s', 16);
  const halted = S.ease('28.32s', 10);
  return (
    <>
      {S.on('2.24s') ? <Rust x={100} y={170} w={860} s={26} lines={BODY} vis={bvis} title="part/src/lib.rs" o={S.lin('2.24s', 8)} hl={S.on('13.48s') && !S.on('18.00s') ? [3] : []} /> : null}
      {/* the issued kit: cx */}
      <In at="6.72s" x={1000} y={170} w={430} h={300} from="left">
        <div style={{width: 430, height: 300, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.06), padding: '12px 18px'}}>
          <div style={{...txt(30, 700, C.lilac, true)}}>cx</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 12}}>
            {range(0, 6).map(i => {
              const fill = i === 0 ? S.ease('11.28s', 12) : 0;
              return <div key={i} style={{height: 90, borderRadius: 10, border: `2.5px dashed ${rgba(C.dim, 0.6)}`, background: rgba(C.lilac, 0.3 * fill), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text, true)}}><span style={{opacity: fill, color: C.text}}>count</span></div>;
            })}
          </div>
        </div>
      </In>
      {/* the saturating gauge */}
      {S.on('13.48s') ? (
        <Svg>
          <g opacity={S.lin('13.48s', 10)}>
            <path d="M1500,400 A140,140 0 0 1 1780,400" fill="none" stroke={C.line} strokeWidth={16} />
            <path d="M1500,400 A140,140 0 0 1 1780,400" fill="none" stroke={C.amber} strokeWidth={16} strokeDasharray="440 440" strokeDashoffset={0} opacity={0.6} />
            <line x1={1640} y1={400} x2={1640 + 130 * Math.cos(-0.12 + 0.04 * Math.sin(S.f / 3))} y2={400 - 130 * Math.sin(0.12)} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
            <circle cx={1640} cy={400} r={10} fill={C.text} />
          </g>
        </Svg>
      ) : null}
      <Lb at="13.48s" x={1640} w={300} center y={420} s={26} c={C.amber} mono>u32::MAX</Lb>
      <Lb at="13.48s" x={1640} w={320} center y={210} s={26} c={C.text}>+1 stays pinned</Lb>
      {/* the safe state */}
      {S.on('19.04s') ? <Rust x={100} y={530} w={960} s={26} lines={HALT} vis={hvis} hl={hhl} border={mix(C.lilac, C.copper, halted)} title="system/src/lib.rs" o={S.lin('19.04s', 8)} /> : null}
      <Lb at="28.32s" x={1100} y={540} s={28} c={C.copper}>runs privileged</Lb>
      {S.on('28.32s') ? <Svg><Hull x={1110} y={600} w={300} h={130} c={C.sand} o={S.lin('28.32s', 8) * (1 - 0.6 * S.ease('30.68s', 12))} /><Tx x={1260} y={676} s={28} c={C.sand} o={1 - 0.6 * S.ease('30.68s', 12)}>main</Tx></Svg> : null}
      <Lb at="30.68s" x={1440} y={650} s={26} c={C.dim}>stopped</Lb>
      {/* ten T's paired with ten Releases */}
      {S.on('31.48s') ? (
        <Svg>
          <g opacity={S.lin('31.48s', 10)}>
            <line x1={SX(0)} y1={960} x2={SX(100)} y2={960} stroke={C.line} strokeWidth={3} />
            <Ticks px={SX} y={970} ts={[0, 50, 100]} s={24} />
            {range(0, 10).map(i => <Up key={i} x={SX(i * 10)} y={960} h={56} o={S.lin('31.48s', 6, i * 2)} />)}
            {range(0, 10).map(i => {
              const x = lerp(SX(i * 10) + 60 + i * 10, SX(i * 10) + 2, pair);
              return <g key={'t' + i} opacity={S.lin('31.48s', 6, 8 + i * 2)}>
                <rect x={x - 18} y={818 + 20 * pair} width={36} height={40} rx={6} fill={rgba(C.sand, 0.8)} />
                <text x={x} y={848 + 20 * pair} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={800} fontSize={28}>T</text>
              </g>;
            })}
          </g>
        </Svg>
      ) : null}
      <Lb at="33.84s" x={1740} y={850} s={40} c={C.green} wt={800}>10 = 10</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S10-4: a new module berthing with five umbilicals
export const F35: React.FC = () => {
  const S = useS();
  const glide = S.ease('11.60s', 40);
  const MX = lerp(140, 620, glide), MY = lerp(900, 730, glide);
  const ROWS: [string, React.ReactNode][] = [
    ['15.60s', 'members'],
    ['16.56s', <span style={{fontFamily: MONO, color: C.text}}>[workspace.metadata.rsk.crates]</span>],
    ['17.84s', <><span style={{fontFamily: MONO, color: C.text}}>qemu-mps2</span> feature</>],
    ['20.56s', <><span style={{fontFamily: MONO, color: C.copper}}>app-&lt;name&gt;</span> in <span style={{fontFamily: MONO, color: C.copper}}>rsk-entry</span><br /><span style={{color: C.copper, fontSize: 24}}>the one edit outside apps/</span></>],
    ['23.80s', 'bin enables it'],
  ];
  const PORTS: [number, number][] = [[1080, 642], [1190, 642], [1300, 642], [1675, 626], [1410, 642]];
  const lights = S.ease('23.80s', 12);
  const blink = S.on('27.92s') ? 0.5 + 0.5 * Math.cos((S.f - S.at('27.92s')) / 4) : 0;
  return (
    <>
      <In at="0.16s" x={100} y={170} w={820} h={350} from="left">
        <SBox c={C.copper} w={820} h={350} pad="16px 24px">
          <div style={{...txt(32, 800, C.copper, true)}}>bin/</div>
          <div style={{...txt(26, 600, C.dim, true), marginTop: 14}}>main.rs</div>
          <div style={{...txt(28, 600, C.text, true), marginTop: 4}}>{paintRust('use rsk_entry as _;', 'u')}</div>
          <div style={{...txt(26, 600, C.dim, true), marginTop: 22, opacity: S.lin('5.60s', 10)}}>build.rs</div>
          <div style={{display: 'flex', gap: 12, marginTop: 8, opacity: S.lin('5.60s', 10)}}>
            {['../gen', '-Tlink.x', '--nmagic'].map((t, i) => <Pill key={t} c={S.on('7.20s', i * 3) ? C.lilac : C.slate} s={28} mono>{t}</Pill>)}
          </div>
          <div style={{...txt(26, 600, C.dim), marginTop: 14, opacity: S.lin('7.20s', 10)}}>points the linker at the generated files</div>
        </SBox>
      </In>
      <Fly at="8.96s" x0={100} y0={620} x={120} y={545} arc={0}>
        <div style={{...txt(26, 600, rgba(C.text, 0.6), true)}}>copy from apps/hil-stimulus/bin/build.rs</div>
      </Fly>
      {/* the workspace */}
      <Svg>
        <Hull x={1000} y={170} w={820} h={470} c={C.slate} o={S.lin('0.16s', 12)} fill={0.05} />
        <Hull x={1560} y={470} w={240} h={150} c={C.copper} o={S.lin('0.16s', 12)} fill={0.2} />
        <Tx x={1680} y={555} s={26} c={C.copper} mono>rsk-entry</Tx>
        {/* umbilicals */}
        {S.on('11.60s') ? ROWS.map(([k], i) => {
          const p = S.ease(k, 16);
          if (p <= 0) return null;
          const [px, py] = PORTS[i];
          const ax = MX + 60 + i * 70, ay = MY;
          const d = i === 3 ? `M${MX + 420},${MY + 60} C${MX + 900},${MY + 200} 1700,${MY + 120} ${px},${py + 4}` : `M${ax},${ay} C${ax},${ay - 60} ${px},${py + 60} ${px},${py + 4}`;
          const col = i === 1 && blink > 0 ? mix(C.hull, C.amber, blink) : i === 3 ? C.copper : C.hull;
          return <path key={i} d={d} fill="none" stroke={col} strokeWidth={6} strokeDasharray="2000 2000" strokeDashoffset={2000 * (1 - p)} strokeLinecap="round" />;
        }) : null}
        {PORTS.map(([x, y], i) => S.on(ROWS[i][0]) ? <g key={i}><circle cx={x} cy={y} r={18} fill={C.bg} stroke={i === 3 ? C.copper : C.hull} strokeWidth={3} /><Tx x={x} y={y + 9} s={24} c={C.text}>{i + 1}</Tx></g> : null)}
        {/* the new module */}
        <Hull x={MX} y={MY} w={420} h={170} c={C.sand} o={S.lin('11.60s', 10)} fill={0.08 + 0.2 * lights} />
        {S.on('11.60s') ? ['decl/', 'part/', 'system/', 'bin/'].map((t, i) => (
          <g key={t} opacity={S.lin('11.60s', 10)}>
            <rect x={MX + 18 + (i % 2) * 196} y={MY + 22 + Math.floor(i / 2) * 68} width={186} height={56} rx={8} fill={rgba(C.sand, 0.1 + 0.25 * lights)} stroke={C.sand} strokeWidth={2} />
            <Tx x={MX + 111 + (i % 2) * 196} y={MY + 60 + Math.floor(i / 2) * 68} s={26} c={C.text} mono>{t}</Tx>
          </g>
        )) : null}
      </Svg>
      <Lb at="0.16s" x={1030} y={190} s={28} c={C.slate}>workspace</Lb>
      <Illus x={1620} y={186} at="11.60s" />
      {ROWS.map(([k, t], i) => (
        <In key={k} at={k} x={1030} y={244 + i * 70 + (i > 3 ? 30 : 0)} w={520} from="left">
          <div style={{display: 'flex', gap: 14, alignItems: 'flex-start'}}>
            <span style={{...txt(26, 800, i === 3 ? C.copper : C.hull), width: 30}}>{i + 1}</span>
            <span style={{...txt(26, 600, i === 1 && blink > 0 ? mix(C.text, C.amber, blink) : C.text), whiteSpace: 'normal'}}>{t}</span>
          </div>
        </In>
      ))}
      <Lb at="26.56s" x={100} y={930} s={30} c={C.text}>the existing apps show the pattern</Lb>
      <Lb at="27.92s" x={620} y={930} s={30} c={C.amber}>· expect to adjust a name</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S10-5: Release instants counted on a 100 ms strip (pause)
export const F36: React.FC = () => {
  const S = useS();
  const SX0 = 160, SX1 = 1600;
  const shorten = S.ease('33.40s', 20);
  const end = lerp(100, 95, shorten);
  const px = (t: number) => SX0 + (t / 100) * (SX1 - SX0);
  const relT = (i: number) => i === 0 ? '26.04s' : i === 1 ? '27.64s' : i === 2 ? '28.32s' : null;
  const relOn = (i: number) => {
    const k = relT(i);
    if (k) return S.lin(k, 6);
    const f = lerp(S.at('28.32s'), S.at('29.80s'), (i - 2) / 12);
    return clamp01((S.f - f) / 6);
  };
  const old = 1 - shorten, nw = S.ease('33.40s', 20, 8);
  const qO = S.lin('21.52s', 8) * (1 - S.lin('32.44s', 10));
  const per7 = S.on('19.56s');
  const del = S.ease('38.32s', 14);
  const tN = S.on('12.40s') ? Math.min(10, (S.f - S.at('12.40s')) / 3.3) : 0;
  return (
    <>
      <In at="1.36s" x={100} y={180} w={560} h={400} from="left">
        <SBox c={C.lilac} w={560} h={400} pad="14px 24px" s={28}>
          <div style={{...txt(28, 800, C.lilac, true)}}>summary.txt</div>
          {[['code', '0x00030000'], ['RAM', '0x20008000'], ['each', '32 KiB'], ['stack', '4 KiB']].map(([a, b]) => (
            <div key={a} style={{display: 'flex', gap: 20, marginTop: 14}}><span style={{...txt(28, 600, C.dim), width: 90}}>{a}</span><span style={{...txt(28, 600, C.text, true)}}>{b}</span></div>
          ))}
          <div style={{...txt(28, 600, C.text), marginTop: 14}}><span style={{fontFamily: MONO, color: C.text}}>tick</span> on vector <span style={{fontFamily: MONO, color: C.text}}>36</span></div>
        </SBox>
      </In>
      <In at="1.36s" x={720} y={190} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Pill c={S.on('5.28s') ? C.amber : C.lilac} s={34} mono>{S.on('5.28s') ? '250,000 ticks' : '10.ms()'}</Pill>
        </div>
      </In>
      <Lb at="10.00s" x={720} y={270} s={30} c={C.text}>10 ms × 25 MHz = 250,000</Lb>
      <In at="10.00s" d={6} x={720} y={330} from="left"><div style={{display: 'flex', gap: 14, alignItems: 'center'}}><Pill c={C.lilac} s={28} mono>1.ms()</Pill><span style={{...txt(30, 700, C.dim)}}>⇒</span><Pill c={C.amber} s={28} mono>25,000 cycles</Pill></div></In>
      {/* the run */}
      <Console x={1080} y={420} w={740} h={260} text="TTTTTTTTTT" n={tN} s={34} o={S.lin('12.40s', 8)} lines={[...(S.on('14.64s') ? [{t: 'RSK-SAFE-STATE', c: C.copper}] : []), ...(S.on('16.08s') ? [{t: 'exit 0', c: C.green}] : [])]} />
      <Lb at="13.60s" x={1700} y={500} s={40} c={C.sand} wt={800}>10</Lb>
      {/* the question */}
      {S.on('17.41s') ? (
        <div style={{position: 'absolute', left: 100, top: 630, opacity: S.lin('17.41s', 8) * (1 - S.lin('32.44s', 10))}}>
          <Pill c={per7 ? C.amber : C.lilac} s={34} mono>period = {per7 ? '7.ms()' : '10.ms()'}</Pill>
        </div>
      ) : null}
      {S.on('21.52s') ? <div style={{position: 'absolute', left: 100, top: 720, opacity: qO, ...txt(40, 800, C.amber)}}>how many <span style={{fontFamily: MONO, color: C.amber}}>T</span>s?</div> : null}
      <Ring x={1760} y={190} />
      {/* the strip */}
      {S.on('26.04s') ? (
        <Svg>
          <g opacity={S.lin('26.04s', 8)}>
            <line x1={SX0} y1={930} x2={px(end)} y2={930} stroke={C.dim} strokeWidth={3} />
            <Tx x={SX0} y={972} s={24} c={C.dim} mono>0</Tx>
            <Tx x={px(end)} y={972} s={24} c={C.dim} mono>{shorten > 0.5 ? '95 ms' : '100 ms'}</Tx>
            {range(0, 15).map(i => <Up key={i} x={px(i * 7)} y={930} h={70} o={relOn(i) * old} />)}
            {range(0, 15).filter(i => [1, 2, 14].includes(i)).map(i => <Tx key={'l' + i} x={px(i * 7)} y={840} s={24} c={C.amber} mono o={relOn(i) * old}>{i * 7}</Tx>)}
            {range(0, 10).map(i => <Up key={'n' + i} x={px(i * 10)} y={930} h={70} o={nw} />)}
          </g>
        </Svg>
      ) : null}
      {S.on('31.20s') ? <div style={{position: 'absolute', left: 1660, top: 840, ...txt(64, 800, C.amber, true), opacity: S.lin('31.20s', 8)}}>{S.on('36.52s') ? '10' : '15'}</div> : null}
      {/* delete the budget */}
      {S.on('38.32s') ? (
        <div style={{position: 'absolute', left: 100, top: 722, opacity: S.lin('38.32s', 8)}}>
          <div style={{...txt(24, 500, C.text, true), whiteSpace: 'pre'}}>
            <span style={{color: C.text}}>{paintRust('task tick (periodic, period = 10.ms(), deadline = 10.ms(), ', 'a')}</span>
            <span style={{color: C.text, display: 'inline-block', maxWidth: `${(1 - del) * 330}px`, overflow: 'hidden', verticalAlign: 'bottom', background: rgba(C.red, 0.25)}}>{paintRust('budget = 1.ms(), ', 'b')}</span>
            <span style={{color: C.text}}>{paintRust('priority = 1);', 'c')}</span>
          </div>
          <div style={{...txt(26, 700, C.red, true), marginTop: 12, opacity: S.lin('41.76s', 10)}}>requires budget = … (PR-27: the required attributes are declared up front)</div>
        </div>
      ) : null}
      <Sequence from={S.at('26.04s')}><Audio src={staticFile('sfx/chime.mp3')} volume={0.5} /></Sequence>
    </>
  );
};
