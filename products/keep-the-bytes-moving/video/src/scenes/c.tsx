// SPI: a clock and a swap (S0301–S0304).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {P} from '../palette';
import {V} from '../values';
import {Head, Tag, SvgL, Dot, Skier, Hut, Pine, Slope, Say, Pill, Tx, Lab, WireCount, ScopeBox, along, pd, ez, lin, go, pulse, lerp, clamp01, steps, easeIO, Pt} from '../motifs';

// ================================================================ S0301 Blinds down, lights on
export const S0301: React.FC = () => {
  const S = useS();
  const HX = [800, 1200, 1600], sel = 1, yw = {sck: 330, mosi: 400, miso: 470}, hy = 790, x0 = 372, xe = 1770;
  const wire = (k: 'sck' | 'mosi' | 'miso', c: string, name: string, what: string) => {
    if (!S.on(k)) return null;
    const p = go(S, k, 26);
    return <g key={k}>
      <path d={`M${x0},${yw[k]} H${lerp(x0, xe, p)}`} stroke={c} strokeWidth={8} strokeLinecap="round" />
      {HX.map((hx, i) => { const tx = hx + (k === 'sck' ? -46 : k === 'mosi' ? 0 : 46); return lerp(x0, xe, p) < tx ? null : <g key={i}><circle cx={tx} cy={yw[k]} r={9} fill={c} /><path d={`M${tx},${yw[k]} V${hy - 170}`} stroke={c} strokeWidth={5} opacity={0.75} /></g>; })}
      <Tx x={x0 + 24} y={yw[k] - 16} s={28} a="start" mono c={c} o={p}>{name}</Tx><Tx x={x0 + 112} y={yw[k] - 16} s={27} a="start" c={C.text} wt={600} o={p}>{what}</Tx>
    </g>;
  };
  const low = go(S, 'low', 22), T = S.on('low', 20) ? S.f - S.at('low', 20) : -1;
  const tick = S.on('sck', 24) ? S.f - S.at('sck', 24) : -1;
  const cs = S.on('cs') ? 1 : 0;
  const tx = V.bytes.H.bits, rx = V.bytes.i.bits;
  const n = ['sck', 'mosi', 'miso', 'cs'].filter(k => S.on(k)).length;
  return <>
    <SvgL>
      <Slope id="s301" d="M-20,800 Q960,770 1940,800 L1940,1090 L-20,1090Z" edge="M-20,800 Q960,770 1940,800" y0={780} y1={1080} />
      {/* the chip select wires: one each, underneath */}
      {cs ? HX.map((hx, i) => { const p = go(S, 'cs', 24, i * 12), yl = 866 + i * 46, L = (yl - 780) + (hx + 128 - 250) + (yl - 720); const c = i === sel && low > 0.5 ? P.gold : P.ropeHi; return <g key={i}>
        <path d={`M${250 - i * 34},790 V${yl} H${hx + 128} V752`} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" strokeDasharray={L + 90} strokeDashoffset={(L + 90) * (1 - p)} />
        {p > 0.9 ? <Pill x={470} y={yl} c={c} s={24} mono>{i === sel && low > 0.5 ? `CS ${i + 1}: low` : `CS ${i + 1}: high`}</Pill> : null}
      </g>; }) : null}
      {wire('sck', P.gold, 'SCK', 'clock')}{wire('mosi', P.blue, 'MOSI', 'out')}{wire('miso', P.coral, 'MISO', 'in')}
      <path d={`M330,${yw.sck} V${yw.miso} M330,${yw.sck} H${x0} M330,${yw.mosi} H${x0} M330,${yw.miso} H${x0}`} stroke={P.ropeHi} strokeWidth={6} fill="none" opacity={S.on('sck') ? 1 : 0} />
      {tick >= 0 ? Array.from({length: 9}, (_, i) => { const u = ((tick / 120 + i / 9) % 1), x = lerp(x0, xe, u); if (x < 640 || u > tick / 120) return null; return <path key={i} d={`M${x - 18},${yw.sck} V${yw.sck - 18} H${x + 2} V${yw.sck}`} fill="none" stroke="#fff3cf" strokeWidth={6} strokeLinejoin="round" />; }) : null}
      <Hut x={205} y={800} s={2.5} c={P.blue} label="controller" labelY={470} ls={30} />
      <path d={`M330,${yw.miso} V620`} stroke={P.ropeHi} strokeWidth={6} opacity={S.on('sck') ? 1 : 0} />
      {HX.map((hx, i) => {
        const on = i === sel ? low : 0, dn = cs * lin(S, 'cs', 14, 20 + i * 12);
        return <g key={i}>
          <Hut x={hx} y={hy} s={1.95} c={P.coral} lit={S.on('low') ? on : 0.12} />
          {/* the porch and its blind: down means selected */}
          {dn > 0 ? <g opacity={dn}>
            <rect x={hx + 84} y={606} width={92} height={150} fill={P.deep} stroke={P.woodHi} strokeWidth={6} />
            <rect x={hx + 78} y={598} width={104} height={18} rx={8} fill={P.woodHi} />
            <rect x={hx + 88} y={614} width={84} height={8 + 128 * on} fill={i === sel && on > 0 ? P.gold : P.ropeHi} />
            {Array.from({length: Math.floor(on * 7)}, (_, k) => <line key={k} x1={hx + 88} x2={hx + 172} y1={632 + k * 17} y2={632 + k * 17} stroke={P.woodLo} strokeWidth={3} />)}
          </g> : null}
          <Tx x={hx} y={hy + 44} s={27} c={i === sel && low > 0.5 ? P.gold : C.dim}>{i === sel && low > 0.5 ? 'selected' : `device ${i + 1}`}</Tx>
        </g>;
      })}
      {/* the bytes: they pass every hut, but only the lit one takes them, and only it answers */}
      {T >= 0 ? Array.from({length: 30}, (_, i) => {
        const t = T - i * 14, sp = 11; if (t < 0) return null;
        const x = x0 + t * sp, hx = HX[sel];
        const out: React.ReactNode[] = [];
        if (x < xe) out.push(<Dot key="a" x={x} y={yw.mosi} r={15} c={P.blue} bit={tx[i % 8]} o={x > hx ? 0.45 : 1} />);
        const d = (x - hx) / sp; if (d > 0 && d < 16) out.push(<Dot key="b" x={hx} y={lerp(yw.mosi, hy - 150, d / 16)} r={15} c={P.blue} bit={tx[i % 8]} />);
        const u = t - 4; const up = lerp(hy - 150, yw.miso, clamp01(u / 10)), bx = u > 10 ? hx + 46 - (u - 10) * sp : hx + 46;
        if (u > 0 && bx > x0) out.push(<Dot key="c" x={bx} y={up} r={15} c={P.coral} bit={rx[i % 8]} />);
        return <g key={i}>{out}</g>;
      }) : null}
    </SvgL>
    <Head>Four wires</Head>
    <WireCount n={Math.max(1, n)} at="sck" sub={n === 4 ? '3 shared, 1 per device' : undefined} />
    {S.on('ign') ? <Say x={1120} y={190} at="ign" s={32} c={P.gold}><span><b>CS low</b> = selected; the rest ignore you</span></Say> : null}
    <Tag />
  </>;
};

// ================================================================ the funicular
const TOP: Pt = [1010, 452], BOT: Pt = [372, 880];
const A = Math.atan2(BOT[1] - TOP[1], BOT[0] - TOP[0]), NX = -Math.sin(A), NY = Math.cos(A);
const rail = (side: 1 | -1): [Pt, Pt] => [[TOP[0] + NX * 50 * side, TOP[1] + NY * 50 * side], [BOT[0] + NX * 50 * side, BOT[1] + NY * 50 * side]];
const Car: React.FC<{x: number; y: number; c: string; children?: React.ReactNode}> = ({x, y, c, children}) => (
  <g transform={`translate(${x},${y})`}>
    <g transform={`rotate(${A * 180 / Math.PI + 180})`}><rect x={-62} y={18} width={124} height={12} rx={5} fill={P.steel} /><circle cx={-40} cy={34} r={9} fill={P.deep} stroke={P.steel} strokeWidth={4} /><circle cx={40} cy={34} r={9} fill={P.deep} stroke={P.steel} strokeWidth={4} /></g>
    <rect x={-50} y={-50} width={100} height={76} rx={14} fill={P.deep} stroke={c} strokeWidth={6} /><path d="M-56,-50 H56" stroke={c} strokeWidth={10} strokeLinecap="round" />
    {children}
  </g>
);
/** k: ticks so far (with its fraction, for a trip in progress). The two cars swap ends on every tick. */
const Funi: React.FC<{k: number; down?: React.ReactNode; up?: React.ReactNode; wheel?: React.ReactNode; id: string}> = ({k, down, up, wheel, id}) => {
  const n = Math.floor(k), u = easeIO(k - n);
  const desc: 1 | -1 = n % 2 ? 1 : -1;                      // the rail whose car is going down this tick
  const at = (side: 1 | -1, v: number) => { const [a, b] = rail(side); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)] as Pt; };
  const car = (v: number) => 0.13 + 0.83 * v;
  const d = at(desc, car(u)), p = at(-desc as 1 | -1, car(1 - u));
  const ridge = 'M-20,965 L300,952 C380,946 420,920 480,880 L960,548 C1010,512 1060,500 1120,500 L1940,486';
  return <g>
    <Slope id={id} d={`${ridge} L1940,1090 L-20,1090 Z`} edge={ridge} y0={480} y1={1080} />
    <Pine x={70} y={968} s={1.5} /><Pine x={180} y={962} s={1.1} /><Pine x={1860} y={492} s={1.2} />
    {([1, -1] as const).map(s => { const [a, b] = rail(s); return <g key={s}>
      {Array.from({length: 15}, (_, i) => { const q = at(s, (i + 0.5) / 15); return <line key={i} x1={q[0] + NX * 24} y1={q[1] + NY * 24} x2={q[0] - NX * 24} y2={q[1] - NY * 24} stroke={P.woodHi} strokeWidth={8} />; })}
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={P.ropeHi} strokeWidth={7} strokeLinecap="round" />
    </g>; })}
    <line x1={rail(1)[0][0]} y1={rail(1)[0][1]} x2={d[0] * (desc > 0 ? 1 : 0) + p[0] * (desc > 0 ? 0 : 1)} y2={d[1] * (desc > 0 ? 1 : 0) + p[1] * (desc > 0 ? 0 : 1)} stroke={P.snow} strokeWidth={4} />
    <g transform={`translate(${TOP[0] + 34},${TOP[1] - 24})`}>
      <circle r={82} fill={P.deep} stroke={P.snow} strokeWidth={9} />
      <g transform={`rotate(${(n + u) * 45})`}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><line x1={18} x2={74} y1={0} y2={0} stroke={i ? P.ropeHi : P.gold} strokeWidth={i ? 6 : 10} strokeLinecap="round" /></g>)}</g>
      <circle r={18} fill={P.gold} />{wheel}
    </g>
    <Car x={d[0]} y={d[1] - 10} c={P.blue}>{down}</Car><Car x={p[0]} y={p[1] - 10} c={P.coral}>{up}</Car>
  </g>;
};

// ================================================================ S0302 The trade
export const S0302: React.FC = () => {
  const S = useS();
  const T1 = 20, T2 = 15;
  const second = S.on('want', 30);
  const ks = second ? (S.on('ff') ? Math.min(8, (S.f - S.at('ff')) / T2) : 0) : (S.on('tick') ? Math.min(8, (S.f - S.at('tick')) / T1) : 0);
  const n = Math.min(8, Math.floor(ks)), u = n >= 8 ? 0 : ks - n, e = easeIO(u);
  const st = second ? V.spi.ff : V.spi.states;
  const [top, bot] = st[n];
  const slot = 82, tx0 = 1176, ty = 350, bx0 = 560, byy = 890;
  const fadeIn = second ? lin(S, 'want', 12, 30) : 1;
  const row = (vals: number[], x0: number, y: number, own: string, other: string, t: string) => <g>
    <rect x={x0 - 52} y={y - 48} width={slot * 7 + 104} height={96} rx={20} fill={rgba(P.deep, 0.92)} stroke={own} strokeWidth={4} />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={x0 + i * slot} cy={y} r={27} fill="none" stroke={rgba(P.rope, 0.45)} strokeWidth={3} />)}
    {vals.map((b, i) => i === 0 && u > 0 ? null : <Dot key={i} x={x0 + (i - (i > 0 ? e : 0)) * slot} y={y} r={20} bit={b} c={i < 8 - n ? own : other} o={fadeIn} />)}
    <Tx x={x0 + slot * 7 + 46} y={y - 62} s={29} a="end" c={own}>{t}</Tx>
  </g>;
  // the arriving bit goes round to the far end of the row
  const arrTop = along([[TOP[0] + 60, TOP[1] - 130], [tx0 - 90, ty - 40], [tx0 - 20, ty + 72], [tx0 + slot * 7, ty + 72], [tx0 + slot * 7, ty]], e);
  const arrBot = along([[BOT[0], BOT[1] + 10], [BOT[0] + 70, byy + 76], [bx0 + slot * 7, byy + 76], [bx0 + slot * 7, byy]], e);
  const riding = u > 0;
  const prev = n > 0 ? {d: st[n - 1][0][0], u: st[n - 1][1][0]} : null;
  return <>
    <SvgL>
      <Funi id="s302" k={n + u} down={riding ? <Dot x={0} y={-12} r={22} c={P.blue} bit={top[0]} /> : null} up={riding ? <Dot x={0} y={-12} r={22} c={P.coral} bit={bot[0]} /> : null} />
      {row(top, tx0, ty, P.blue, P.coral, 'the controller\'s eight bits')}{row(bot, bx0, byy, P.coral, P.blue, 'the peripheral\'s eight bits')}
      {prev && u > 0 ? <><Dot x={arrTop.x} y={arrTop.y} r={20} c={P.coral} bit={prev.u} o={1 - clamp01((e - 0.97) * 30)} /><Dot x={arrBot.x} y={arrBot.y} r={20} c={P.blue} bit={prev.d} o={1 - clamp01((e - 0.97) * 30)} /></> : null}
      <Tx x={1044} y={300} s={34} c={P.gold} mono o={S.on('tick') ? 1 : 0}>{`tick ${n}`}</Tx>
    </SvgL>
    <Say x={1230} y={590} at="trade" s={36} c={P.gold}>one out, one in, every tick</Say>
    <Say x={1230} y={674} at="want" s={36} c={P.blue}><span>to receive, send <span style={{fontFamily: MONO, color: P.blue}}>0xFF</span></span></Say>
    <Say x={1230} y={758} at="out" s={36} c={P.coral}>“clocking out the data”</Say>
    <Head>Always a trade</Head>
    <Tag />
  </>;
};

// ================================================================ S0303 Step on at the right moment
export const S0303: React.FC = () => {
  const S = useS();
  const T = 44, now = 960, pxF = 5, N0 = -4, N1 = Math.ceil(S.dur / T) + 5;
  const bits = [...V.bytes.H.bits, ...V.bytes.i.bits];
  const mode = (t: number) => t < S.at('when') ? 'A' : t < S.at('rise') ? 'bad' : t < S.at('fall') ? 'A' : 'B';
  // rising edges at nT, falling at (n + ½)T. The data changes at chg(n); it is read at smp(n)
  const chg = (n: number) => mode(n * T) === 'B' ? n * T : (n - 0.5) * T;
  const smp = (n: number) => { const m = mode(n * T); return m === 'A' ? n * T : m === 'B' ? (n + 0.5) * T : (n - 0.5) * T; };
  const ns = Array.from({length: N1 - N0}, (_, i) => N0 + i);
  const X = (t: number) => now + (t - S.f) * pxF;
  const yC = 322, yD = 462, a = 40, tr = 12;
  const clockPts: Pt[] = ns.flatMap(n => [[X(n * T), yC + a], [X(n * T), yC - a], [X((n + 0.5) * T), yC - a], [X((n + 0.5) * T), yC + a]] as Pt[]).filter(p => p[0] > -400 && p[0] < 2400);
  const b = (n: number) => bits[((n % 16) + 16) % 16], yb = (v: number) => yD + (v ? -a : a);
  const eye = ns.map(n => { const x0 = X(chg(n) + tr / 2), x1 = X(chg(n + 1) - tr / 2); return x1 < 60 || x0 > 1860 ? null : <g key={n}><polygon points={`${x0},${yD - a} ${x1},${yD - a} ${X(chg(n + 1))},${yD} ${x1},${yD + a} ${x0},${yD + a} ${X(chg(n))},${yD}`} fill={rgba(P.coral, 0.16)} /><path d={`M${x0},${yb(b(n))} H${x1} L${X(chg(n + 1) + tr / 2)},${yb(b(n + 1))}`} fill="none" stroke={P.coral} strokeWidth={6} strokeLinejoin="round" /><Dot x={(x0 + x1) / 2} y={yD} r={13} c={P.coral} bit={b(n)} o={0.9} /></g>; });
  const pos = (t: number) => ns.reduce((s, n) => s + easeIO(clamp01((t - chg(n) + tr / 2) / tr)), 0);
  const cleat = 150, p0 = pos(S.f), by = 800;
  const moving = ns.some(n => Math.abs(S.f - chg(n)) < tr / 2);
  const riders = ns.map(n => {
    const s = smp(n), bad = mode(n * T) === 'bad', t = S.f - s; if (t < -14 || s < 0) return null;
    const land = clamp01((t + 14) / 14), bx = now + (p0 - pos(s)) * cleat;
    if (bx > 1700) return null;
    if (bad) { const u = clamp01(t / 26); if (t > 70) return null; return <g key={n}><Skier x={now - u * 170} y={lerp(by - 190, by - 32, land * land) + (t > 0 ? -Math.sin(u * Math.PI) * 70 + u * u * 150 : 0)} r={24} c={P.coral} bit={b(n)} ang={t > 0 ? u * 400 : 0} o={1 - clamp01((t - 50) / 16)} />{t > 0 ? <Tx x={now + 96} y={by - 130 - u * 26} s={92} c={P.err} wt={800} o={1 - clamp01((t - 50) / 16)}>?</Tx> : null}</g>; }
    return <Skier key={n} x={bx} y={lerp(by - 190, by - 32, land * land)} r={24} c={P.coral} bit={b(n)} o={1 - clamp01((bx - 1560) / 120)} glow={t > 0 && t < 10 ? 1 : 0} />;
  });
  return <>
    <SvgL>
      <ScopeBox x={100} y={250} w={1720} h={320} grid={80} />
      <clipPath id="s303"><rect x={210} y={252} width={1606} height={316} /></clipPath>
      <g clipPath="url(#s303)">
        <path d={pd(clockPts)} fill="none" stroke={P.gold} strokeWidth={6} strokeLinejoin="round" />{eye}
        {ns.map(n => { const s = smp(n), bad = mode(n * T) === 'bad', x = X(s); if (s > S.f || x < 100 || s < 0) return null; return <g key={n}><line x1={x} x2={x} y1={yC - a - 8} y2={yD + a + 10} stroke={bad ? P.err : P.snow} strokeWidth={4} strokeDasharray="7 8" /><Tx x={x} y={yD + a + 42} s={32} mono c={bad ? P.err : P.snow}>{bad ? '?' : b(n)}</Tx></g>; })}
      </g>
      <Tx x={124} y={yC + 10} s={27} a="start" c={P.gold}>clock</Tx><Tx x={124} y={yD + 10} s={27} a="start" c={P.coral}>data</Tx>
      <path d={`M${now},244 V${by - 220}`} stroke={P.snow} strokeWidth={4} /><polygon points={`${now - 14},236 ${now + 14},236 ${now},258`} fill={P.snow} />
      <Slope id="s303" d="M-20,846 Q960,800 1940,846 L1940,1090 L-20,1090Z" edge="M-20,846 Q960,800 1940,846" y0={810} y1={1080} />
      {/* the magic carpet: its belt moves only while the data is changing */}
      <clipPath id="s303b"><rect x={300} y={by - 10} width={1400} height={50} rx={25} /></clipPath>
      <rect x={300} y={by - 10} width={1400} height={50} rx={25} fill={moving ? '#4a3236' : '#22394f'} stroke={moving ? P.err : P.ropeHi} strokeWidth={5} />
      <g clipPath="url(#s303b)">{Array.from({length: 24}, (_, i) => { const x = 300 + ((i * cleat / 2 + p0 * cleat) % (12 * cleat)); return <path key={i} d={`M${x},${by - 6} l16,21 l-16,21`} fill="none" stroke={moving ? P.err : P.ropeHi} strokeWidth={6} opacity={0.8} />; })}</g>
      <circle cx={326} cy={by + 15} r={13} fill={P.ropeHi} /><circle cx={1674} cy={by + 15} r={13} fill={P.ropeHi} />
      <rect x={now - 64} y={by - 160} width={128} height={12} rx={6} fill={P.woodHi} opacity={0} />
      {riders}
      <Pill x={470} y={by + 90} c={moving ? P.err : P.pineHi} s={30}>{moving ? 'moving: don\'t step on' : 'standing still: step on'}</Pill>
    </SvgL>
    <Say x={100} y={180} at="mhz" s={31} c={P.gold}>8 MHz → 1 MB a second, no overhead</Say>
    <Say x={860} y={180} at="dist" s={31} c={P.ropeHi}>usually stays on the board</Say>
    {S.on('when') && !S.on('rise') ? <Say x={1080} y={by + 66} at="when" s={36} c={P.err}><b>read while it changes: anyone's guess</b></Say> : null}
    {S.on('rise') && !S.on('fall') ? <Say x={1080} y={by + 66} at="rise" s={36} c={P.pineHi}><b>safe on the rising edge</b></Say> : null}
    {S.on('fall') ? <Say x={1080} y={by + 66} at="fall" s={36} c={P.pineHi}><b>or safe on the falling edge</b></Say> : null}
    {S.on('ds') ? <Say x={1080} y={by + 140} at="ds" s={32} c={P.gold}><span><b>clock polarity</b> and <b>phase</b>: two settings</span></Say> : null}
    <Head>How fast, and on which edge?</Head>
    <Tag />
  </>;
};

// ================================================================ S0304 Turning the crank
export const S0304: React.FC = () => {
  const S = useS();
  const total = V.bitbang.per_byte, per = V.bitbang.per_bit;
  const f0 = S.at('rate'), f1 = S.at('n32', 22);
  let c = ['k1', 'k2', 'k3', 'k4'].filter(k => S.on(k)).length;
  let frac = c > 0 && c < per + 1 && !S.on('rate') ? easeIO(clamp01((S.f - S.at('k' + c)) / 9)) : 1;
  if (S.on('rate')) { const q = per + clamp01((S.f - f0) / (f1 - f0)) * (total - per); c = Math.min(total, Math.ceil(q)); frac = c === total && q >= total ? 1 : q - Math.floor(q) || 1; }
  const clicks = c === 0 ? 0 : c - 1 + frac;
  const k = clicks / per, landed = Math.floor(k + 1e-6);
  const motor = go(S, 'none', 34, 6), crank = S.on('crank') ? S.sp('crank', 0, {damping: 12}) : 0;
  const bits = V.bytes.i.bits;
  const stepNow = c === 0 ? -1 : (c - 1) % per;
  const stepsT = ['clock up', 'write a bit', 'clock down', 'read a bit'];
  const ang = clicks * 90 - 60, hx = TOP[0] + 34 + 150 * Math.cos(ang * Math.PI / 180), hy = TOP[1] - 24 + 150 * Math.sin(ang * Math.PI / 180);
  const jobs = ['screen', 'button', 'radio', 'log', 'motor', 'clock'];
  return <>
    <SvgL>
      <Funi id="s304" k={Math.min(k, 7.999999 + (landed >= 8 ? 1e-6 : 0))} down={k % 1 > 0.001 ? <Dot x={0} y={-12} r={22} c={P.blue} bit={V.bytes.H.bits[Math.min(7, landed)]} /> : null} up={k % 1 > 0.001 ? <Dot x={0} y={-12} r={22} c={P.coral} bit={bits[Math.min(7, landed)]} /> : null} />
      {/* the motor leaves, the crank arrives */}
      {motor < 1 ? <g transform={`translate(${TOP[0] + 34 + motor * 60},${TOP[1] - 24 - motor * 420}) rotate(${motor * 20})`} opacity={1 - clamp01((motor - 0.6) * 2.5)}>
        <rect x={-66} y={-58} width={176} height={116} rx={14} fill={P.steel} stroke={P.deep} strokeWidth={5} />{[0, 1, 2, 3, 4].map(i => <line key={i} x1={-42 + i * 24} x2={-42 + i * 24} y1={-40} y2={40} stroke={P.deep} strokeWidth={6} />)}<Tx x={22} y={-100} s={28}>SPI hardware</Tx></g> : null}
      {crank > 0 ? <g transform={`translate(0,${(1 - crank) * -300})`} opacity={Math.min(1, crank * 2)}>
        <line x1={TOP[0] + 34} y1={TOP[1] - 24} x2={hx} y2={hy} stroke={P.gold} strokeWidth={22} strokeLinecap="round" /><circle cx={TOP[0] + 34} cy={TOP[1] - 24} r={24} fill={P.gold} stroke={P.deep} strokeWidth={5} />
        <circle cx={hx} cy={hy} r={19} fill={P.woodHi} stroke={P.deep} strokeWidth={4} />
        <Skier x={hx + 4} y={hy - 6} r={31} c={P.blue} ang={0} />
      </g> : <Skier x={1290} y={440} r={31} c={P.blue} />}
      {/* everything else waits */}
      {jobs.map((j, i) => { const o = S.on('crank', 20 + i * 12) ? S.lin('crank', 12, 20 + i * 12) : 0; return <g key={j} opacity={o}><Skier x={1308 + i * 88} y={452} r={25} c={P.ropeHi} bit={1} /><Tx x={1308 + i * 88} y={540} s={22} c={C.dim}>{j}</Tx></g>; })}
      {S.on('crank', 20) ? <Tx x={1528} y={392} s={30} c={S.on('q') ? P.gold : C.dim} o={S.lin('crank', 12, 20)}>{S.on('q') ? 'other jobs, still waiting' : 'other jobs'}</Tx> : null}
      {/* the byte so far */}
      <rect x={560} y={906} width={584} height={88} rx={18} fill={rgba(P.deep, 0.92)} stroke={P.coral} strokeWidth={4} />
      {bits.map((b, i) => <g key={i}><circle cx={604 + i * 71} cy={950} r={24} fill="none" stroke={rgba(P.rope, 0.45)} strokeWidth={3} />{i < landed ? <Dot x={604 + i * 71} y={950} r={18} c={P.coral} bit={b} /> : null}</g>)}
      <Tx x={566} y={890} s={28} a="start" c={P.coral}>{landed >= 8 ? 'one byte, at last' : 'one byte'}</Tx>
    </SvgL>
    {S.on('crank') ? <div style={{position: 'absolute', left: 1220, top: 590, width: 600, opacity: S.lin('crank', 14)}}>
      {stepsT.map((t, i) => { const on = i === stepNow; return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, height: 66, marginBottom: 8, padding: '0 20px', borderRadius: 14, background: on ? rgba(P.gold, 0.22) : rgba(P.deep, 0.7), border: `3px solid ${on ? P.gold : C.line}`, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: on ? P.snow : C.dim}}><span style={{fontFamily: MONO, color: on ? P.gold : C.dim}}>{i + 1}</span>{t}</div>; })}
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, marginTop: 14}}>interrupts: <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 52, color: P.gold}}>{c}</span>{S.on('n32') ? <span style={{color: C.dim}}> for one byte</span> : null}</div>
    </div> : null}
    {S.on('rate') ? <Say x={100} y={190} at="rate" s={32} c={P.gold}>2 MHz on the wire → the timer runs at 8 MHz</Say> : null}
    <Head>Doing it by hand</Head>
    <Tag />
  </>;
};
