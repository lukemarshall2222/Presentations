// Scenes for section 13: Interrupts, walls and conversations (S13-1 … S13-6)
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Mark, Strike, axis, Lane, Ticks, Up, Dl, Blk, Span, Plan, Hull, Hatch, Porthole, Rust, lerp, clamp01, mix, bump, txt, TASK} from '../motifs';

// ---------------------------------------------------------------- shared bits for this section
const PERI = ['CMSDK_TIMER0', 'CMSDK_TIMER1', 'CMSDK_UART0', 'CMSDK_DUALTIMER', 'CMSDK_UART1', 'CMSDK_GPIO0'];
/** An event token: a copper-rimmed card that carries the marks printed on it. */
const Token: React.FC<{x: number; y: number; marks: string[]; o?: number}> = ({x, y, marks, o = 1}) => {
  const t = marks.length ? marks.join(' · ') : 'event';
  const w = 40 + t.length * 13.5;
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - 26} width={w} height={52} rx={26} fill={rgba(C.copper, 0.2)} stroke={C.copper} strokeWidth={3} />
      <Tx x={x} y={y + 9} s={24} c={C.copper} w={700}>{t}</Tx>
    </g>
  );
};

// ---------------------------------------------------------------- S13-1: an event token collecting marks on its way to `pulse`
export const F45: React.FC = () => {
  const S = useS();
  const PX = 430, PY = 215, PS = 0.75;
  const BX = (i: number) => 120 + i * 280, BY = 580, BW = 265, BH = 84;
  const DT = 3; // the dual timer's slot in the row
  const own = S.ease('11.20s', 12);
  const lit = {fp1: 1, rp1: 1, fshared: lerp(1, 0.35, own), fkern: lerp(1, 0.35, own), fp0: lerp(1, 0.35, own), fp2: lerp(1, 0.35, own), rkern: lerp(1, 0.35, own), rp0: lerp(1, 0.35, own), rp2: lerp(1, 0.35, own)};
  const kOwn = S.ease('9.44s', 12);
  const px = axis(760, 1760, 0, 40);
  const LY = 940;
  const TX = BX(DT) + BW / 2; // 1092
  // the first token's road: down from the timer, then left, collecting marks, then onto the lane
  const down = S.ease('19.92s', 30);
  const left = S.ease('22.08s', 130);
  const drop = S.ease('26.56s', 14);
  const tokX = lerp(TX, 820, left), tokY = lerp(BY + BH + 20, 770, down);
  const marks: string[] = [];
  if (S.on('22.08s')) marks.push('taken');
  if (S.on('23.12s')) marks.push('t0');
  if (S.on('25.20s')) marks.push('MIT ✓');
  const shutter = S.ease('23.88s', 8) * (1 - S.ease('34.20s', 10));
  // later tokens: 18 ms apart, after the shutter has lifted
  const later = (k: string, t: number) => {
    const p = S.ease(k, 26);
    if (p <= 0 || p >= 1) return null;
    const x = p < 0.3 ? TX : lerp(TX, px(t), (p - 0.3) / 0.5);
    const y = p < 0.3 ? lerp(BY + BH + 20, 770, p / 0.3) : p < 0.8 ? 770 : lerp(770, LY - 40, (p - 0.8) / 0.2);
    return <Token x={x} y={y} marks={['MIT ✓']} />;
  };
  return (
    <>
      <H color={C.sand} at="0.20s">An interrupt-released Task</H>
      <Svg>
        <Plan x={PX} y={PY} s={PS} p={S.ease('1.36s', 24)} lit={lit} ts={34} />
        {/* the row of peripherals */}
        {PERI.map((n, i) => {
          const p = S.ease('1.36s', 14, 10 + i * 3);
          if (p <= 0) return null;
          const owned = i === DT ? S.ease('12.16s', 10) : 0;
          const kern = i === DT ? 0 : kOwn;
          return (
            <g key={n} opacity={p}>
              <rect x={BX(i)} y={BY} width={BW} height={BH} rx={12} fill={rgba(C.slate, 0.12)} stroke={owned > 0 ? mix(C.slate, C.sand, owned) : kern > 0 ? mix(C.slate, C.copper, kern) : C.slate} strokeWidth={3} />
              <Tx x={BX(i) + BW / 2} y={BY + 34} s={24} c={C.slate} mono>{n}</Tx>
              {kern > 0 ? <Tx x={BX(i) + BW / 2} y={BY + 68} s={24} c={C.copper} o={kern}>owned by the Kernel</Tx> : null}
              {owned > 0 ? <Tx x={BX(i) + BW / 2} y={BY + 68} s={24} c={C.sand} o={owned}>owned by part1</Tx> : null}
            </g>
          );
        })}
        {/* the porthole in part1's RAM module, onto the dual timer */}
        {S.on('4.00s') ? (
          <g>
            <line x1={1104} y1={530} x2={TX} y2={BY} stroke={rgba(C.sand, 0.8)} strokeWidth={4} opacity={S.lin('4.00s', 10)} />
            <Porthole x={1104} y={515} r={20} open={lerp(0.4, 1, S.ease('12.16s', 10))} o={S.lin('4.00s', 10)} c={C.sand} />
          </g>
        ) : null}
        {/* the Kernel's blank view of the timer */}
        {S.on('32.16s') ? (
          <g opacity={S.lin('32.16s', 10)}>
            <line x1={330} y1={340} x2={455} y2={430} stroke={C.copper} strokeWidth={3} strokeDasharray="7 6" />
            <rect x={100} y={300} width={230} height={90} rx={12} fill={rgba(C.copper, 0.06)} stroke={C.copper} strokeWidth={3} strokeDasharray="10 7" />
          </g>
        ) : null}
        {/* the intake road */}
        {S.on('19.92s') ? <path d={`M${TX},${BY + BH} L${TX},770 L820,770`} fill="none" stroke={rgba(C.copper, 0.5)} strokeWidth={5} opacity={S.lin('19.92s', 8)} /> : null}
        {shutter > 0 ? <rect x={TX - 46} y={BY + BH + 4} width={92} height={14 + 26 * shutter} rx={4} fill={rgba(C.copper, 0.85)} /> : null}
        {shutter > 0.5 ? <Tx x={TX + 64} y={BY + BH + 34} s={24} c={C.copper} a="start" o={shutter}>line masked</Tx> : null}
        {/* the pulse lane */}
        <Lane x0={760} x1={1760} y={LY} label="pulse" c={TASK.pulse} mono p={S.ease('19.60s', 16)} />
        {S.on('19.60s') ? <Ticks px={px} y={LY + 10} ts={[0, 10, 20, 30, 40]} o={S.lin('19.60s', 12)} s={24} /> : null}
        {S.on('19.92s') && drop < 1 ? <Token x={lerp(tokX, px(1), drop)} y={lerp(tokY, LY - 40, drop)} marks={marks} o={1 - 0.6 * drop} /> : null}
        <Up x={px(1)} y={LY} o={S.lin('26.56s', 6, 10)} />
        <Blk x1={px(1.2)} x2={px(1.9)} y={LY} c={TASK.pulse} p={S.ease('27.20s', 10)} />
        {later('35.60s', 19)}
        <Up x={px(19)} y={LY} o={S.lin('35.60s', 6, 26)} />
        <Blk x1={px(19.2)} x2={px(19.9)} y={LY} c={TASK.pulse} p={S.ease('35.60s', 8, 28)} />
        {later('39.40s', 37)}
        <Up x={px(37)} y={LY} o={S.lin('39.40s', 6, 26)} />
        {/* the Job acknowledges in the timer itself */}
        <Arrow x1={px(1.6)} y1={LY - 48} x2={BX(DT) + 30} y2={BY + BH + 30} at="28.60s" color={TASK.pulse} w={4} bend={-60} dash />
      </Svg>
      {/* tags */}
      <Lb at="11.20s" x={1240} y={300} s={34} c={C.sand}>part1</Lb>
      <In at="13.32s" x={1240} y={380} from="left"><div style={{...txt(28, 600, C.text)}}>4 KiB window at <span style={{...txt(28, 700, C.amber, true)}}>0x40002000</span></div></In>
      <In at="15.16s" x={1240} y={450} from="left"><Pill c={TASK.pulse} s={28} mono>pulse</Pill><span style={{...txt(26, 600, C.dim), marginLeft: 12}}>bound to the timer's interrupt</span></In>
      <In at="17.20s" x={1240} y={512} from="left"><Pill c={C.amber} s={28} mono>mit = 15.ms()</Pill></In>
      <Lb at="28.60s" x={360} y={830} s={28} c={TASK.pulse} mono>TIMER1_INTCLR</Lb>
      <Lb at="28.60s" x={360} y={872} s={24} c={C.dim} wt={600}>written by pulse's Job</Lb>
      <Lb at="32.16s" x={112} y={312} s={24} c={C.copper}>Kernel's view</Lb>
      <Lb at="32.16s" x={112} y={344} s={24} c={C.dim} wt={600}>of the timer: blank</Lb>
      <Lb at="35.60s" x={1300} y={800} s={28} c={C.text} wt={600}>every 18 ms: longer than the MIT</Lb>
      <In at="39.76s" x={1300} y={846} from="fade"><div style={{...txt(28, 700, C.green)}}>every event accepted</div></In>
      <Lb at="19.92s" x={100} y={700} s={28} c={C.copper} wt={700}>the Kernel's intake handler</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S13-2: one worst-case run, with the deadline flag tried at three places
const ORDER = ['control', 'echo', 'sensor', 'pulse', 'filter', 'log', 'sampler'];
export const F46: React.FC = () => {
  const S = useS();
  const out1 = S.lin('16.48s', 12);
  const o1 = 1 - out1;
  // part 1: a timer firing every 10 ms against a 15 ms MIT (drawn qualitatively)
  const simT = interpolateT(S.f, S.at('1.52s'), S.at('10.20s'), 0, 60);
  const ev = [0, 10, 20, 30, 40, 50];
  const rel = [0, 15, 30, 45];
  const px = axis(760, 1760, 0, 60);
  const laneY = (i: number) => 420 + i * 72;
  const nEv = ev.filter(e => e <= simT).length, nRel = rel.filter(r => r <= simT).length;
  const waiting = S.on('1.52s') ? Math.max(0, nEv - nRel) : 0;
  const down = rel.some(r => simT >= r && simT < r + 15) && S.on('1.52s');
  // part 2: the worst case for pulse
  const qx = axis(560, 1760, 0, 16);
  const L2 = {control: 400, sensor: 540, pulse: 690};
  const pushed = S.ease('29.28s', 24);
  const pa = lerp(0.2, 12.3, pushed), pb = lerp(0.7, 12.8, pushed);
  const dlT = S.on('41.68s') ? lerp(10, 15, S.ease('41.68s', 14)) : S.on('33.52s') ? lerp(2, 10, S.ease('33.52s', 14)) : S.on('30.40s') ? lerp(15, 2, S.ease('30.40s', 14)) : 15;
  const red = S.on('30.40s') && !S.on('41.68s') ? 1 : 0;
  const okG = S.ease('41.68s', 10);
  return (
    <>
      <H color={C.sand} at="0.20s">Too often, and why 15 ms</H>
      {o1 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: o1}}>
          <Svg>
            <rect x={100} y={300} width={300} height={66} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} opacity={S.lin('0.20s', 10)} />
            <Tx x={250} y={342} s={24} c={C.slate} mono o={S.lin('0.20s', 10)}>CMSDK_DUALTIMER</Tx>
            <line x1={400} y1={333} x2={630} y2={333} stroke={rgba(C.copper, 0.6)} strokeWidth={5} opacity={S.lin('0.20s', 10)} />
            {S.on('1.52s') ? <rect x={556} y={down ? 300 : 276} width={14} height={down ? 66 : 20} rx={4} fill={C.copper} /> : null}
            {Array.from({length: waiting}, (_, k) => <circle key={k} cx={530 - k * 30} cy={333} r={11} fill={C.slate} stroke={C.amber} strokeWidth={3} />)}
            <Lane x0={760} x1={1760} y={330} label="events" c={C.slate} p={S.ease('1.52s', 12)} s={26} />
            {ev.map(e => simT >= e && S.on('1.52s') ? (
              <g key={e}>
                <line x1={px(e)} y1={330} x2={px(e)} y2={298} stroke={C.slate} strokeWidth={5} />
                <circle cx={px(e)} cy={292} r={8} fill={rel.includes(e) ? C.slate : rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2} />
              </g>
            ) : null)}
            {ORDER.map((t, i) => <Lane key={t} x0={760} x1={1760} y={laneY(i)} label={t} c={TASK[t]} mono s={26} p={S.ease('0.20s', 14, i * 2)} />)}
            {rel.map(r => simT >= r && S.on('1.52s') ? (
              <g key={r}>
                <rect x={px(r)} y={laneY(3) - 60} width={px(r + 15) - px(r)} height={60} fill={rgba(C.amber, 0.08)} stroke={rgba(C.amber, 0.4)} strokeWidth={2} />
                <Up x={px(r)} y={laneY(3)} h={56} />
                <Blk x1={px(r) + 4} x2={px(r + 1.2)} y={laneY(3)} c={TASK.pulse} h={36} />
              </g>
            ) : null)}
            {ORDER.map((t, i) => i === 3 ? null : (
              <g key={t} opacity={S.lin('10.44s', 10, i * 2)}>
                <Dl x={1790} y={laneY(i)} h={50} ok={1} />
                <Mark x={1830} y={laneY(i) - 30} ok s={0.6} />
              </g>
            ))}
            {S.on('0.20s') ? <Ticks px={px} y={laneY(6) + 14} ts={[0, 10, 20, 30, 40, 50, 60]} o={S.lin('0.20s', 12)} /> : null}
            {/* tallies: events against pulse's Jobs */}
            {S.on('7.84s') ? (
              <g opacity={S.lin('7.84s', 10)}>
                <rect x={100} y={700} width={40 * nEv} height={30} rx={6} fill={C.slate} />
                <rect x={100} y={790} width={40 * nRel} height={30} rx={6} fill={TASK.pulse} />
              </g>
            ) : null}
          </Svg>
          <Lb at="1.52s" x={100} y={390} s={26} c={C.dim} wt={600}>fires every 10 ms; MIT 15 ms</Lb>
          <Lb at="6.20s" x={100} y={440} s={28} c={C.amber} wt={700}>early events wait: deferred</Lb>
          <Lb at="7.84s" x={100} y={660} s={26} c={C.slate} wt={700}>timer events</Lb>
          <Lb at="7.84s" x={100} y={750} s={26} c={TASK.pulse} wt={700}>pulse Jobs: fewer</Lb>
          <Lb at="12.56s" x={100} y={880} s={34} c={C.green} wt={800}>the kernel protects the rest</Lb>
          <Illus x={1500} y={260} at="1.52s" />
        </div>
      ) : null}
      {S.on('16.48s') ? (
        <>
          <Svg>
            <Lane x0={560} x1={1760} y={L2.control} label="control" c={TASK.control} mono p={S.ease('16.48s', 14)} />
            <Lane x0={560} x1={1760} y={L2.sensor} label="sensor" c={TASK.sensor} mono p={S.ease('16.48s', 14, 3)} />
            <Lane x0={560} x1={1760} y={L2.pulse} label="pulse" c={TASK.pulse} mono p={S.ease('16.48s', 14, 6)} />
            <Ticks px={qx} y={L2.pulse + 14} ts={[0, 2, 4, 6, 8, 10, 12, 14, 16]} o={S.lin('16.48s', 12)} />
            <Up x={qx(0)} y={L2.pulse} o={S.lin('17.04s', 8)} />
            <Blk x1={qx(pa)} x2={qx(pb)} y={L2.pulse} c={TASK.pulse} p={S.ease('17.04s', 8)} />
            <Blk x1={qx(0.1)} x2={qx(5)} y={L2.sensor} c={TASK.sensor} p={S.ease('23.04s', 20)} />
            <Span xa={qx(0.1)} xb={qx(5)} y={L2.sensor - 60} o={S.lin('23.04s', 10, 10)} label="section held" s={24} />
            <Blk x1={qx(6)} x2={qx(10.5)} y={L2.sensor} c={TASK.sensor} p={S.ease('23.04s', 16, 24)} />
            <Up x={qx(0)} y={L2.control} o={S.lin('29.28s', 8)} />
            <Up x={qx(10)} y={L2.control} o={S.lin('29.28s', 8, 6)} />
            <Blk x1={qx(5)} x2={qx(6)} y={L2.control} c={TASK.control} p={S.ease('29.28s', 10)} />
            <Blk x1={qx(10.5)} x2={qx(11.5)} y={L2.control} c={TASK.control} p={S.ease('29.28s', 10, 8)} />
            <Dl x={qx(dlT)} y={L2.pulse} h={100} o={S.lin('20.44s', 8)} miss={red} ok={okG} />
            {S.on('38.08s') ? <g opacity={S.lin('38.08s', 10)}><line x1={qx(12.8)} y1={L2.pulse} x2={qx(12.8)} y2={L2.pulse + 70} stroke={TASK.pulse} strokeWidth={3} /></g> : null}
            {okG > 0.5 ? <Mark x={qx(15) + 40} y={L2.pulse - 90} ok s={0.8} o={okG} /> : null}
          </Svg>
          <Lb at="17.04s" x={qx(0.9)} y={L2.pulse - 150} s={24} c={TASK.pulse} out="23.04s">{'< 1 ms'}</Lb>
          <Lb at="30.40s" x={qx(2) + 24} y={L2.pulse - 112} s={26} c={C.red} out="33.52s">✗ missed</Lb>
          <Lb at="33.52s" x={qx(10) + 24} y={L2.pulse - 112} s={26} c={C.red} out="41.68s">✗ Analyzer: rejected</Lb>
          <Lb at="38.08s" x={qx(12.8) - 200} y={L2.pulse + 76} s={26} c={TASK.pulse} wt={700}>≈ 12.8 ms (placeholder timing)</Lb>
          <Lb at="46.24s" x={560} y={840} s={36} c={C.green} wt={800}>the deadline you can promise</Lb>
          <In at="51.52s" x={560} y={910} from="up"><div style={{boxSizing: 'border-box', padding: '10px 22px', borderRadius: 12, background: rgba(C.slate, 0.1), border: `2px solid ${rgba(C.slate, 0.6)}`, ...txt(26, 600, C.text)}}>nRF52840: released by a GPIOTE edge on P1.01</div></In>
          <Illus x={100} y={L2.pulse + 40} at="23.04s" />
        </>
      ) : null}
    </>
  );
};
const interpolateT = (f: number, f0: number, f1: number, a: number, b: number) => (f <= f0 ? a : f >= f1 ? b : a + ((f - f0) / (f1 - f0)) * (b - a));

// ---------------------------------------------------------------- S13-3: a stray write rebounding as a colour-split shock
export const F47: React.FC = () => {
  const S = useS();
  const Y0 = 290, Y1 = 740;
  const berth = S.ease('0.32s', 22);
  const seal = S.ease('7.84s', 10);
  const port = S.ease('10.32s', 10);
  const hit = S.on('16.80s');
  const caOn = S.on('16.80s') && !S.on('18.30s');
  const caAmt = caOn ? 6 * bump(clamp01((S.f - S.at('16.80s')) / 45)) : 0;
  const resp = bump(clamp01((S.f - S.at('20.00s')) / 30));
  const slip = S.ease('18.32s', 22);
  const RX = 1300, RW = 480; // the rose module
  const FXX = RX - 30, FXY = Y0 - 30, FXW = RW + 60, FXH = Y1 - Y0 + 60;
  // pulse keeps its rhythm in part1
  const ph = (S.f / 30) % 1.2;
  const rose = (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: C.bg}} />
      <svg width={FXW} height={FXH} style={{position: 'absolute', left: 0, top: 0}}>
        <Hull x={30} y={30} w={RW} h={Y1 - Y0} c={C.rose} fill={lerp(0.14, 0.04, resp)} />
        <rect x={160} y={(Y1 - Y0) / 2 + 2} width={200} height={56} rx={28} fill={rgba(C.rose, lerp(0.85, 0.3, resp))} />
        <text x={260} y={(Y1 - Y0) / 2 + 40} textAnchor="middle" fill={C.bg} fontFamily="Figtree, sans-serif" fontWeight={800} fontSize={26}>a Task</text>
        <text x={60} y={80} fill={C.rose} fontFamily="Figtree, sans-serif" fontWeight={800} fontSize={30}>part2 · level B</text>
      </svg>
    </div>
  );
  return (
    <>
      <H color={C.rose} at="0.20s">A second Partition, and a stray write</H>
      <Svg>
        <Hull x={120} y={Y0} w={480} h={Y1 - Y0} c={C.sky} />
        <Tx x={150} y={Y0 + 50} s={30} c={C.sky} a="start">part0 · level A</Tx>
        <Hull x={700} y={Y0} w={500} h={Y1 - Y0} c={C.sand} />
        <Tx x={730} y={Y0 + 50} s={30} c={C.sand} a="start">part1 · level C</Tx>
        {/* pulse's lane inside part1, keeping its rhythm */}
        <line x1={740} y1={430} x2={1160} y2={430} stroke={C.line} strokeWidth={3} />
        <Tx x={740} y={400} s={24} c={TASK.pulse} a="start" mono>pulse</Tx>
        {[0, 1, 2, 3].map(k => {
          const x = 1160 - ((ph / 1.2) * 110 + k * 110);
          return x > 830 ? <g key={k}><Up x={x} y={430} h={40} /><rect x={x + 3} y={410} width={12} height={20} rx={3} fill={TASK.pulse} /></g> : null;
        })}
        {/* part1's timer porthole */}
        <Porthole x={950} y={Y1} r={26} c={C.slate} />
        <Tx x={950} y={Y1 + 60} s={24} c={C.slate} mono>CMSDK_DUALTIMER</Tx>
        {/* connecting tubes and hatches */}
        <rect x={600} y={500} width={100} height={70} fill={rgba(C.hull, 0.08)} stroke={rgba(C.hull, 0.5)} strokeWidth={2} />
        <Hatch x={650} y={535} h={56} open={1 - seal} lock={seal} />
        {berth > 0 ? <g opacity={berth}>
          <rect x={1200} y={450} width={100} height={70} fill={rgba(C.hull, 0.08)} stroke={rgba(C.hull, 0.5)} strokeWidth={2} />
          <Hatch x={1250} y={485} h={56} open={1 - seal} lock={seal} />
        </g> : null}
        {/* the pass-through port, in the Kernel's copper frame */}
        <rect x={610} y={360} width={80} height={80} rx={10} fill={rgba(C.copper, 0.1 + 0.35 * port)} stroke={C.copper} strokeWidth={5} />
        {[0, 1].map(k => <rect key={k} x={622 + k * 30} y={385} width={24} height={30} rx={4} fill={rgba(C.copper, 0.25 + 0.5 * port)} />)}
      </Svg>
      {/* the rose module, on its own layer for the colour split */}
      {berth > 0 ? (
        <Fx x={FXX + (1 - berth) * 60} y={FXY} w={FXW} h={FXH} effects={caOn && caAmt > 0.05 ? [chromaticAberration({amount: caAmt, angle: 0})] : []} style={{opacity: 1}}>
          {rose}
        </Fx>
      ) : null}
      <Svg>
        {/* the stray write */}
        <Arrow x1={1460} y1={485} x2={1268} y2={485} at="13.76s" color={C.rose} w={6} dur={20} />
        {hit ? <g opacity={1 - S.lin('16.80s', 30, 10)}>
          <circle cx={1262} cy={485} r={20 + 30 * S.lin('16.80s', 12)} fill="none" stroke={C.red} strokeWidth={6} />
        </g> : null}
        {hit ? <rect x={1240} y={449} width={44} height={72} rx={8} fill="none" stroke={C.red} strokeWidth={5} opacity={0.4 + 0.6 * (1 - S.lin('16.80s', 40))} /> : null}
        {/* the slip travels back along the arrow */}
        {slip > 0 ? (
          <g transform={`translate(${lerp(1262, 1560, slip)},${lerp(485, Y0 - 34, slip)})`}>
            <rect x={-150} y={-24} width={300} height={48} rx={10} fill={rgba(C.red, 0.18)} stroke={C.red} strokeWidth={3} />
            <text x={0} y={9} textAnchor="middle" fill={C.red} fontFamily="Figtree, sans-serif" fontWeight={800} fontSize={26}>kind 2 · MemManage</text>
          </g>
        ) : null}
      </Svg>
      <Lb at="3.60s" x={RX} y={Y1 + 20} s={26} c={C.rose} wt={700}>own crate</Lb>
      <Lb at="4.56s" x={RX + 170} y={Y1 + 20} s={26} c={C.rose} wt={700}>own manifest</Lb>
      <Lb at="5.84s" x={RX + 360} y={Y1 + 20} s={26} c={C.rose} wt={700}>own memory</Lb>
      <Lb at="7.84s" x={120} y={Y1 + 30} s={28} c={C.hull} wt={700}>partitions share nothing</Lb>
      <Lb at="10.32s" x={120} y={Y1 + 76} s={28} c={C.copper} wt={700}>the only way across: an endpoint</Lb>
      <In at="13.76s" x={1284} y={404} from="fade"><div style={{...txt(24, 600, C.rose, true), padding: '6px 12px', borderRadius: 10, background: rgba(C.bg, 0.9), border: `2px solid ${rgba(C.rose, 0.6)}`}}>rsk::mmio::write(0x4000_2000, 0)</div></In>
      <Lb at="18.32s" x={1300} y={Y1 + 76} s={28} c={C.red} wt={700}>charged to the writer</Lb>
      <Lb at="20.00s" x={1300} y={Y1 + 120} s={26} c={C.dim} wt={600}>its own response applies</Lb>
      <Lb at="22.00s" x={740} y={460} s={26} c={C.green} wt={700}>part1 carries on</Lb>
      <Illus x={120} y={Y0 - 50} at="0.32s" />
      <Sequence from={S.at('16.80s')}><Audio src={staticFile('sfx/zap.mp3')} volume={0.5} /></Sequence>
    </>
  );
};

// ---------------------------------------------------------------- S13-4: the port's fill level as a sawtooth
const DECL = 'endpoint telemetry: u32 { ctl => part0.control, sink => part1.log ops = 4 } capacity = 4, payload = 4;';
export const F48: React.FC = () => {
  const S = useS();
  const px = axis(380, 1760, 0, 80);
  const ly = (v: number) => 680 - v * 64;
  const simT = S.on('4.24s') ? Math.min(80, ((S.f - S.at('4.24s')) / (S.at('9.60s') - S.at('4.24s'))) * 80) : -1;
  const cap = S.on('16.16s') ? lerp(4, 2, S.ease('16.16s', 14)) : 4;
  const flat = S.ease('18.08s', 14);
  // the sawtooth: a send at 1, 11, 21, 31 ms (and +40), a drain at 40 and 80
  const pts: [number, number][] = [[0, 0]];
  const sends = [1, 11, 21, 31, 41, 51, 61, 71];
  let lv = 0;
  for (let t = 0; t <= 80; t += 1) {
    if (t > simT) break;
    if (t === 40 || t === 80) { pts.push([t, lv]); lv = 0; pts.push([t, 0]); }
    if (sends.includes(t)) { pts.push([t, lv]); lv += 1; pts.push([t, lv]); }
  }
  if (simT >= 0) pts.push([Math.min(simT, 80), lv]);
  const yv = (v: number) => ly(lerp(v, Math.min(v, 2), flat));
  const d = simT >= 0 ? 'M' + pts.map(([t, v]) => `${px(t)},${yv(v)}`).join(' L') : '';
  const refused = [21, 31, 61, 71];
  const laneOut = S.lin('26.72s', 10);
  const hl = (k: string) => S.on(k) ? 1 : 0;
  const a = DECL.indexOf('part0.control'), b = DECL.indexOf('part1.log');
  return (
    <>
      <H color={C.copper} at="0.20s">A plain Endpoint</H>
      <In at="0.88s" x={100} y={236} from="fade">
        <div style={{...txt(26, 500, C.text, true)}}>
          <span style={{color: C.kw}}>endpoint</span>{DECL.slice(8, a)}
          <span style={{color: hl('2.00s') ? C.sky : C.text, fontWeight: 700}}>part0.control</span>{DECL.slice(a + 13, b)}
          <span style={{color: hl('2.80s') ? C.sand : C.text, fontWeight: 700}}>part1.log</span>{DECL.slice(b + 9)}
        </div>
      </In>
      <In at="24.16s" x={480} y={288} from="down"><Pill c={C.sky} s={24} mono>PeerChanged</Pill></In>
      <Svg>
        {S.on('3.76s') ? (
          <g opacity={S.lin('3.76s', 12)}>
            <line x1={380} y1={680} x2={1760} y2={680} stroke={C.dim} strokeWidth={3} />
            <line x1={380} y1={360} x2={380} y2={680} stroke={C.dim} strokeWidth={3} />
            {[0, 1, 2, 3, 4].map(v => <g key={v}><line x1={372} y1={ly(v)} x2={388} y2={ly(v)} stroke={C.dim} strokeWidth={2.5} /><Tx x={356} y={ly(v) + 9} s={24} c={C.dim} mono a="end">{v}</Tx></g>)}
            <Ticks px={px} y={690} ts={[0, 10, 20, 30, 40, 50, 60, 70, 80]} />
          </g>
        ) : null}
        {d ? <path d={d} fill="none" stroke={C.copper} strokeWidth={5} strokeLinejoin="round" /> : null}
        {S.on('14.16s') ? <g opacity={S.lin('14.16s', 10)}>
          <line x1={380} y1={ly(cap)} x2={1760} y2={ly(cap)} stroke={cap < 4 ? C.red : C.green} strokeWidth={3} strokeDasharray="12 8" />
        </g> : null}
        {flat > 0 ? refused.map((t, k) => <circle key={t} cx={px(t)} cy={ly(2) - 30 - (k % 2) * 26} r={10} fill={C.red} opacity={flat} />) : null}
        {/* control's lane, never delayed */}
        {laneOut < 1 && S.on('20.40s') ? (
          <g opacity={(1 - laneOut) * S.lin('20.40s', 10)}>
            <Lane x0={380} x1={1760} y={830} label="control" c={TASK.control} mono s={26} />
            {sends.map(t => <g key={t}><Up x={px(t - 1)} y={830} h={50} /><Blk x1={px(t - 0.6)} x2={px(t + 1.4)} y={830} h={30} c={TASK.control} /></g>)}
          </g>
        ) : null}
        {/* the channel, and validation */}
        {S.on('26.72s') ? (
          <g opacity={S.lin('26.72s', 12, 6)}>
            <rect x={380} y={850} width={360} height={100} rx={18} fill={rgba(C.sky, 0.12)} stroke={C.hull} strokeWidth={4} />
            <Tx x={560} y={890} s={26} c={C.sky}>ctl · part0.control</Tx>
            <Tx x={560} y={928} s={24} c={C.dim} w={600}>level A</Tx>
            <rect x={1400} y={850} width={360} height={100} rx={18} fill={rgba(C.sand, 0.12)} stroke={C.hull} strokeWidth={4} />
            <Tx x={1580} y={890} s={26} c={C.sand}>sink · part1.log</Tx>
            <Tx x={1580} y={928} s={24} c={C.dim} w={600}>level C</Tx>
            <line x1={740} y1={900} x2={1400} y2={900} stroke={C.copper} strokeWidth={6} />
          </g>
        ) : null}
        <Arrow x1={1300} y1={872} x2={860} y2={872} at="28.64s" color={C.amber} w={4} />
        {S.on('32.12s') ? <g opacity={S.lin('32.12s', 10)}><circle cx={770} cy={900} r={16} fill={C.bg} stroke={C.green} strokeWidth={4} /><line x1={770} y1={884} x2={770} y2={860} stroke={C.green} strokeWidth={3} /></g> : null}
        {S.on('35.52s') ? (
          <g opacity={S.lin('35.52s', 8)}>
            <rect x={lerp(1100, 820, S.ease('35.52s', 16))} y={882} width={60} height={36} rx={6} fill={rgba(C.red, 0.3)} stroke={C.red} strokeWidth={3} />
          </g>
        ) : null}
      </Svg>
      <Lb at="3.76s" x={100} y={380} s={28} c={C.text} wt={700}>messages</Lb>
      <Lb at="3.76s" x={100} y={416} s={28} c={C.text} wt={700}>waiting</Lb>
      <Lb at="4.24s" x={100} y={480} s={24} c={C.dim} wt={600}>a send every 10 ms</Lb>
      <Lb at="7.36s" x={100} y={516} s={24} c={C.dim} wt={600}>drained every 40 ms</Lb>
      <Lb at="14.16s" x={1500} y={ly(4) - 44} s={26} c={C.green} out="16.16s">exactly enough</Lb>
      <Lb at="18.08s" x={1500} y={ly(2) - 120} s={26} c={C.red}>refused</Lb>
      <Lb at="20.40s" x={1460} y={760} s={26} c={C.green} out="26.72s">never delayed</Lb>
      <Lb at="28.64s" x={1000} y={812} s={28} c={C.amber}>C ⇒ A</Lb>
      <Lb at="32.12s" x={790} y={918} s={24} c={C.green} mono>validate = crate::f</Lb>
      <Lb at="32.12s" x={790} y={956} s={24} c={C.dim} wt={600}>a total <span style={{...txt(24, 600, C.text, true)}}>fn(&T) -&gt; bool</span></Lb>
      <Lb at="35.52s" x={1400} y={800} s={26} c={C.red}>fault of the sender</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S13-5: every arm's road leads back to the slot
const PING = [
  'pub fn alpha(mut cx: rsk_ctx::Alpha) {',
  '    let next = match cx.ping.take(State::Empty) {',
  '        State::S0(a) => match a.send_req(1) {',
  '            Ok(a1) => State::S1(a1),',
  '            Err(NotSent::Full(a0)) | Err(NotSent::Refused(a0)) | … => State::S0(a0),',
  '        },',
  '        State::S1(a) => match a.try_recv() {',
  '            Ok(RecvS1::Rep(_, a0)) => State::S0(a0),',
  '            Err(NotReceived::Empty(a1)) | … | Err(NotReceived::Rejected(a1)) => State::S1(a1),',
  '            Err(NotReceived::PeerChanged(a0)) => State::S0(a0),',
  '        },',
  '        other => other,',
  '    };',
  '    cx.ping.store(next);',
  '}',
];
const StateTok: React.FC<{x: number; y: number; t: string; env?: number; o?: number}> = ({x, y, t, env = 0, o = 1}) => (
  <g opacity={o}>
    {env > 0 ? <g opacity={env}><rect x={x - 50} y={y - 30} width={100} height={60} rx={8} fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={3} /><Tx x={x} y={y - 38} s={24} c={C.red}>error</Tx></g> : null}
    <circle cx={x} cy={y} r={24} fill={t === 'S0' ? rgba(C.lilac, 0.9) : rgba(C.green, 0.9)} />
    <Tx x={x} y={y + 9} s={24} c={C.bg} w={800} mono>{t}</Tx>
  </g>
);
export const F49: React.FC = () => {
  const S = useS();
  const CX = 90, CY = 230, CW = 1420, LH = 36, VIS = 12;
  const off = lerp(0, 2, S.ease('6.88s', 16));
  const lineY = (i: number) => CY + 12 + (i - off) * LH + LH / 2;
  const RX = 1544, SX = 1640, SY = 262;
  const ride = (k: string, i: number, dur = 36) => {
    const p = S.ease(k, dur);
    const y0 = lineY(i);
    const seg1 = 34, seg2 = y0 - SY, seg3 = SX - RX - 28, tot = seg1 + seg2 + seg3;
    const dd = p * tot;
    if (dd < seg1) return [CX + CW + dd, y0, p];
    if (dd < seg1 + seg2) return [RX, y0 - (dd - seg1), p];
    return [RX + (dd - seg1 - seg2), SY, p];
  };
  let hl: number[] = [];
  ([['3.28s', 1], ['8.96s', 2], ['11.68s', 3], ['14.64s', 4], ['21.72s', 6], ['22.64s', 7], ['24.96s', 8], ['29.68s', 9], ['34.64s', 13]] as [string, number][]).forEach(([k, i]) => { if (S.on(k)) hl = [i]; });
  const arms = [3, 4, 7, 8, 9, 11];
  const join = S.ease('34.64s', 14);
  const forget = S.on('41.60s');
  const toks: React.ReactNode[] = [];
  const tok = (k: string, until: string, i: number, t: string, env = 0) => {
    if (!S.on(k) || S.on(until)) return;
    const [x, y] = ride(k, i);
    toks.push(<StateTok key={k} x={x} y={y} t={t} env={env} />);
  };
  // the token lifted out of the slot by take
  if (S.on('3.28s') && !S.on('8.96s')) {
    const p = S.ease('3.28s', 18);
    toks.push(<StateTok key="take" x={lerp(SX, CX + CW + 40, p)} y={lerp(SY, Math.max(lineY(1), CY + 20), p)} t="S0" o={1 - S.lin('6.88s', 10)} />);
  }
  tok('11.68s', '14.64s', 3, 'S1');
  tok('14.64s', '20.00s', 4, 'S0', 1 - S.lin('19.04s', 10));
  tok('22.64s', '24.96s', 7, 'S0');
  tok('24.96s', '29.68s', 8, 'S1');
  tok('29.68s', '32.72s', 9, 'S0');
  return (
    <>
      <H color={C.lilac} at="0.20s">A Protocol in code</H>
      <In at="0.48s" x={CX} y={CY} w={CW} h={VIS * LH + 24} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', background: '#0d1117', border: `2.5px solid ${rgba(C.lilac, 0.55)}`}}>
          <div style={{position: 'absolute', left: -2.5, top: -2.5 - off * LH, width: CW}}>
            <Rust x={0} y={0} w={CW} lines={PING} s={24} lh={1.5} hl={hl} border="#0d1117" />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 11, background: '#0d1117'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 11, background: '#0d1117'}} />
        </div>
      </In>
      <Svg>
        {/* the slot */}
        {S.on('3.28s') ? <g opacity={S.lin('3.28s', 8)}>
          <rect x={SX - 34} y={SY - 34} width={120} height={68} rx={12} fill={rgba(C.lilac, 0.08)} stroke={C.lilac} strokeWidth={3} strokeDasharray={forget ? '8 6' : undefined} />
        </g> : null}
        {/* the return road */}
        {S.on('6.88s') ? (
          <g opacity={S.lin('6.88s', 12, 10) * (0.35 + 0.65 * join)}>
            <path d={`M${CX + CW},${lineY(13)} L${RX},${lineY(13)} L${RX},${forget ? lineY(13) - 90 : SY} ${forget ? '' : `L${SX - 34},${SY}`}`} fill="none" stroke={join > 0 ? C.green : C.lilac} strokeWidth={4} strokeDasharray={forget ? '10 8' : undefined} />
            {arms.map(i => <line key={i} x1={CX + CW} y1={lineY(i)} x2={RX} y2={lineY(i)} stroke={join > 0 ? C.green : C.lilac} strokeWidth={3} opacity={i - off >= 0 ? 1 : 0} />)}
          </g>
        ) : null}
        {toks}
        {forget ? <Strike x1={RX - 20} x2={RX + 20} y={lineY(13) - 100} p={S.lin('41.60s', 8)} /> : null}
      </Svg>
      <Lb at="3.28s" x={SX - 34} y={SY + 44} s={24} c={C.lilac} mono>cx.ping</Lb>
      <Lb at="19.04s" x={SX + 96} y={SY - 30} s={24} c={C.green} out="20.00s">nothing lost</Lb>
      <Lb at="29.68s" x={SX + 96} y={SY - 30} s={24} c={C.lilac} out="32.72s">starts over</Lb>
      {/* role b, mirrored */}
      <In at="35.92s" x={1600} y={420} w={230} h={250} from="right">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: '#0d1117', border: `2.5px solid ${rgba(C.lilac, 0.55)}`, padding: '12px 16px'}}>
          <div style={{...txt(26, 700, C.lilac)}}>role b</div>
          {[0.9, 0.7, 0.8, 0.55, 0.75, 0.6].map((w, k) => <div key={k} style={{height: 12, borderRadius: 6, background: rgba(C.lilac, 0.35), width: `${w * 100}%`, marginTop: 14, marginLeft: `${(1 - w) * 100}%`}} />)}
        </div>
      </In>
      <Lb at="35.92s" x={1600} y={680} s={24} c={C.dim} wt={600}>the mirror image</Lb>
      {/* misuse lines */}
      {([['37.68s', 'use a state twice'], ['39.36s', "call a method it doesn't have"]] as [string, string][]).map(([k, t], i) => (
        <In key={k} at={k} x={CX} y={740 + i * 60} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <span style={{...txt(30, 600, C.text), textDecoration: 'underline', textDecorationColor: C.red, textDecorationThickness: 4, textUnderlineOffset: 6}}>{t}</span>
            <span style={{...txt(28, 800, C.red)}}>won't compile</span>
          </div>
        </In>
      ))}
      <Lb at="41.60s" x={CX} y={880} s={30} c={C.text} wt={600}>forget to store it</Lb>
      <In at="44.32s" x={CX} y={930} from="up"><Pill c={C.copper} s={28}>12 protocol violation</Pill></In>
    </>
  );
};

// ---------------------------------------------------------------- S13-6: the fresh skeleton laid over the copy as a stencil
type SRow = {t: string; k: 'state' | 'msg' | 'fail' | 'allow'; todo?: string; fill?: string; extra?: boolean};
const SKEL: SRow[] = [
  {t: 'State::S0(a) =>', k: 'state'},
  {t: '  send_req · send_stop', k: 'msg', todo: '8.08s', fill: 'send_req(1)'},
  {t: '  Err(NotSent::…)', k: 'fail'},
  {t: 'State::S1(a) =>', k: 'state'},
  {t: '  Ok(RecvS1::Rep(..))', k: 'msg', todo: '8.08s', fill: 'store the Rep in state'},
  {t: '  Err(NotReceived::…)', k: 'fail'},
  {t: 'State::S2(a) =>', k: 'state', extra: true},
  {t: '  …', k: 'msg', extra: true},
  {t: 'allow …', k: 'allow'},
];
const SkelCard: React.FC<{x: number; y: number; title: string; rows: SRow[]; show: (r: SRow) => number; todo: (r: SRow) => number; filled: (r: SRow) => number; ghost?: number; amber?: (r: SRow) => number; flash?: number; err?: number; o?: number}> = ({x, y, title, rows, show, todo, filled, ghost = 0, amber, flash = 0, err = 0, o = 1}) => {
  let yy = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 680, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: ghost ? rgba(C.lilac, 0.06) : '#0d1117', border: `2.5px solid ${rgba(C.lilac, ghost ? 0.9 : 0.6)}`, boxShadow: flash > 0 ? `0 0 ${40 * flash}px ${rgba(C.lilac, 0.6 * flash)}` : '0 18px 44px rgba(0,0,0,0.45)'}}>
      <div style={{...txt(24, 700, C.lilac, true), padding: '10px 20px', borderBottom: `1.5px solid ${rgba(C.line, 0.9)}`}}>{ghost ? '\u00a0' : title}</div>
      <div style={{position: 'relative', height: rows.reduce((a, r) => a + (show(r) > 0 ? 52 : 0), 0) + 16}}>
        {rows.map((r, i) => {
          const v = show(r);
          if (v <= 0) return null;
          const top = 8 + yy; yy += 52;
          const fl = filled(r), td = todo(r), am = amber ? amber(r) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: 14, right: 14, top, height: 44, display: 'flex', alignItems: 'center', gap: 14, opacity: v * (r.k === 'allow' ? 1 - fl : 1), borderRadius: 8, padding: '0 8px',
              border: `2px ${r.k === 'fail' ? 'dashed' : 'solid'} ${am > 0 ? rgba(C.amber, am) : r.k === 'fail' && err > 0 ? rgba(C.slate, 0.9) : 'transparent'}`, background: am > 0 ? rgba(C.amber, 0.1 * am) : undefined}}>
              <span style={{...txt(24, 500, r.k === 'state' ? C.kw : r.k === 'allow' ? C.dim : C.text, true), whiteSpace: 'pre', visibility: ghost && !r.extra ? 'hidden' : 'visible'}}>{r.t}</span>
              {r.todo && td > 0 && !ghost ? (fl > 0.5
                ? <span style={{...txt(24, 700, C.green, !r.fill?.includes(' ')), opacity: fl}}>{r.fill}</span>
                : <span style={{...txt(24, 700, C.amber, true), padding: '2px 10px', borderRadius: 8, border: `2px solid ${C.amber}`, background: rgba(C.amber, 0.12 * td)}}>todo!()</span>) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export const F50: React.FC = () => {
  const S = useS();
  const show = (k0: string) => (r: SRow) => {
    if (r.extra) return S.lin('26.80s', 10);
    const k = r.k === 'state' ? '7.12s' : r.k === 'msg' ? '8.08s' : r.k === 'fail' ? '10.08s' : '11.04s';
    return S.on(k0) ? S.lin(k, 10) : 0;
  };
  const todoS = (r: SRow) => (r.todo ? S.lin('11.04s', 8) : 0);
  const copyX = lerp(100, 1100, S.ease('15.84s', 24));
  const copyShow = (r: SRow) => (r.extra ? 0 : 1);
  const filled = (r: SRow) => r === SKEL[1] ? S.lin('16.64s', 8) : r === SKEL[4] || r.k === 'allow' ? S.lin('17.80s', 8) : 0;
  const stencil = S.ease('27.68s', 26);
  const lack = S.lin('30.64s', 10);
  const flash = bump(clamp01((S.f - S.at('24.04s')) / 24));
  return (
    <>
      <H color={C.lilac} at="0.20s">Starting from a skeleton</H>
      {S.on('15.84s') ? (
        <>
          <SkelCard x={copyX} y={240} title="part/ (your copy)" rows={SKEL} show={copyShow} todo={todoS} filled={filled} err={S.lin('19.28s', 8)} />
        </>
      ) : null}
      {S.on('4.20s') ? <SkelCard x={100} y={240} title="gen/skeletons/ping_a.rs" rows={SKEL} show={show('4.20s')} todo={todoS} filled={() => 0} flash={flash} o={S.lin('4.20s', 10)} /> : null}
      {stencil > 0 ? <SkelCard x={lerp(100, 1100, stencil)} y={240} title="fresh skeleton" rows={SKEL} show={() => 1} todo={todoS} filled={() => 0} ghost={1} amber={r => (r.extra ? lack : 0)} o={0.55 + 0.25 * lack} /> : null}
      <Lb at="7.12s" x={800} y={300} s={26} c={C.kw} wt={700} out="15.84s">every state</Lb>
      <Lb at="8.08s" x={800} y={350} s={26} c={C.text} wt={700} out="15.84s">every message</Lb>
      <Lb at="10.08s" x={800} y={400} s={26} c={C.slate} wt={700} out="15.84s">every failure</Lb>
      <Lb at="11.04s" x={800} y={450} s={26} c={C.amber} wt={700} out="15.84s">a todo!() wherever the decision is yours</Lb>
      <In at="13.92s" x={800} y={520} from="up" out="15.84s"><Pill c={C.green} s={30}>compiles as it stands</Pill></In>
      <Lb at="19.28s" x={1100} y={740} s={26} c={C.slate} wt={700} out="27.68s">error arms: as generated</Lb>
      <In at="21.52s" x={100} y={780} from="up"><Pill c={C.lilac} s={26}>no build reads this</Pill></In>
      <Lb at="24.04s" x={420} y={786} s={26} c={C.dim} wt={600}>rewritten on every change</Lb>
      <Lb at="30.64s" x={1100} y={800} s={28} c={C.amber} wt={700}>states your copy now has to cover</Lb>
      {([['32.80s', 'triangle', 'three-party protocols'], ['34.32s', 'after =', 'gating one role on another'], ['36.40s', 'chain', 'chain deadlines']] as [string, string, string][]).map(([k, t, s], i) => (
        <In key={t} at={k} x={100 + i * 580} y={890} from="up">
          <Pill c={C.lilac} s={30} mono>{t}</Pill><span style={{...txt(26, 600, C.dim), marginLeft: 14}}>{s}</span>
        </In>
      ))}
      <Lb at="27.68s" x={1100} y={196} s={26} c={C.lilac} wt={700}>the fresh skeleton, laid over the copy</Lb>
      <Illus x={1660} y={150} t="schematic" at="4.20s" />
    </>
  );
};
