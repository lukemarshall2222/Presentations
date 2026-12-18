// Doing the sums (S0701 to S0705).
import React from 'react';
import {C, FONT, H, Ring, Svg, rgba, rnd, useS} from '../kit';
import {Illus} from '../fx';
import {M} from '../palette';
import {V, n0} from '../values';
import {CX, Mill, view} from '../mill';
import {Bobbin, Head, Lab, Lines, MillPlan, P2, Plank, Slip, Spool, Tag, Term, Thread, Tx, clamp01, ez, hang, io, lerp, lin, mix, pulse, shade, since, win} from '../motifs';

// ================================================================ S0701 How much is coming in?
export const S0701: React.FC = () => {
  const S = useS();
  const R = V.rate, X = 110, Y = 236, W = 560, HH = 740, still = Math.min(S.f, S.at('bi', 60));
  const SX = 620, SY = 300, SW = 660;
  const rows: [string, string, string][] = [['hz', n0(R.hz), 'samples a second'], ['ch', String(R.channels), 'channels'], ['bi', String(R.bits), 'bits each']];
  // a stamp comes down, prints, and lifts away
  const stamp = (k: string, y: number, c: string) => { if (!S.on(k, -12) || S.on(k, 26)) return null; const t = S.f - S.at(k, -12), d = t < 12 ? 1 - (t / 12) ** 2 : ((t - 12) / 26) ** 2; return <g key={k} transform={`translate(${SX + 240 + d * 420},${y - d * 60})`} opacity={1 - clamp01((t - 24) / 14)}><rect x={-140} y={-30} width={280} height={40} rx={6} fill={M.red} /><rect x={-150} y={-56} width={300} height={34} rx={8} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /><rect x={-22} y={-150} width={44} height={100} rx={12} fill={M.woodHi} stroke={M.woodLo} strokeWidth={4} /><circle cy={-158} r={34} fill={c} stroke={M.woodLo} strokeWidth={4} /></g>; };
  return <>
    <H>How much is coming in?</H>
    <svg width={W} height={HH} style={{position: 'absolute', left: X, top: Y, borderRadius: 10}}><rect width={W} height={HH} fill="#141823" /><g transform={view(894, 760, 0.98, W / 2, 400)}><Mill t={still} on={{sensor: 1}} links={0.2} lever={1} dark={0.2} /></g></svg>
    <Svg><Thread d={hang(SX + 40, 238, SX + SW / 2, SY + 4, 0)} w={7} c={M.linen} /></Svg>
    <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: 540, background: `linear-gradient(90deg, transparent 46px, ${rgba(M.red, 0.45)} 46px, ${rgba(M.red, 0.45)} 49px, transparent 49px), repeating-linear-gradient(180deg, ${M.linen} 0 117px, #ddd1ba 117px 120px)`, borderRadius: 5, boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}} />
    <Svg>
      <circle cx={SX + SW / 2} cy={SY + 12} r={13} fill={M.red} />
      {rows.map(([k, v, u], i) => S.on(k) ? <g key={k}><Tx x={SX + 372} y={SY + 92 + i * 120} a="end" s={74} mono c={M.ink}>{v}</Tx><Tx x={SX + 396} y={SY + 90 + i * 120} a="start" s={30} c={M.inkDim}>{u}</Tx>{i ? <Tx x={SX + 92} y={SY + 88 + i * 120} s={56} c={M.red}>×</Tx> : null}</g> : null)}
      <path d={`M ${SX + 60} ${SY + 366} H ${SX + SW - 24}`} stroke={M.ink} strokeWidth={5} />
      <rect x={SX + 76} y={SY + 400} width={300} height={96} rx={8} fill="none" stroke={M.red} strokeWidth={5} strokeDasharray="16 12" /><Tx x={SX + 396} y={SY + 462} a="start" s={34} c={M.ink}>B per second</Tx>
      {rows.map(([k], i) => stamp(k, SY + 92 + i * 120, M.gold))}
    </Svg>
    <Ring x={1550} y={510} r={96} />
    <MillPlan lit="sensor" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0702 Four seconds in a half-size trunk
/** one second of data as a roll of cloth, end on: its height is the trunk's unit */
const Roll: React.FC<{x: number; y: number; w: number; h: number; n: number; rot?: number}> = ({x, y, w, h, n, rot = 0}) => <g transform={`rotate(${rot}, ${x + w / 2}, ${y + h / 2})`}><rect x={x} y={y} width={w} height={h} rx={26} fill={M.gold} stroke={M.goldLo} strokeWidth={5} />{[0.16, 0.3, 0.44, 0.58, 0.72, 0.86].map((k, i) => <path key={i} d={`M ${x + 70} ${y + h * k} H ${x + w - 12}`} stroke={M.goldLo} strokeWidth={4} strokeDasharray="15 8" opacity={0.6} />)}<ellipse cx={x + 38} cy={y + h / 2} rx={34} ry={h / 2 - 5} fill={shade(M.gold, 0.2)} stroke={M.goldLo} strokeWidth={4} />{[0.72, 0.46, 0.2].map(k => <ellipse key={k} cx={x + 38} cy={y + h / 2} rx={34 * k} ry={(h / 2 - 5) * k} fill="none" stroke={M.goldLo} strokeWidth={4} />)}<Tx x={x + w / 2 + 16} y={y + h * 0.42 + 12} s={36} c={M.ink}>{`second ${n}`}</Tx></g>;
export const S0702: React.FC = () => {
  const S = useS();
  const R = V.rate, RH = 168, TH = RH * R.fit, TX = 880, TW = 316, FY = 850, IN = FY - 18;
  const fall = (k: string, d: number) => { const t = S.on(k, d) ? (S.f - S.at(k, d)) / 16 : 0; return t <= 0 ? 0 : t < 1 ? t * t : 1; };
  const r1 = fall('four', 8), r2 = fall('four', 34), r3 = fall('four', 58), r4 = fall('four', 74);
  const lid = io(S, 'tr', 22), bump = S.on('tr', 22) ? Math.sin(since(S, 'tr', 22) * 0.8) * 3 * Math.exp(-since(S, 'tr', 22) / 9) : 0;
  // the lid turns on the back edge until it meets the second roll
  const over = 2 * RH - TH, a = lerp(-92, -Math.atan2(over, TW - 30) * 180 / Math.PI - 4, lid) + bump;
  return <>
    <H>Four seconds in a half-size trunk</H>
    <Slip x={110} y={252} w={690} s={36} lines={[
      {t: `${n0(R.hz)} × ${R.channels} × ${R.bits}`}, {t: `= ${n0(R.b)} b`, at: 'mul'}, {t: '÷ 8', at: 'div'}, {t: `= ${n0(R.B)} B a second`, rule: true, big: true, c: M.red}, {t: `clock ≥ ${R.mhz.toFixed(1)} MHz`, at: 'clk', big: true}]} />
    <Svg>
      {S.on('four', -10) ? <g opacity={ez(S, 'four', 14, -10)}>
        <rect x={840} y={FY} width={1000} height={14} fill={M.floor} /><rect x={840} y={FY} width={1000} height={5} fill="#6d5a50" />
        {/* the trunk's inside, then the rolls, then its front */}
        <rect x={TX - 14} y={IN - TH} width={TW + 28} height={TH + 18} rx={6} fill="#2a1d15" stroke={M.woodLo} strokeWidth={10} />
        {r1 > 0 ? <Roll x={TX + 4} y={lerp(160, IN - RH, r1)} w={TW - 8} h={RH} n={1} /> : null}
        {r2 > 0 ? <Roll x={TX + 4} y={lerp(160, IN - 2 * RH, r2)} w={TW - 8} h={RH} n={2} /> : null}
        {r3 > 0 ? <Roll x={TX + TW + 36} y={lerp(160, FY - RH, r3)} w={TW - 24} h={RH} n={3} /> : null}
        {r4 > 0 ? <Roll x={TX + TW + 36 + TW - 12} y={lerp(160, FY - RH, r4)} w={TW - 24} h={RH} n={4} /> : null}
        <path d={`M ${TX - 14} ${IN - TH} V ${FY} H ${TX + TW + 14} V ${IN - TH}`} fill={rgba(M.wood, 0.16)} stroke={M.wood} strokeWidth={14} />
        {[0.2, 0.8].map(k => <rect key={k} x={TX + TW * k - 12} y={IN - TH} width={24} height={TH + 18} fill={M.woodLo} opacity={0.9} />)}
        <rect x={TX + TW / 2 - 92} y={FY - 64} width={184} height={50} rx={6} fill={M.linen} stroke={M.inkDim} strokeWidth={3} /><Tx x={TX + TW / 2} y={FY - 28} s={34} c={M.ink}>512 KB</Tx>
        <path d={`M ${TX - 30} ${IN - TH} H ${TX - 50} V ${IN} H ${TX - 30}`} fill="none" stroke={C.teal} strokeWidth={4} opacity={0} />
        <g transform={`translate(${TX - 14},${IN - TH - 4}) rotate(${a})`}><rect x={0} y={-26} width={TW + 28} height={26} rx={8} fill={M.woodHi} stroke={M.woodLo} strokeWidth={5} /><rect x={TW - 6} y={-30} width={22} height={40} rx={4} fill={M.gold} /></g>
      </g> : null}
    </Svg>
    <Lab x={TX - 10} y={880} s={34} wt={800} o={ez(S, 'mb', 12)}>{`${R.seconds} s = ${R.burstMB} MB`}<span style={{opacity: ez(S, 'tr', 12)}}>, against <span style={{color: C.red}}>512 KB of RAM</span></span></Lab>
    <Lab x={TX - 10} y={938} s={28} c={C.dim} o={ez(S, 'tr', 12, 20)}>{`room for ${R.fit.toFixed(2)} of the four rolls`}</Lab>
    <Lines x={110} y={640} w={690} s={36} items={[{at: 'sh', t: 'more memory, or a shorter recording', c: C.teal}, {at: 'sh', d: 50, t: 'found out on paper', c: C.gold}]} />
    <MillPlan lit={['sensor', 'processor']} y={884} o={1 - ez(S, 'four', 10, -14)} />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0703 The whole chain
export const S0703: React.FC = () => {
  const S = useS();
  const B = V.bus, X = 100, Y = 236, W = 1720, HH = 470;
  const stops: [string, number, number, number, number][] = [['in', 1010, 690, 0.8, -60], ['sto', 2420, 660, 0.8, -12], ['scr', 2800, 820, 0.8, -8], ['add', 1900, 745, 0.463, 0]];
  let cam: [number, number, number] = [1900, 745, 0.463];
  for (const [k, x, y, z, d] of stops) { const p = io(S, k, 44, d); cam = [lerp(cam[0], x, p), lerp(cam[1], y, p), lerp(cam[2], z, p)]; }
  const to = ([x, y]: P2): P2 => [X + W / 2 + (x - cam[0]) * cam[2], Y + HH / 2 + (y - cam[1]) * cam[2]];
  const RX = 110, RW = 1370, RY = 780, RH = 92;
  let acc = 0; const seg = B.exact.map(p => { const s = {x: RX + acc * RW / 100, w: p * RW / 100}; acc += p; return s; });
  const cols = [M.gold, M.teal, M.brickHi], names = ['in', 'store', 'screen'], cue = ['in', 'sto', 'scr'];
  const anchor: P2[] = [[1010, 430], [2330, 400], [2300, 862]], hook: P2[] = [[1010, 700], [2330, 742], [2530, 873]];
  const detail: string[][] = [[`${n0(B.in)} B/s`], ['2 channels + 10%', `${n0(B.store)} B/s`], [`${B.disp[0]} × ${B.disp[1]} × ${B.disp[2]} a second`, `${n0(B.screen)} B/s`]];
  const fly = (i: number) => io(S, 'add', 34, 34 + i * 16);
  const wd = [300, 360, 490];
  return <>
    <H>The whole chain</H>
    <svg width={W} height={HH} style={{position: 'absolute', left: X, top: Y, borderRadius: 10}}><rect width={W} height={HH} fill="#141823" /><g transform={view(cam[0], cam[1], cam[2], W / 2, HH / 2)}><Mill t={S.f} lever={1} on={{sensor: S.on('add') ? 0.5 : ez(S, 'in', 14), comb: 0.3, spin: 0.3, gate: 0.3, store: S.on('add') ? 0.5 : ez(S, 'sto', 14), screen: S.on('who') ? 1 : S.on('add') ? 0.5 : Math.max(0.3, ez(S, 'scr', 14))}} links={1} shelf={6} dark={0.2} /></g></svg>
    {/* the bus: a bare ribbon, a hundred million bits a second wide */}
    <Svg>
      <g opacity={ez(S, 'bus', 14)}><rect x={RX - 4} y={RY - 4} width={RW + 8} height={RH + 8} rx={4} fill={M.cloth} stroke={M.linenLo} strokeWidth={4} /><path d={Array.from({length: 9}, (_, i) => `M ${RX} ${RY + 10 + i * 9} H ${RX + RW * ez(S, 'bus', 30)}`).join('')} stroke="#3a4157" strokeWidth={5} strokeDasharray="9 9" /></g>
      {seg.map((s, i) => { const p = clamp01(fly(i) * 4 - 3); if (p <= 0) return null; const up = i === 2 && S.on('who') ? pulse(S, 'who', 26) * 12 : 0; return <g key={i}><rect x={s.x} y={RY - up} width={s.w * p} height={RH + up * 2} fill={cols[i]} /><path d={Array.from({length: 9}, (_, k) => `M ${s.x + 4} ${RY + 10 + k * 9} H ${s.x + s.w * p - 2}`).join('')} stroke={shade(cols[i], 0.3)} strokeWidth={3} strokeDasharray="7 6" /></g>; })}
      {seg.map((s, i) => { const p = ez(S, 'add', 12, 62 + i * 16), tx = [RX, RX + 170, RX + 330][i], y = RY + RH; return p > 0 ? <g key={i} opacity={p}><path d={`M ${s.x + s.w / 2} ${y + 8} L ${tx + 44} ${y + 34}`} stroke={cols[i]} strokeWidth={5} /><Tx x={tx} y={y + 66} a="start" s={32} c={i === 2 ? M.redHi : [C.gold, C.teal][i]}>{`${B.pct[i].toFixed(1)}%`}</Tx><Tx x={tx} y={y + 98} a="start" s={25} c={C.dim}>{names[i]}</Tx></g> : null; })}
      {S.on('room') ? <g opacity={ez(S, 'room', 12)}><Tx x={RX + RW * 0.59} y={RY + 60} s={42} c={rgba(M.linen, 0.85)}>room to spare</Tx></g> : null}
    </Svg>
    {[0, 1, 2].map(i => {
      if (!S.on(cue[i]) ) return null;
      const f = fly(i), home = to(anchor[i]), a: P2 = [home[0], Math.max(264, i === 2 ? Math.min(504, home[1]) : home[1])], end: P2 = [seg[i].x + seg[i].w / 2, RY + 4];
      if (f >= 0.98) return null;
      const k = cam[2] / 0.8 * (1 - 0.0 * f), vis = home[0] > X + 40 && home[0] < X + W - 40 ? 1 : 0;
      const scale = lerp(Math.max(0.62, k), seg[i].w / wd[i], f);
      const h = to(hook[i]), o = vis ? 1 : 0;
      return <React.Fragment key={i}>
        {f <= 0 && o && (i === 2 || h[1] > a[1] + 150) ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Thread d={i < 2 ? `M ${a[0]} ${a[1]} L ${h[0]} ${h[1]}` : hang(h[0], h[1], a[0], a[1] + 4, 6)} w={5} c={M.linen} /></svg> : null}
        <div style={{position: 'absolute', left: lerp(a[0], end[0], f) - wd[i] / 2, top: lerp(a[1], end[1], f), width: wd[i], transform: `scale(${scale})`, transformOrigin: '50% 0', opacity: o}}><Slip x={0} y={0} w={wd[i]} s={29} at={cue[i]} title={['in', 'store', 'screen'][i]} lines={[...detail[i].map((t, j) => ({t, at: cue[i], d: 10 + j * 14})), {t: `${B.pct[i].toFixed(1)}%`, at: cue[i], d: 40, big: true, rule: true, c: M.red}]} /></div>
      </React.Fragment>;
    })}
    <Lab x={110} y={728} s={30} wt={700} o={ez(S, 'bus', 12)}>one shared 100 MHz bus<span style={{opacity: ez(S, 'add', 12, 100)}}>: <span style={{color: C.gold, fontWeight: 800}}>{`${B.sum}%`}</span> used</span></Lab>
    <Lab x={800} y={908} s={34} wt={800} c={M.redHi} o={ez(S, 'who', 12)}>the screen is the one using it</Lab>
    <Term x={840} y={712} at="bus" d={20} word="bandwidth" def="how much a link can carry in a second" s={26} />
    <MillPlan lit="bus" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0704 A bus with room, and a part with none
const Gauge: React.FC<{x: number; y: number; r: number; v: number; t: string; shown: string; c: string}> = ({x, y, r, v, t, shown, c}) => {
  const an = (q: number) => (-120 + q * 2.4) * Math.PI / 180, pt = (q: number, R: number): P2 => [x + Math.sin(an(q)) * R, y - Math.cos(an(q)) * R];
  const arc = (a: number, b: number, col: string) => { const p = pt(a, r - 34), q = pt(b, r - 34); return <path d={`M ${p[0]} ${p[1]} A ${r - 34} ${r - 34} 0 ${(b - a) * 2.4 > 180 ? 1 : 0} 1 ${q[0]} ${q[1]}`} fill="none" stroke={col} strokeWidth={24} />; };
  const tip = pt(v, r - 52);
  return <g><circle cx={x} cy={y} r={r} fill={M.linen} stroke={M.iron} strokeWidth={16} /><circle cx={x} cy={y} r={r + 6} fill="none" stroke={M.ironHi} strokeWidth={3} />{arc(0, 60, '#7fb08a')}{arc(60, 80, M.gold)}{arc(80, 100, M.red)}
    {Array.from({length: 11}, (_, i) => { const a = pt(i * 10, r - 18), b = pt(i * 10, r - 50); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={M.ink} strokeWidth={i % 5 ? 3 : 6} />; })}
    <line x1={x} y1={y} x2={tip[0]} y2={tip[1]} stroke={M.ink} strokeWidth={11} strokeLinecap="round" /><circle cx={x} cy={y} r={17} fill={M.ink} />
    <Tx x={x} y={y + r * 0.42} s={34} c={M.ink}>{t}</Tx><Tx x={x} y={y + r * 0.42 + 56} s={54} mono c={c}>{shown}</Tx></g>;
};
export const S0704: React.FC = () => {
  const S = useS();
  const F = V.flash;
  const bus = V.bus.sum * ez(S, 't0', 30), fl = F.pct * ez(S, 'fl', 34) + (S.on('fl', 34) ? Math.sin(S.f * 1.7) * 0.9 + Math.sin(S.f * 2.9) * 0.6 : 0);
  const over = S.on('ex') ? clamp01((S.f - S.at('ex')) / 40) : 0;
  const cx = 1440, cy = 530, R = 250;
  const pol = (ms: number, r: number): P2 => [cx + Math.sin(ms / 1000 * 2 * Math.PI) * r, cy - Math.cos(ms / 1000 * 2 * Math.PI) * r];
  const pie = (a: number, b: number, r: number, c: string, o = 1) => { if (b - a < 1) return null; const p = pol(a, r), q = pol(b, r); return <path d={`M ${cx} ${cy} L ${p[0]} ${p[1]} A ${r} ${r} 0 ${b - a > 500 ? 1 : 0} 1 ${q[0]} ${q[1]} Z`} fill={c} opacity={o} stroke={M.linen} strokeWidth={4} />; };
  const e = F.erase * ez(S, 'er', 34), w = F.erase + F.write * ez(S, 'wr', 34), x = F.busy + F.extra * over;
  const hand = over > 0 ? x : S.on('wr') ? w : e;
  const tip = pol(hand, R - 24), ring = (a: number, b: number, r: number) => { const p = pol(a, r), q = pol(b, r); return `M ${p[0]} ${p[1]} A ${r} ${r} 0 ${b - a > 500 ? 1 : 0} 1 ${q[0]} ${q[1]}`; };
  const spill = Math.max(0, x - 1000);
  return <>
    <H>A bus with room, and a part with none</H>
    <Svg>
      <path d="M 320 236 V 330 M 800 236 V 330" stroke={M.ironLo} strokeWidth={14} />
      <Gauge x={320} y={530} r={200} v={bus} t="bus" shown={`${Math.round(bus)}%`} c="#3d7a4d" />
      <g opacity={lerp(0.35, 1, ez(S, 'fl', 14))}><Gauge x={800} y={530} r={200} v={fl} t="flash" shown={S.on('fl') ? `${S.on('fl', 34) ? F.pct : Math.round(fl)}%` : ''} c={M.red} /></g>
      {/* one second of the flash's time */}
      <circle cx={cx} cy={cy} r={R + 12} fill={M.iron} stroke={M.ironHi} strokeWidth={4} /><circle cx={cx} cy={cy} r={R} fill={M.linen} />
      {pie(0, e, R - 6, M.red)}{S.on('wr') ? pie(F.erase, w, R - 6, M.gold) : null}{over > 0 ? pie(F.busy, Math.min(1000, x), R - 6, M.brick) : null}
      {spill > 0 ? <path d={ring(0, spill, R + 34)} fill="none" stroke={M.red} strokeWidth={34} /> : null}
      {Array.from({length: 12}, (_, i) => { const a = pol(i * 1000 / 12, R), b = pol(i * 1000 / 12, R - 24); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={M.ink} strokeWidth={5} />; })}
      <path d={`M ${cx} ${cy - R - 4} V ${cy - R - 60}`} stroke={M.linen} strokeWidth={6} />
      {S.on('er') ? <line x1={cx} y1={cy} x2={tip[0]} y2={tip[1]} stroke={M.ink} strokeWidth={7} strokeLinecap="round" /> : null}<circle cx={cx} cy={cy} r={14} fill={M.ink} />
      {S.on('er') ? <g opacity={ez(S, 'er', 12, 14)}><Tx x={cx + 122} y={cy + 4} s={36} c={M.linen}>erase</Tx><Tx x={cx + 122} y={cy + 44} s={30} mono c={M.linen}>{`${F.erase} ms`}</Tx></g> : null}
      {S.on('wr') ? <g opacity={ez(S, 'wr', 12, 16)}><Tx x={cx - 118} y={cy + 72} s={36} c={M.ink}>write</Tx><Tx x={cx - 118} y={cy + 110} s={30} mono c={M.ink}>{`${F.write} ms`}</Tx></g> : null}
    </Svg>
    <Lab x={110} y={810} s={34} wt={700} o={ez(S, 'er', 12)}>{`flash: erase ${F.erase} ms`}<span style={{opacity: ez(S, 'wr', 12)}}>{` + write ${F.write} ms`}</span><span style={{opacity: ez(S, 'busy', 12)}}>{' = '}<span style={{color: C.gold, fontWeight: 800}}>{`${F.busy} ms`}</span> of every second</span></Lab>
    <Lab x={110} y={870} s={34} wt={700} c={C.red} o={ez(S, 'ex', 12, 24)}>{`one slow erase more, + ${F.extra} ms = ${n0(F.over)} ms: late`}</Lab>
    <Lab x={110} y={936} s={32} wt={700} c={C.teal} o={ez(S, 'wst', 12)}>check the normal case, then the worst one</Lab>
    <Illus x={1060} y={926} t="for example" at="er" />
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0705 Everyone wants the same shelf
export const S0705: React.FC = () => {
  const S = useS();
  const FY = 975, X = 110, LX = 560;
  const come = (k: string, x1: number, d = 0) => { const t = S.on(k, d) ? clamp01((S.f - S.at(k, d)) / 44) : 0; return {x: lerp(-60, x1, 1 - (1 - t) * (1 - t)), walk: t > 0 && t < 1, o: t > 0 ? 1 : 0}; };
  const climb = io(S, 'k', 64, 0), tx = lerp(LX - 6, LX + 4, climb), ty = lerp(FY - 10, 432, climb);
  const pic = come('p', 290), rec = come('r', 420), dust = climb >= 1 ? Math.sin(S.f * 0.28) : 0;
  const hop = S.on('urg') ? Math.abs(Math.sin(since(S, 'urg') * 0.22)) * 12 * (S.on('q1') ? 0 : 1) : 0;
  const shelves = [420, 570, 720, 870], open = io(S, 'mb', 26, 4), CXX = 1110, CY = 975;
  const things = (y: number, r: number) => Array.from({length: 9}, (_, i) => { const x = X + 70 + i * 86; if (Math.abs(x - LX) < 62 && r === 0) return null; const q = rnd(`st${r}-${i}`); return q < 0.42 ? <Spool key={i} x={x} y={y} s={1.15} c={q < 0.2 ? M.teal : M.gold} fill={0.4 + q} /> : q < 0.8 ? <g key={i}><rect x={x - 34} y={y - 64 - q * 24} width={68} height={64 + q * 24} rx={5} fill={q < 0.6 ? M.wood : M.brick} stroke={M.woodLo} strokeWidth={4} /><rect x={x - 18} y={y - 44} width={36} height={20} rx={3} fill={M.linenLo} /></g> : null; });
  const busy = S.on('urg') ? 1 : 0;
  return <>
    <H>Everyone wants the same shelf</H>
    <Svg>
      <rect x={X} y={246} width={860} height={FY - 246} fill="#2a2429" stroke={M.woodLo} strokeWidth={12} />
      {shelves.map((y, r) => <g key={y}>{things(y, r)}<Plank x={X} y={y} w={860} h={20} /></g>)}
      <rect x={60} y={FY} width={930} height={18} fill={M.floor} />
      {/* the only ladder, and the tidier at the top of it */}
      <path d={`M ${LX - 46} ${FY} V 410 M ${LX + 46} ${FY} V 410`} stroke={M.woodHi} strokeWidth={15} strokeLinecap="round" /><path d={Array.from({length: 10}, (_, i) => `M ${LX - 46} ${FY - 40 - i * 54} h 92`).join('')} stroke={M.woodHi} strokeWidth={11} strokeLinecap="round" />
      {S.on('k') ? <g><Bobbin x={tx} y={ty} s={1.15} c={M.linenLo} walk={climb < 1} step={S.f * 0.5} /><g transform={`translate(${tx + 32},${ty - 74}) rotate(${climb >= 1 ? 24 + dust * 26 : 10})`}><path d="M 0 0 L 78 -14" stroke={M.woodHi} strokeWidth={7} strokeLinecap="round" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M 76 -14 q ${14 + i * 2} ${-26 + i * 6} ${26 + (i % 3) * 5} ${-34 + i * 8}`} stroke={i % 2 ? M.brickHi : M.redHi} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
        {climb >= 1 ? [0, 1, 2, 3].map(i => { const u = ((S.f + i * 13) % 52) / 52; return <circle key={i} cx={tx + 132 + 24 * Math.sin(i * 2 + u * 4)} cy={ty - 80 + u * 70} r={6} fill={M.linenLo} opacity={0.55 * (1 - u)} />; }) : null}
        <Tag x={tx + (climb < 1 ? 130 : -152)} y={ty - 60} t="tidy up" s={30} w={170} o={ez(S, 'k', 10)} /></g> : null}
      {pic.o ? <g><Bobbin x={pic.x - 60} y={FY} s={1.25} c={M.gold} walk={pic.walk} step={S.f * 0.5} /><Tag x={pic.x - 60} y={FY - 140} t="picture" s={30} w={160} /></g> : null}
      {rec.o ? <g transform={`translate(0,${-hop})`}><Bobbin x={rec.x + 10} y={FY} s={1.25} c={M.teal} walk={rec.walk} step={S.f * 0.5} /><Tag x={rec.x + 10} y={FY - 140} t="record" s={30} w={160} />{busy ? <Tag x={rec.x + 10} y={FY - 196} t="urgent" s={30} w={160} bg={M.red} c="#fff" o={ez(S, 'urg', 10)} /> : null}</g> : null}
      {/* the crate that sounds eight times bigger than it is */}
      {S.on('q1') ? <g opacity={ez(S, 'q1', 14)}>
        <rect x={1060} y={CY} width={440} height={14} fill={M.floor} />
        <rect x={CXX} y={CY - 260} width={330} height={260} fill="#2a1d15" stroke={M.woodLo} strokeWidth={8} />
        {open > 0 ? <g opacity={open}>{Array.from({length: 60}, (_, i) => { const a = rnd('sa' + i) * 3.14, x = CXX + 20 + rnd('sx' + i) * 290, y = CY - 12 - rnd('sy' + i) * 236; return <path key={i} d={`M ${x} ${y} q ${Math.cos(a) * 20} ${-22 * Math.sin(a) - 8} ${Math.cos(a) * 44} ${-6}`} stroke={i % 2 ? M.goldHi : M.gold} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />; })}<g><rect x={CXX + 165 - 58} y={CY - 112} width={116} height={92} rx={5} fill={M.teal} stroke={M.tealLo} strokeWidth={5} /><Tx x={CXX + 165} y={CY - 54} s={34} c={M.ink}>{`${V.mb.MB} MB`}</Tx></g></g> : null}
        <g transform={`translate(${-0 * open},0) rotate(${lerp(0, 0, open)})`} opacity={1 - open}><rect x={CXX} y={CY - 260} width={330} height={260} fill={M.wood} stroke={M.woodLo} strokeWidth={8} />{[65, 130, 195].map(k => <path key={k} d={`M ${CXX} ${CY - 260 + k} h 330`} stroke={M.woodLo} strokeWidth={5} />)}</g>
        <g transform={`rotate(${-12 * open}, ${CXX}, ${CY - 262})`}><rect x={CXX - 8} y={CY - 290} width={346} height={30} rx={4} fill={M.woodHi} stroke={M.woodLo} strokeWidth={5} /></g>
        <rect x={CXX + 200} y={CY - 250} width={120} height={54} rx={5} fill={M.linen} stroke={M.inkDim} strokeWidth={3} /><Tx x={CXX + 260} y={CY - 211} s={34} c={M.ink}>{`${V.mb.Mb} Mb`}</Tx>
      </g> : null}
    </Svg>
    <Lab x={1060} y={262} s={32} c={C.dim} o={ez(S, 'q1', 12, -20)}>for each memory, ask:</Lab>
    <Lines x={1060} y={322} w={780} s={37} step={72} items={[{at: 'q1', t: 'How big? (Mb or MB?)'}, {at: 'q2', t: 'How fast to read, write, erase?'}, {at: 'q3', t: 'How much at a time?'}, {at: 'q4', t: 'How many times?'}]} />
    <Lab x={1060} y={262} s={34} wt={700} c={C.red} o={win(S, 'urg', 'q1', 12, 0, -34)}>the urgent job waits for the one that isn't</Lab>
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} />
  </>;
};
void FONT; void CX; void Head; void Term; void lin; void mix; void win;
