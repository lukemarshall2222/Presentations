// Scenes for section 7: Walls in memory (S7-1, S7-2, S7-3)
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Bug, EvCard, Rig, RRow, Verdict, EarlierMark, lerp, clamp01, bump, mix, txt} from '../motifs';

// the memory map: regions top to bottom
const MX = 120, MW = 320;
const REG = [
  {k: 'kram', t: 'Kernel RAM', c: C.copper, y: 250, h: 90},
  {k: 'p0', t: 'part0 RAM', c: C.sky, y: 350, h: 150},
  {k: 'p1', t: 'part1 RAM', c: C.sand, y: 510, h: 150},
  {k: 'p2', t: 'part2 RAM', c: C.rose, y: 670, h: 150},
  {k: 'per', t: 'peripheral windows', c: C.slate, y: 830, h: 70},
  {k: 'ro', t: 'read-only window', c: C.slate, y: 910, h: 70},
];
const GUARD = 28; // the band under each Partition's stack
const MemMap: React.FC<{x?: number; s?: number; o?: number; guards?: boolean}> = ({x = MX, s = 1, o = 1, guards = true}) => (
  <g opacity={o} transform={`translate(${x},${250 * (1 - s)}) scale(${s})`}>
    {REG.map(r => (
      <g key={r.k}>
        <rect x={0} y={r.y} width={MW} height={r.h} rx={8} fill={rgba(r.c, r.k === 'kram' ? 0.4 : 0.14)} stroke={r.c} strokeWidth={2.5} strokeDasharray={r.k === 'ro' ? '8 6' : undefined} />
        <Tx x={16} y={r.y + 34} s={24} c={r.k === 'kram' ? C.text : r.c} a="start">{r.t}</Tx>
        {r.k.startsWith('p') && r.k !== 'per' ? <rect x={10} y={r.y + r.h - GUARD - 48} width={MW - 20} height={44} rx={5} fill={rgba(r.c, 0.3)} /> : null}
        {r.k.startsWith('p') && r.k !== 'per' ? <Tx x={MW - 20} y={r.y + r.h - GUARD - 18} s={22} c={C.text} a="end" w={600}>stack</Tx> : null}
      </g>
    ))}
  </g>
);

// ------------------------------------------------------------ S7-1: stencils that never share a writable byte; hatching under each stack (lines)
export const F32: React.FC = () => {
  const S = useS();
  const parts = ['p0', 'p1', 'p2'];
  const stencilAt = ['2.88s', '9.84s', '10.80s'];
  const fxOn = S.on('18.48s') && !S.on('21.48s');
  const hatched = S.on('18.48s');
  const grow = S.ease('21.36s', 20);
  const p1 = REG[2];
  return (
    <>
      <H color={C.verus}>What the MPU views guarantee</H>
      <Svg>
        <G at="0.20s"><MemMap /></G>
        {/* the stencils */}
        {parts.map((pk, i) => {
          if (!S.on(stencilAt[i])) return null;
          const r = REG.find(q => q.k === pk)!;
          const slide = S.ease(stencilAt[i], 16);
          const active = i === 2 || !S.on(stencilAt[i + 1] ?? '99s');
          const o = active ? 1 : 0.35;
          const stop = S.on('12.24s') ? 1 : 0;
          return (
            <g key={pk} opacity={o} transform={`translate(${(1 - slide) * 400},0)`}>
              <rect x={MX - 10} y={r.y - 4} width={MW + 20} height={r.h + 8} rx={10} fill={rgba(r.c, 0.22)} stroke={r.c} strokeWidth={4} />
              <rect x={MX - 10} y={830 - 4} width={MW + 20} height={78} rx={10} fill={rgba(r.c, 0.12)} stroke={r.c} strokeWidth={3} strokeDasharray="5 5" />
              <rect x={MX - 10} y={910 - 4} width={MW + 20} height={78} rx={10} fill={rgba(r.c, 0.12)} stroke={r.c} strokeWidth={3} strokeDasharray="5 5" />
              {stop && active ? <line x1={MX - 30} y1={345} x2={MX + MW + 30} y2={345} stroke={C.copper} strokeWidth={5} /> : null}
            </g>
          );
        })}
        {S.on('15.44s') ? <g opacity={S.lin('15.44s', 8)}><rect x={MX - 14} y={902} width={MW + 28} height={86} rx={12} fill="none" stroke={C.green} strokeWidth={4} /><Tx x={MX + MW + 26} y={956} s={24} c={C.green} a="start">read, no write</Tx></g> : null}
        {/* the hatching, after its window */}
        {hatched && !fxOn ? parts.map(pk => {
          const r = REG.find(q => q.k === pk)!;
          return <g key={pk}>
            <rect x={MX + 10} y={r.y + r.h - GUARD - 2} width={MW - 20} height={GUARD - 2} fill="#20242c" />
            {Array.from({length: 22}, (_, i) => <line key={i} x1={MX + 10 + i * 14} y1={r.y + r.h - 4} x2={MX + 10 + i * 14 + 22} y2={r.y + r.h - GUARD - 2} stroke={rgba(C.slate, 0.8)} strokeWidth={3} />)}
          </g>;
        }) : null}
        {/* an overflow runs into its band and faults */}
        {grow > 0 ? <g>
          <rect x={MX + 10} y={p1.y + p1.h - GUARD - 4} width={MW - 20} height={14 * grow} rx={3} fill={rgba(C.sand, 0.8)} />
          {grow > 0.8 ? <g transform={`translate(${MX + MW / 2},${p1.y + p1.h - GUARD + 10})`} opacity={(grow - 0.8) * 5}>{[0, 45, 90, 135].map(a => <line key={a} x1={-20 * Math.cos(a * Math.PI / 180)} y1={-20 * Math.sin(a * Math.PI / 180)} x2={20 * Math.cos(a * Math.PI / 180)} y2={20 * Math.sin(a * Math.PI / 180)} stroke={C.red} strokeWidth={5} strokeLinecap="round" />)}</g> : null}
        </g> : null}
      </Svg>
      {fxOn ? ['p0', 'p1', 'p2'].map(pk => {
        const r = REG.find(q => q.k === pk)!;
        return (
          <Fx key={pk} x={MX + 10} y={r.y + r.h - GUARD - 2} w={MW - 20} h={GUARD - 2} effects={[lines({colors: [C.slate, '#20242c'], thickness: 5, gap: 9, angle: 45, offset: (S.f - S.at('18.48s')) * 0.6, maskToSourceAlpha: true} as any)]}>
            <div style={{position: 'absolute', inset: 0, background: '#20242c'}} />
          </Fx>
        );
      }) : null}
      {/* what Verus proves, one line at a time */}
      <div style={{position: 'absolute', left: 520, top: 262, width: 370, display: 'flex', flexDirection: 'column', gap: 22}}>
        {([['views share nothing writable', '9.84s'], ['no view grants Kernel memory or a Kernel peripheral', '12.24s'], ['a read-only window isn\'t writable', '15.44s'], ['nothing below a stack is writable', '18.48s']] as [string, string][]).map(([t, k]) => S.on(k) ? (
          <div key={t} style={{...txt(28, 700, C.text), whiteSpace: 'normal', opacity: S.lin(k, 8), borderLeft: `6px solid ${C.verus}`, paddingLeft: 14}}>{t}</div>
        ) : null)}
      </div>
      <Lb at="6.16s" x={520} y={226} s={22} c={C.verus} wt={700} mono>from PartitionLayout::wf</Lb>
      <Lb at="18.48s" x={520} y={660} s={24} c={C.slate} wt={700}>hatched: no write</Lb>
      <Lb at="21.36s" x={520} y={700} s={26} c={C.red} wt={800}>an overflow faults</Lb>
      {/* RBAR and RASR */}
      {(['RBAR', 'RASR'] as string[]).map((w, j) => (
        <In key={w} at="27.76s" d={j * 4} x={920} y={290 + j * 150} w={900}>
          <div style={{...txt(26, 800, C.kani, true), marginBottom: 6}}>{w}</div>
          <div style={{display: 'flex', gap: 3}}>
            {Array.from({length: 32}, (_, i) => {
              const b = 31 - i;
              const fld = j === 1 && S.on('28.96s') ? (b >= 1 && b <= 5 ? 1 : b >= 8 && b <= 15 ? 2 : (b >= 24 && b <= 26) || b === 28 ? 3 : 0) : 0;
              return <div key={i} style={{width: 25, height: 40, borderRadius: 4, background: fld ? rgba(C.kani, 0.55) : rgba(C.kani, 0.1), border: `1.5px solid ${rgba(C.kani, 0.7)}`}} />;
            })}
          </div>
        </In>
      ))}
      {S.on('28.96s') ? ([['access', 2, 30], ['subregions', 16, 24], ['size', 26, 30]] as [string, number, number][]).map(([t, a, b]) => (
        <div key={t} style={{position: 'absolute', left: 920 + a * 28, top: 528, opacity: S.lin('28.96s', 8), ...txt(24, 700, C.kani)}}>{t}</div>
      )) : null}
      <Svg>
        {S.on('28.96s') ? [[920 + 3 * 28, 470], [920 + 19 * 28, 470], [920 + 28 * 28, 470]].map(([x, y], i) => <Draw key={i} d={`M${x},${y + 96} L${x},${760 + i * 16} L${470 + i * 14},${760 + i * 16} L${470 + i * 14},${REG[1].y + 40 + i * 30} L${MX + MW + 12},${REG[1].y + 40 + i * 30}`} p={S.ease('28.96s', 18, 6 + i * 3)} c={rgba(C.kani, 0.6)} w={2.5} len={1400} />) : null}
        {S.on('30.96s') ? <Mark x={1040} y={455} ok c={C.kani} s={1.4} o={S.lin('30.96s', 8)} /> : null}
      </Svg>
      <EvCard x={1000} y={700} w={820} s={26} at="33.28s" ac="33.28s" ah="33.28s" aa="33.28s" file="35.92s" tray={11} lock
        claim="Views share nothing writable, grant no Kernel memory, and nothing below a stack is writable." how={['verus', 'kani']} assumes="the MPU decides as the hardware model says" />
    </>
  );
};

// ------------------------------------------------------------ S7-2: a DMA arrow that bends round the MPU wall
export const F33: React.FC = () => {
  const S = useS();
  const PX = 1000, PY = 430;
  const req = (k: string, ok: boolean, y: number) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 20);
    const x = ok ? lerp(PX - 10, 470, p) : lerp(PX - 10, 860, Math.min(1, p * 1.4));
    return <g><rect x={x - 70} y={y - 20} width={70} height={40} rx={6} fill={ok ? rgba(C.sky, 0.8) : rgba(C.sand, 0.8)} />{p >= 1 || (!ok && p > 0.7) ? <Mark x={x + 20} y={y - 40} ok={ok} s={1.1} /> : null}</g>;
  };
  return (
    <>
      <H color={C.verus}>Buffers, EasyDMA, and Kernel RAM</H>
      <Svg>
        <G at="1.36s">
          <MemMap />
          {[1, 2, 3].map(i => <rect key={i} x={MX - 8} y={REG[i].y - 6} width={MW + 16} height={REG[i].h + 12} rx={12} fill="none" stroke={C.text} strokeWidth={5} />)}
          <rect x={PX} y={PY - 60} width={200} height={120} rx={14} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={3.5} />
          <Tx x={PX + 100} y={PY + 10} s={26} c={C.text}>peripheral</Tx>
        </G>
        <Draw d={`M${PX},${PY + 40} C760,${PY + 40} 620,${REG[1].y - 40} ${MX + MW + 20},${REG[1].y - 10} L${MX + MW - 40},${REG[1].y + 50}`} p={S.ease('2.92s', 24)} c={C.amber} w={5} len={1100} />
        <G at="5.84s"><rect x={850} y={PY - 70} width={26} height={140} rx={6} fill={C.copper} /></G>
        {req('9.52s', true, PY - 20)}
        {req('10.48s', false, PY + 20)}
        {/* Kernel mailbox and a later receive */}
        <G at="29.60s">
          <rect x={560} y={820} width={360} height={90} rx={10} fill={rgba(C.copper, 0.1)} stroke={C.copper} strokeWidth={3} />
          {[0, 1, 2].map(i => <rect key={i} x={576 + i * 112} y={836} width={100} height={58} rx={6} fill="none" stroke={rgba(C.copper, 0.6)} strokeWidth={2} />)}
          <rect x={576} y={lerp(760, 836, S.ease('29.60s', 12))} width={100} height={58} rx={6} fill={rgba(C.sky, 0.8)} />
        </G>
        {S.on('32.84s') ? <rect x={576} y={836 - 70 * S.ease('32.84s', 14)} width={100} height={58} rx={6} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="6 4" /> : null}
        {S.on('27.76s') ? [0, 1, 2, 3].map(i => <circle key={i} cx={MX + 60 + i * 60} cy={REG[1].y + 60 + (i % 2) * 20} r={9} fill={C.sky} opacity={S.lin('27.76s', 6, i * 3)} />) : null}
      </Svg>
      <Lb at="2.92s" x={560} y={470} s={24} c={C.amber} wt={700} w={300} wrap>EasyDMA writes behind the MPU's back</Lb>
      <Lb at="5.84s" x={780} y={PY + 80} s={24} c={C.copper} wt={700} mono>dma_permitted</Lb>
      <Lb at="10.48s" x={780} y={PY + 120} s={24} c={C.dim} wt={600}>only the owner's permitted buffer</Lb>
      {/* the write service's register block */}
      <In at="16.16s" x={1280} y={250} w={540} h={330}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.slate}`, background: C.panel, padding: '12px 20px', position: 'relative'}}>
          <div style={{...txt(26, 800, C.text)}}>EasyDMA write service</div>
          {[['the caller\'s own peripheral', true], ['data registers', true], ['PTR', false], ['MAXCNT', false]].map(([t, ok]: any, i) => {
            const grey = !ok && S.on(i === 2 ? '19.76s' : '20.40s');
            return <div key={t} style={{marginTop: 10, borderRadius: 8, padding: '6px 14px', ...txt(26, 700, grey ? C.dim : C.text, !ok), background: ok ? rgba(C.green, 0.12) : grey ? rgba(C.dim, 0.1) : rgba(C.slate, 0.1), border: `2px solid ${ok ? rgba(C.green, 0.6) : grey ? C.copper : rgba(C.slate, 0.5)}`, textDecoration: grey ? 'line-through' : 'none'}}>{t}</div>;
          })}
        </div>
      </In>
      <Svg>{S.on('21.68s') ? [0, 1, 2, 3].map(i => <Bug key={i} x={1340 + i * 120} y={lerp(700, 630, S.ease('21.68s', 12, i * 3))} s={0.9} crossed={S.lin('21.68s', 8, 14 + i * 3)} o={S.lin('21.68s', 6, i * 3)} />) : null}</Svg>
      <Lb at="21.68s" d={20} x={1280} y={680} s={24} c={C.text} wt={600}>four planted bugs: all caught</Lb>
      <Lb at="29.60s" x={560} y={920} s={24} c={C.copper} wt={700}>Kernel mailbox</Lb>
      <Lb at="32.84s" x={940} y={840} s={24} c={C.text} wt={600} w={300} wrap>the receive copies out exactly what was stored</Lb>
      <Lb at="27.76s" x={MX + MW + 20} y={REG[0].y + 20} s={24} c={C.copper} wt={700}>untouched</Lb>
      <EvCard x={1280} y={740} w={540} s={24} at="12.16s" ac="12.16s" ah="14.32s" aa="14.32s" file="16.16s" tray={12} claim="A transfer is granted only for the owner's permitted buffer." how={['verus', 'kani']} />
      <EvCard x={1280} y={740} w={540} s={24} at="22.80s" ac="22.80s" ah="22.80s" aa="22.80s" file="24.16s" tray={13} claim="The write service reaches only the caller's own peripheral." how={['verus', 'bugs']} />
      <EvCard x={1280} y={740} w={540} s={24} at="32.84s" ac="32.84s" ah="32.84s" aa="32.84s" claim="A message stored in a Kernel mailbox is the one a later receive copies out." how={['verus', 'checker', 'lean']} />
    </>
  );
};

// ------------------------------------------------------------ S7-3: walkers stepping across a forbidden grid; tell-tale threads
const SKIP = [[7, 16], [7, 16, 25], [8, 17, 26]];
const WALK = [{n: 'part0.control', c: C.sky, r: '27 · 25 faults (23 MemManage, 2 BusFault)'}, {n: 'part1.log', c: C.sand, r: '27 · 24 faults'}, {n: 'part2.sampler', c: C.rose, r: '27 · 24 faults'}];
const Walker: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}><circle cx={0} cy={-18} r={8} fill={C.slate} /><rect x={-7} y={-9} width={14} height={20} rx={5} fill={C.slate} /><line x1={-4} y1={10} x2={-7} y2={24} stroke={C.slate} strokeWidth={4} /><line x1={4} y1={10} x2={7} y2={24} stroke={C.slate} strokeWidth={4} /></g>
);
export const F34: React.FC = () => {
  const S = useS();
  const GX = 470, CW = 44, RY = (r: number) => 390 + r * 88;
  const steps = clamp01((S.f - S.at('9.44s')) / (S.at('15.32s') - S.at('9.44s')));
  const cur = Math.floor(steps * 27);
  const fill = S.ease('32.24s', 30), fill4 = S.ease('33.76s', 20);
  return (
    <>
      <H color={C.slate}>On the rig: the access matrix</H>
      <Rig x={100} y={236} w={1720} h={460} at="3.04s" cmd="--isolation">
        <div style={{position: 'relative', height: 400}}>
          {([['read', '4.48s'], ['write', '5.24s'], ['execute', '5.84s']] as [string, string][]).map(([t, k], g) => S.on(k) ? (
            <div key={t} style={{position: 'absolute', left: GX - 100 + g * 9 * CW, top: 14, width: 9 * CW - 6, textAlign: 'center', opacity: S.lin(k, 8), ...txt(26, 800, C.text), borderBottom: `3px solid ${C.slate}`}}>{t}</div>
          ) : null)}
          {S.on('16.96s') ? <div style={{position: 'absolute', left: 22, top: 334, opacity: S.lin('16.96s', 8)}}><Verdict at="16.96s" date="2026-11-29" /></div> : null}
        </div>
      </Rig>
      <Svg>
        {S.on('3.04s', 10) ? WALK.map((w, r) => (
          <g key={w.n} opacity={S.lin('3.04s', 8, 10 + r * 3)}>
            <Tx x={130} y={RY(r) + 8} s={24} c={w.c} a="start" mono>{w.n}</Tx>
            {Array.from({length: 27}, (_, i) => {
              const skipped = SKIP[r].includes(i);
              const done = S.on('9.44s') && i < cur && !skipped;
              const grey = skipped && S.on('15.32s');
              return <rect key={i} x={GX + i * CW} y={RY(r) - 22} width={CW - 6} height={44} rx={5} fill={grey ? rgba(C.dim, 0.35) : done ? rgba(C.red, 0.35) : 'transparent'} stroke={grey ? C.dim : done ? C.red : C.line} strokeWidth={2} />;
            })}
            {S.on('8.36s') && !S.on('15.32s') ? <Walker x={GX + Math.min(26, cur) * CW + CW / 2 - 3} y={RY(r) - 2} /> : null}
          </g>
        )) : null}
      </Svg>
      {S.on('11.08s') && !S.on('15.32s') ? <div style={{position: 'absolute', left: GX - 10 + Math.min(26, cur) * CW, top: 636, ...txt(22, 700, C.red, true)}}>END_JOB</div> : null}
      <Lb at="15.32s" x={GX + 7 * CW - 20} y={640} s={24} c={C.dim} wt={700}>grey: no such window in this configuration, skipped</Lb>
      {S.on('16.96s') ? WALK.map((w, r) => <div key={w.n} style={{position: 'absolute', left: 1280, top: RY(r) + 26, opacity: S.lin('16.96s', 8, r * 3), ...txt(22, 700, C.text, true), textAlign: 'right', width: 520}}>{w.r}</div>) : null}
      {/* DMA requests at the gate */}
      <Svg>
        <G at="18.08s"><rect x={620} y={760} width={22} height={150} rx={6} fill={C.copper} /></G>
        {S.on('20.08s') ? Array.from({length: 5}, (_, i) => {
          const p = S.ease('20.08s', 14, i * 3), b = p < 0.7 ? p / 0.7 : 1 - (p - 0.7) * 0.8;
          return <g key={i}><rect x={lerp(120, 560, b) + 0} y={770 + i * 28} width={50} height={22} rx={4} fill={rgba(C.red, 0.7)} /></g>;
        }) : null}
        {S.on('22.04s') ? [0, 1].map(i => <rect key={i} x={lerp(120, 720, S.ease('22.04s', 16, i * 4))} y={850 + i * 30} width={50} height={22} rx={4} fill={rgba(C.green, 0.8)} />) : null}
      </Svg>
      <Lb at="20.08s" x={660} y={720} s={26} c={C.red} wt={700}>5 of 5 bad requests refused ✗</Lb>
      <Lb at="22.04s" x={800} y={860} s={26} c={C.green} wt={700} w={400} wrap>2 of 2 good ones accepted ✓</Lb>
      <Lb at="18.08s" x={100} y={940} s={24} c={C.dim} wt={600}>EasyDMA requests at the Kernel's gate</Lb>
      {/* the footprint: guard bytes with tell-tale threads */}
      <Svg>
        <G at="28.32s">
          <rect x={1240} y={790} width={90} height={80} rx={6} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
          <rect x={1340} y={790} width={360} height={80} rx={6} fill={rgba(C.amber, 0.08)} stroke={C.amber} strokeWidth={3} />
          <rect x={1710} y={790} width={90} height={80} rx={6} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
          <path d="M1240,800 Q1285,840 1330,800" fill="none" stroke={C.red} strokeWidth={2} />
          <path d="M1710,800 Q1755,840 1800,800" fill="none" stroke={C.red} strokeWidth={2} />
          <rect x={1344} y={794} width={352 * Math.max(fill, fill4)} height={72} rx={4} fill={rgba(C.amber, 0.45)} />
        </G>
      </Svg>
      <Lb at="28.32s" x={1240} y={748} s={24} c={C.text} wt={700}>8 B guard · 64-byte buffer · 8 B guard</Lb>
      <Lb at="32.24s" x={1240} y={884} s={24} c={C.amber} wt={700}>SPIM0: 8 Mbps · 1 Mbps · 125 kbps</Lb>
      <Lb at="33.76s" x={1240} y={922} s={24} c={C.amber} wt={700}>SPIM1: 8 Mbps</Lb>
      <Lb at="36.00s" x={1240} y={962} s={24} c={C.green} wt={700}>threads unbroken: the guards are never touched</Lb>
      <Illus x={1240} y={708} t="illustration" at="28.32s" />
    </>
  );
};
