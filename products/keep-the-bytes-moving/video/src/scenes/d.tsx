// Fewer wires (S0401–S0403).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {P} from '../palette';
import {V} from '../values';
import {Head, Tag, SvgL, Dot, Hut, Pine, Slope, Say, Pill, Tx, Lab, WireCount, along, pd, go, lin, pulse, lerp, clamp01, steps, easeIO, Pt} from '../motifs';

const Peg: React.FC<{x: number; y: number; c?: string; s?: number}> = ({x, y, c = P.woodHi, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-7,-16 L-3,20 M7,-16 L3,20" stroke={c} strokeWidth={8} strokeLinecap="round" /><rect x={-8} y={-4} width={16} height={5} fill={P.ropeHi} /></g>
);
// ================================================================ S0401 Washing on one line
export const S0401: React.FC = () => {
  const S = useS();
  const yA = (x: number) => 338 + 74 * (1 - Math.pow((x - 960) / 860, 2)), yB = (x: number) => yA(x) + 54;
  const wirePts = (f: (x: number) => number): Pt[] => Array.from({length: 61}, (_, i) => { const x = 100 + i * 28.67; return [x, f(x)]; });
  const X = (i: number) => 372 + i * 186;
  const str = go(S, 0, 30);
  const same = S.on('same'), argue = same && !S.on('flip', 22) ? Math.sin((S.f - S.at('same')) * 0.9) : 0;
  const z = go(S, 'same', 30) * (1 - go(S, 'pay', 30));
  const zs = 1 + 0.45 * z, fx = 1440, fy = 560;
  const flip = S.on('flip') ? clamp01((S.f - S.at('flip')) / 22) : 0;
  const t = S.on('sda') ? S.f - S.at('sda') : -1;
  const turn = t >= 0 ? Math.floor(t / 60) % 2 : 0, u = t >= 0 ? (t % 60) / 60 : 0;
  const plate = (i: number, x: number, y: number) => {
    const p = i === 7 ? (same ? S.lin('same', 10, 16) : 0) : S.on('addr', i * 5) ? S.lin('addr', 8, i * 5) : 0; if (p <= 0) return null;
    const d = (i === 7 && flip >= 0.5 ? V.i2c.flipped : V.i2c.plates[i]).split(''), bad = i >= 6 && same && flip < 0.5 && S.on('same', 20);
    return <g opacity={p}><rect x={x - 70} y={y} width={140} height={42} rx={8} fill={P.deep} stroke={bad ? P.err : i >= 6 && flip >= 0.5 ? P.pineHi : P.ropeHi} strokeWidth={bad ? 5 : 3} />
      {d.map((c, k) => <g key={k} transform={i === 7 && k === 6 && flip > 0 && flip < 1 ? `translate(0,${y + 21}) scale(1,${Math.max(0.05, Math.abs(Math.cos(flip * Math.PI)))}) translate(0,${-(y + 21)})` : undefined}><Tx x={x - 51 + k * 17} y={y + 31} s={27} mono c={i === 7 && k === 6 && flip >= 0.5 ? P.gold : P.snow}>{c}</Tx></g>)}</g>;
  };
  return <>
    <SvgL>
      <g transform={`translate(${lerp(0, 960 - fx * zs, z)},${lerp(0, 600 - fy * zs, z)}) scale(${zs})`}>
        <path d="M-300,690 L210,690 C250,720 260,860 340,1000 L340,1400 L-300,1400 Z" fill={P.slope} /><path d="M-300,690 L210,690 C250,720 260,860 340,1000" fill="none" stroke={P.snow} strokeWidth={5} />
        <path d="M2400,690 L1860,690 C1830,720 1800,880 1740,1000 L1740,1400 L2400,1400 Z" fill={P.slope} /><path d="M2400,690 L1860,690 C1830,720 1800,880 1740,1000" fill="none" stroke={P.snow} strokeWidth={5} />
        <path d="M-300,1000 C-100,1010 60,1000 200,900 L240,880 C700,1060 1300,1060 1700,880 C1800,980 2000,1010 2400,1000 L2400,1400 L-300,1400Z" fill={P.slopeLo} />
        <rect x={92} y={300} width={16} height={392} fill={P.woodHi} /><rect x={1812} y={300} width={16} height={392} fill={P.woodHi} />
        <Hut x={180} y={692} s={1.35} c={P.blue} label="controller" labelY={728} ls={26} />
        <path d={pd(wirePts(yA))} fill="none" stroke={P.gold} strokeWidth={S.on('scl') ? 8 : 6} opacity={str} /><path d={pd(wirePts(yB))} fill="none" stroke={P.snow} strokeWidth={S.on('sda') ? 8 : 6} opacity={str} />
        {Array.from({length: 8}, (_, i) => {
          const p = i === 7 ? (same ? S.sp('same', 6, {damping: 13}) : 0) : S.on('crowd', i * 11) ? S.sp('crowd', i * 11, {damping: 13}) : 0; if (p <= 0) return null;
          const x = X(i), drop = (1 - p) * -260, b = i >= 6 ? argue * (i === 6 ? 5 : -5) : 0;
          return <g key={i} transform={`translate(0,${drop})`} opacity={Math.min(1, p * 2)}>
            <path d={`M${x - 24},${yA(x - 24)} V${yA(x) + 150} M${x + 24},${yB(x + 24)} V${yA(x) + 150}`} stroke={P.ropeHi} strokeWidth={4} />
            <Peg x={x - 24} y={yA(x - 24)} /><Peg x={x + 24} y={yB(x + 24)} />
            <Hut x={x} y={yA(x) + 262} s={1.18} c={P.coral} bob={b} lit={0.9} />{plate(i, x, yA(x) + 274)}
            {i === 7 && argue ? <Tx x={x - 93} y={yA(x) + 180} s={60} c={P.err} wt={800}>!</Tx> : null}
          </g>;
        })}
        {t >= 0 && !same ? [0, 1, 2].map(i => { const v = clamp01(u * 1.5 - i * 0.09); if (v <= 0 || v >= 1) return null; const x = turn ? lerp(1700, 130, v) : lerp(130, 1700, v); return <Dot key={i} x={x} y={yB(x)} r={16} c={turn ? P.coral : P.blue} bit={i % 2 ? 0 : 1} />; }) : null}
      </g>
      {S.on('scl') && !same ? <Pill x={640} y={336} c={P.gold} s={30} o={S.lin('scl', 8)}>SCL: the clock</Pill> : null}
      {S.on('sda') && !same ? <Pill x={1240} y={336} c={P.snow} s={30} o={S.lin('sda', 8)}>SDA: the data, both ways by turns</Pill> : null}
    </SvgL>
    <Head>Two wires, many devices</Head>
    <WireCount n={2} at="two" />
    {S.on('addr') ? <Say x={480} y={892} at="addr" s={36} c={P.gold}><span><b>no select wires:</b> every device has a 7-bit address</span></Say> : null}
    {S.on('pay') ? <Say x={480} y={958} at="pay" s={36} c={P.ropeHi}>less wiring, more software</Say> : null}
    <Tag />
  </>;
};

// ================================================================ S0402 Calling across the valley
export const S0402: React.FC = () => {
  const S = useS();
  const F = V.i2c.flags, dx = 59, x0 = 136, yl = (x: number) => 318 + 34 * (1 - Math.pow((x - 960) / 880, 2));
  const when = (k: number): [string, number] => k === 0 ? ['st', 0] : k <= 7 ? ['ad', (k - 1) * 4] : k === 8 ? ['rw', 0] : k === 9 ? ['ack', 6] : k < F.length - 1 ? ['data', (k - 10) * Math.max(2, (S.at('stop') - S.at('data') - 20) / 18)] : ['stop', 0];
  const name: Record<string, string> = {S: '▶', P: '■', W: 'W', A: 'A'};
  const group = (a: number, b: number, t: string, c: string, k: string, d = 0) => S.on(k, d) ? <g opacity={S.lin(k, 10, d)}>
    <path d={`M${x0 + a * dx - 22},268 V254 H${x0 + b * dx + 22} V268`} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" /><Tx x={x0 + (a + b) / 2 * dx} y={238} s={a === b ? 23 : 27} c={c}>{t}</Tx></g> : null;
  const ninth = S.on('rate') ? Math.floor(clamp01((S.f - S.at('rate')) / Math.max(30, S.at('kb') - S.at('rate'))) * 27) : 0;
  const me = 3, HX = (i: number) => 470 + i * 180;
  const listen = S.on('ad') ? S.lin('ad', 12) : 0, ack = lin(S, 'ack', 14);
  return <>
    <SvgL>
      <path d={pd(Array.from({length: 61}, (_, i) => { const x = 70 + i * 29.7; return [x, yl(x)] as Pt; }))} fill="none" stroke={P.ropeHi} strokeWidth={6} />
      {F.map(([c, who], k) => {
        const [cue, d] = when(k); if (!S.on(cue, d)) return null;
        const p = S.sp(cue, d, {damping: 12}), x = x0 + k * dx, y = yl(x), col = who === 'c' ? (k > 9 && k < F.length - 1 || k <= 9 ? P.blue : P.blue) : P.coral, swing = (1 - p) * 50;
        const isBit = c === '0' || c === '1';
        return <g key={k} transform={`translate(${x},${y}) rotate(${swing})`} opacity={Math.min(1, p * 1.6)}>
          <path d="M-25,0 H25 V72 L0,92 L-25,72 Z" fill={who === 'p' ? P.coral : isBit ? rgba(P.blue, 0.22) : P.blue} stroke={col} strokeWidth={4} strokeLinejoin="round" />
          {isBit ? <Dot x={0} y={34} r={15} c={P.blue} bit={+c} /> : <Tx x={0} y={50} s={who === 'p' ? 36 : 32} c={P.deep} wt={800}>{name[c]}</Tx>}
          {ninth >= k && k > 0 && k < F.length - 1 ? <Tx x={0} y={126} s={28} mono c={(k - 1) % 9 === 8 ? P.gold : C.dim}>{(k - 1) % 9 + 1}</Tx> : null}
        </g>;
      })}
      {group(0, 0, 'start', P.blue, 'st')}{group(1, 7, 'address', P.blue, 'ad')}{group(8, 8, 'write', P.blue, 'rw')}{group(9, 9, 'ACK', P.coral, 'ack', 6)}
      {group(10, 17, 'data', P.blue, 'data')}{group(18, 18, 'ACK', P.coral, 'data', Math.round(8.5 * Math.max(2, (S.at('stop') - S.at('data') - 20) / 18)))}{group(19, 26, 'data', P.blue, 'data', Math.round(9 * Math.max(2, (S.at('stop') - S.at('data') - 20) / 18)))}{group(27, 27, 'ACK', P.coral, 'stop', -14)}{group(28, 28, 'stop', P.blue, 'stop')}
      <Slope id="s402" d="M-20,850 Q960,800 1940,850 L1940,1090 L-20,1090Z" edge="M-20,850 Q960,800 1940,850" y0={810} y1={1080} />
      <Hut x={210} y={856} s={1.9} c={P.blue} label="controller" labelY={898} ls={28} />
      {V.i2c.plates.map((pl, i) => { const mine = i === me; return <g key={i}>
        <Hut x={HX(i)} y={836} s={1.2} c={P.coral} lit={lerp(0.1 + 0.9 * listen, mine ? 1 : 0.05, ack)} o={lerp(1, mine ? 1 : 0.5, ack)} />
        <g opacity={lerp(1, mine ? 1 : 0.45, ack)}><rect x={HX(i) - 68} y={852} width={136} height={40} rx={8} fill={P.deep} stroke={mine && ack > 0.5 ? P.gold : P.ropeHi} strokeWidth={mine && ack > 0.5 ? 5 : 3} /><Tx x={HX(i)} y={881} s={26} mono c={mine && ack > 0.5 ? P.gold : P.snow}>{i === 7 ? V.i2c.flipped : pl}</Tx></g>
        {mine && ack > 0 ? <g transform={`translate(${HX(i) + 52},${lerp(790, 700, ack)})`} opacity={ack}><path d="M0,0 V110" stroke={P.woodHi} strokeWidth={9} strokeLinecap="round" /><path d="M2,2 H92 L74,26 L92,50 H2 Z" fill={P.coral} stroke={P.deep} strokeWidth={3} /><Tx x={38} y={36} s={26} c={P.deep} wt={800}>ACK</Tx></g> : null}
      </g>; })}
    </SvgL>
    {S.on('rate') ? <Say x={100} y={548} at="rate" s={36} c={P.gold}><span>100 kb a second, <b>nine</b> clocks a byte</span></Say> : null}
    {S.on('kb') ? <Say x={880} y={548} at="kb" s={36} c={P.gold}><span>100,000 ÷ 9 ≈ <b style={{color: P.gold}}>11 KB a second</b></span></Say> : null}
    {S.on('near') ? <Say x={480} y={938} at="near" s={34} c={P.ropeHi}>a few metres at most; mostly it stays close</Say> : null}
    <Head>A conversation</Head>
    <Tag />
  </>;
};

// ================================================================ S0403 The last peg
export const S0403: React.FC = () => {
  const S = useS();
  const yw = 330, off = go(S, 'one', 40), hx = 690, hy = 800;
  const T = 26, t = S.on('pow') ? S.f - S.at('pow') : -1;
  // the jar: filled while a pulse is at the hut, drained by the lamp in between
  let jar = 0.5;
  const hi = (f: number) => (f % T) < T * 0.45;
  for (let f = 0; f <= Math.max(0, t); f++) jar = clamp01(jar + (hi(f) ? 0.052 : -0.034));
  const pulses = (o: number) => t < 0 ? null : Array.from({length: 13}, (_, i) => { const x = 130 + ((t / T * 130 + i * 130) % 1690); return <path key={i} d={`M${x},${yw} v-26 h${58} v26`} fill="none" stroke={P.gold} strokeWidth={7} strokeLinejoin="round" opacity={o} />; });
  const c = S.on('cart') ? S.sp('cart', 0, {damping: 16}) : 0, cx = lerp(2300, 1400, c);
  const tp = S.on('pass') ? S.f - S.at('pass') : -1, open = go(S, 'pass', 18, 46);
  return <>
    <SvgL>
      <Slope id="s403" d="M-20,950 Q960,900 1940,950 L1940,1090 L-20,1090Z" edge="M-20,950 Q960,900 1940,950" y0={900} y1={1080} />
      <rect x={96} y={270} width={18} height={680} fill={P.woodHi} /><rect x={1806} y={270} width={18} height={680} fill={P.woodHi} />
      <path d={`M105,${yw} H1815`} stroke={P.ropeHi} strokeWidth={8} />
      {/* the other wire comes off its hook and is coiled up */}
      {off < 1 ? <path d={`M105,${yw + 62} H${lerp(1815, 130, off)}`} stroke={P.ropeHi} strokeWidth={8} /> : null}
      <g opacity={off} transform={`translate(160,${yw + 190})`}>{[0, 1, 2, 3].map(i => <ellipse key={i} cx={0} cy={i * 9} rx={56 - i * 2} ry={62 - i * 2} fill="none" stroke={i % 2 ? P.rope : P.ropeHi} strokeWidth={8} />)}<path d="M-4,-76 V-118" stroke={P.ropeHi} strokeWidth={8} /></g>
      {pulses(1)}
      {/* the tiny hut, its jar and its lamp */}
      <path d={`M${hx},${yw} V${hy - 235}`} stroke={P.ropeHi} strokeWidth={6} /><Peg x={hx} y={yw} s={1.5} />
      <Hut x={hx} y={hy} s={2.1} c={P.coral} lit={t >= 0 ? 0.55 + 0.45 * jar : 0} />
      <path d={`M${hx},${yw + 110} H${hx + 250} V${hy - 190}`} fill="none" stroke={P.ropeHi} strokeWidth={5} />
      <g transform={`translate(${hx + 250},${hy - 110})`}>
        <clipPath id="jar"><rect x={-52} y={-64} width={104} height={150} rx={22} /></clipPath>
        <rect x={-52} y={-64} width={104} height={150} rx={22} fill={P.deep} /><g clipPath="url(#jar)"><rect x={-52} y={86 - 144 * jar} width={104} height={150} fill={P.gold} opacity={t >= 0 ? 0.9 : 0.25} /></g>
        <rect x={-52} y={-64} width={104} height={150} rx={22} fill="none" stroke={P.snow} strokeWidth={6} /><rect x={-38} y={-84} width={76} height={22} rx={6} fill={P.ropeHi} />
        <path d="M-40,86 C-70,120 -120,110 -150,80" fill="none" stroke={P.gold} strokeWidth={5} opacity={t >= 0 ? 1 : 0.3} />
      </g>
      {t >= 0 ? <Tx x={hx + 250} y={hy + 24} s={28} o={S.lin('pow', 10)}>charged on each pulse,</Tx> : null}
      {t >= 0 ? <Tx x={hx + 250} y={hy + 58} s={28} o={S.lin('pow', 10)}>used in between</Tx> : null}
      {S.on('temp') ? <g transform={`translate(${hx - 220},${hy - 130})`} opacity={S.lin('temp', 10)}><rect x={-15} y={-100} width={30} height={160} rx={15} fill={P.paper} stroke={P.deep} strokeWidth={4} /><circle cy={74} r={30} fill={P.err} stroke={P.paper} strokeWidth={7} /><rect x={-6} y={lerp(40, -50, go(S, 'temp', 30))} width={12} height={lerp(30, 120, go(S, 'temp', 30))} fill={P.err} /><Tx x={0} y={146} s={28}>temperature</Tx></g> : null}
      {c > 0 ? <g>
        <path d={`M1560,${yw} V590`} stroke={P.ropeHi} strokeWidth={6} /><Peg x={1560} y={yw} s={1.5} />
        {/* the printer's bay and its latch */}
        <path d="M1280,640 V900 H1740 V640" fill="none" stroke={P.steel} strokeWidth={16} strokeLinejoin="round" opacity={Math.min(1, c * 1.5)} />
        <g transform={`translate(${cx - 1400},0)`}>
          <path d="M1318,600 H1660 V850 H1390 L1318,800 Z" fill="#2a2f3a" stroke={P.ropeHi} strokeWidth={5} strokeLinejoin="round" /><rect x={1350} y={690} width={180} height={78} rx={8} fill="#4b6fae" /><Tx x={1440} y={740} s={30} c={P.snow}>ink</Tx>
          <rect x={1560} y={626} width={76} height={58} rx={6} fill={P.gold} stroke={P.deep} strokeWidth={4} />{[0, 1, 2].map(i => <line key={i} x1={1574 + i * 24} x2={1574 + i * 24} y1={634} y2={676} stroke={P.deep} strokeWidth={4} />)}
        </g>
        <g transform={`rotate(${-62 * open},1268,628)`} opacity={Math.min(1, c * 1.5)}><rect x={1262} y={612} width={150} height={24} rx={8} fill={open > 0.5 ? P.pineHi : P.err} /><circle cx={1268} cy={628} r={17} fill={P.steel} stroke={P.deep} strokeWidth={4} /></g>
        {tp >= 0 ? V.bytes.i.bits.map((b, i) => { const u = clamp01((tp - i * 4) / 22); if (u <= 0) return null; const q = along([[1560, 600], [1560, yw + 40], [1240, yw + 40]], u); return <Dot key={i} x={lerp(q.x, 1120 + i * 46, clamp01(u * 2 - 1) * 0 + (u >= 1 ? 1 : 0)) } y={u >= 1 ? yw + 110 : q.y} r={17} c={P.coral} bit={b} />; }) : null}
        {tp >= 40 ? <Pill x={1280} y={yw + 178} c={P.pineHi} s={30} o={clamp01((tp - 40) / 10)}>the right maker</Pill> : null}
      </g> : null}
    </SvgL>
    <Head>One wire</Head>
    <WireCount n={off > 0.5 ? 1 : 2} sub={off > 0.5 ? 'data and power, plus ground' : undefined} />
    {S.on('pow', 40) ? <Say x={860} y={196} at="pow" d={40} s={32} c={P.gold}><span><b>1-wire:</b> 16.3 kb a second, about 10 m</span></Say> : null}
    <Tag />
  </>;
};
