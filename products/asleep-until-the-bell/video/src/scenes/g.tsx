// Slow down (S0501 to S0504).
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, FONT, H, MONO, Svg, rgba, useS, In, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {Ground, Hut} from '../station';
import {Pane, Sum, B, clamp01, ez, lerp, li, since, smooth, mix} from '../motifs';

// ================================================================ S0501 The governor
const GVX = 760, GVB = 860, GW = 440;
export const S0501: React.FC = () => {
  const S = useS();
  const G = V.governor;
  const tTen = S.at('ten'), tThree = S.at('three'), tWhat = S.at('what');
  // lever notch over time: fast, then a notch down, then slow; a gust knocks it to fast and it drops back
  const notch = (k: number) => k < tTen ? 2 : k < tThree ? 1 : k < tWhat + 4 ? 0 : k < tWhat + 36 ? 2 : 0;
  // the governor follows the lever with a little lag; its spin is integrated frame by frame (pure in the frame)
  let sp = G.rel[2], ph = 0;
  for (let k = 0; k <= S.f; k++) { sp += (G.rel[notch(k)] - sp) * 0.09; ph += sp * 0.32; }
  const lv = notch(S.f);
  const leverA = (() => { // the lever's angle eases between notches
    const at = [-38, 0, 38];
    let a = at[notch(0)], prev = notch(0);
    for (const t of [tTen, tThree, tWhat + 4, tWhat + 36]) { if (S.f >= t) { const p = ez(S, t, 10); a = lerp(at[prev], at[notch(t)], p); prev = notch(t); } }
    return a;
  })();
  // the flyball governor on the shed's roof
  const apex = GVB - 260 - GW * 0.3, top = apex - 200;
  const arm = lerp(18, 62, clamp01((sp - 0.35) / 0.65));    // arm angle from the spindle, degrees
  const L = 110, bx = Math.sin(arm * Math.PI / 180) * L, by = Math.cos(arm * Math.PI / 180) * L;
  const balls = [0, Math.PI].map(o => { const c = Math.cos(ph + o); return {x: GVX + bx * c, y: top + 30 + by, z: Math.sin(ph + o)}; });
  // the fuel-rate dial
  const DX = 1220, DY = 560, DR = 170;
  const needle = lerp(-80, 80, sp);
  // the gust
  const g0 = tWhat, gust = clamp01((S.f - g0) / 40);
  const LX = 1220, LY = 900;
  return <>
    <H>Turn the speed down</H>
    <Svg>
      <Ground y0={GVB - 20} seed="s51" />
      <Hut x={GVX} y={GVB} w={GW} h={260} light={0.9} sign="GENERATOR" signS={24} seed="gen5" pipe={false} smoke={0} />
      {/* spindle, arms and balls; the far ball is drawn first */}
      <rect x={GVX - 5} y={top - 10} width={10} height={apex - top + 16} fill="#59636f" />
      <rect x={GVX - 22} y={top + 30 + by * 0.9 - 6} width={44} height={12} rx={4} fill="#7d8794" />
      {[...balls].sort((a, b) => a.z - b.z).map((b, i) => <g key={i}>
        <line x1={GVX} y1={top + 30} x2={b.x} y2={b.y} stroke="#9aa7b6" strokeWidth={6} />
        <circle cx={b.x} cy={b.y} r={24 + b.z * 3} fill={mix('#9c7a3c', '#e0b25a', 0.5 + b.z * 0.4)} stroke="#5d4520" strokeWidth={3} />
      </g>)}
      <circle cx={GVX} cy={top - 12} r={10} fill="#7d8794" />
      {/* the dial */}
      <path d={`M ${DX - DR} ${DY} A ${DR} ${DR} 0 0 1 ${DX + DR} ${DY}`} fill="#0b1422" stroke="#5b6f8c" strokeWidth={4} />
      {Array.from({length: 9}, (_, i) => { const a = (-80 + i * 20) * Math.PI / 180; return <line key={i} x1={DX + (DR - 8) * Math.sin(a)} y1={DY - (DR - 8) * Math.cos(a)} x2={DX + (DR - 26) * Math.sin(a)} y2={DY - (DR - 26) * Math.cos(a)} stroke={C.snow} strokeWidth={3} />; })}
      <line x1={DX} y1={DY} x2={DX + (DR - 30) * Math.sin(needle * Math.PI / 180)} y2={DY - (DR - 30) * Math.cos(needle * Math.PI / 180)} stroke={C.amber} strokeWidth={7} strokeLinecap="round" />
      <circle cx={DX} cy={DY} r={12} fill={C.amber} />
      <text x={DX} y={DY + 46} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.dim}>fuel rate</text>
      {/* the lever and its three notches */}
      <path d={`M ${LX - 150} ${LY - 40} A 170 170 0 0 1 ${LX + 150} ${LY - 40}`} fill="none" stroke="#5b6f8c" strokeWidth={14} strokeLinecap="round" />
      {G.notches.map((nm, i) => { const a = [-38, 0, 38][i] * Math.PI / 180, r = 170; const hot = i === lv && S.on('three');
        return <g key={nm}><circle cx={LX + r * Math.sin(a)} cy={LY + 60 - r * Math.cos(a)} r={9} fill={C.ink} />
          <text x={LX + 214 * Math.sin(a)} y={LY + 66 - 214 * Math.cos(a)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={hot ? C.amber : C.dim} opacity={S.on('three') ? 1 : 0.7}>{nm}</text></g>; })}
      <line x1={LX} y1={LY + 60} x2={LX + 180 * Math.sin(leverA * Math.PI / 180)} y2={LY + 60 - 180 * Math.cos(leverA * Math.PI / 180)} stroke="#8a5a3b" strokeWidth={14} strokeLinecap="round" />
      <circle cx={LX + 180 * Math.sin(leverA * Math.PI / 180)} cy={LY + 60 - 180 * Math.cos(leverA * Math.PI / 180)} r={18} fill={C.red} />
      {/* the gust, tagged "event" */}
      {gust > 0 && gust < 1 ? <g opacity={Math.sin(gust * Math.PI)}>
        {[0, 1, 2, 3].map(i => { const x = lerp(820, 1500, gust) - i * 60, y = LY - 200 + i * 26; return <path key={i} d={`M ${x - 220} ${y} Q ${x - 110} ${y - 26} ${x} ${y} T ${x + 140} ${y - 8}`} fill="none" stroke={C.snow} strokeWidth={4} strokeLinecap="round" opacity={0.75} />; })}
        <g transform={`translate(${lerp(820, 1500, gust) - 120},${LY - 250})`}><rect x={-60} y={-24} width={120} height={36} rx={8} fill={C.red} /><text x={0} y={4} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.snow}>event</text></g>
      </g> : null}
    </Svg>
    <Pane at="clock" x={100} y={220} s={28} nowrap>every clock counts; <B>the processor's</B> most</Pane>
    <Pane at="switch" x={100} y={290} s={28} nowrap>switching power rises with the clock</Pane>
    <Pane at="ten" x={100} y={360} s={28} nowrap>10% slower: <B>up to</B> about 10% less</Pane>
    <Pane at="fewer" x={1000} y={220} s={26} c={C.dim} nowrap>fewer cycles to get the work done</Pane>
    <Pane at="watch" x={1000} y={290} s={26} c={C.dim} nowrap>always on, watching? slow it down</Pane>
    <Illus x={100} y={960} t="illustration" />
  </>;
};

// ================================================================ S0502 Pause: stroll or sprint?
/** A paper ticket pinned at (x, y). */
const Ticket: React.FC<{x: number; y: number; rot?: number; o?: number; children: React.ReactNode}> = ({x, y, rot = -3, o = 1, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-130} y={-34} width={260} height={68} rx={4} fill="#f1ece0" stroke="#a99a7c" strokeWidth={2} />
    <circle cx={0} cy={-26} r={5} fill={C.red} />
    <text x={0} y={10} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill={C.ink}>{children}</text>
  </g>
);
const Plate: React.FC<{x: number; y: number; o?: number; children: React.ReactNode}> = ({x, y, o = 1, children}) => (
  <g opacity={o}><rect x={x - 80} y={y - 30} width={160} height={52} rx={8} fill="#c9a24a" stroke="#6b4a1c" strokeWidth={3} />
    <text x={x} y={y + 8} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill={C.ink}>{children}</text></g>
);
export const S0502: React.FC = () => {
  const S = useS();
  const P = V.sprint;
  const huts = [{x: 440, mhz: P.mhz_fast, at: 'one'}, {x: 1260, mhz: P.mhz_slow, at: 'two'}];
  const card = ez(S, 'awake', 18);
  return <>
    <H>Pause: stroll or sprint?</H>
    <Svg>
      <Ground y0={820} seed="s52" />
      {huts.map((h, i) => <g key={i}>
        <Hut x={h.x} y={840} w={380} h={230} light={0.85} sled seed={'in5' + i} sign="INSTRUMENTS" signS={22} pipe={false} />
        <Ticket x={h.x + 70} y={760} o={li(S, 'job', 12, i * 6)}>{n(P.cycles)} cycles</Ticket>
        {S.on(h.at) ? <g opacity={li(S, h.at, 10)}><rect x={h.x - 256} y={700} width={12} height={130} fill="#5d3b26" /><Plate x={h.x - 250} y={700}>{h.mhz} MHz</Plate></g> : null}
      </g>)}
      {/* the cost card between them */}
      {card > 0 ? <g transform={`translate(850,${lerp(160, 300, card)})`} opacity={card}>
        <line x1={0} y1={-60} x2={0} y2={0} stroke="#a99a7c" strokeWidth={2} />
        <rect x={-150} y={0} width={300} height={226} rx={6} fill="#f1ece0" stroke="#a99a7c" strokeWidth={2} />
        <text x={-130} y={50} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ink}>awake:</text>
        <text x={-130} y={92} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.ink}>{P.fixed_mA} mA</text>
        <text x={-130} y={130} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.ink}>+ {P.per_mhz_mA} mA per MHz</text>
        <g opacity={li(S, 'asleep', 10)}><text x={-130} y={186} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.blueInk}>asleep:</text>
          <text x={-10} y={186} fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.blueInk}>{Math.round(P.sleep_mA * 1000)} µA</text></g>
      </g> : null}
    </Svg>
    <Pane at="job" x={100} y={210} s={28} nowrap>one job: <B>{n(P.cycles)} cycles</B>, every second</Pane>
    <In at="which" x={100} y={900} from="pop"><div style={{border: `4px dashed ${C.amber}`, borderRadius: 14, padding: '10px 26px', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap', background: 'rgba(8,15,27,0.8)'}}>{P.mhz_fast} MHz, then sleep? or {P.mhz_slow} MHz all the time?</div></In>
    <Illus x={1100} y={214} t="for example" at="job" />
    <Ring x={1620} y={330} />
  </>;
};

// ================================================================ S0503 Same work, different idling
const BASE5 = 860, KY = 200, KX = 600;          // 1 mA stands 200 px; one second is 600 px wide
export const S0503: React.FC = () => {
  const S = useS();
  const P = V.sprint;
  const A = {x: 160, mhz: P.mhz_fast, t: P.t_fast_s, run: P.run_fast_mA, work: P.work_fast_mA}, B_ = {x: 1000, mhz: P.mhz_slow, t: 1, run: P.run_slow_mA, work: P.work_slow_mA};
  const split = ez(S, 'work', 16), liftP = ez(S, 'work', 36, 20), idle = li(S, 'idle', 14);
  const area = P.work_mAs * KY * KX;           // px^2: the same for both ember layers
  const side = Math.sqrt(area);
  const chart = (c: typeof A, i: number) => {
    const w = c.t * KX, hRun = c.run * KY, hWork = c.work * KY, hIdle = P.fixed_mA * KY;
    // the ember layer: lifted out and reshaped to a square of the same area
    const tw = Math.exp(lerp(Math.log(w), Math.log(side), liftP)), th = area / tw;
    const tx = lerp(c.x, 760 + i * (side + 60), liftP), ty = lerp(BASE5 - hRun, 400, liftP);
    return <g key={i}>
      <line x1={c.x} x2={c.x + KX + 20} y1={BASE5} y2={BASE5} stroke={C.snow} strokeWidth={3} />
      <line x1={c.x} x2={c.x} y1={BASE5} y2={BASE5 - P.run_fast_mA * KY - 30} stroke={C.snow} strokeWidth={3} />
      {[0, 0.5, 1].map(s => <text key={s} x={c.x + s * KX} y={BASE5 + 36} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.dim}>{s} s</text>)}
      <text x={c.x + KX / 2} y={BASE5 + 84} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.snow}>{c.mhz} MHz</text>
      {/* the block before it splits */}
      {split < 1 ? <rect x={c.x} y={BASE5 - hRun} width={w} height={hRun} fill={C.amber} opacity={1 - split} /> : null}
      {/* asleep for the rest of the second: a hair above the axis */}
      {c.t < 1 ? <rect x={c.x + w} y={BASE5 - 2} width={KX - w} height={2} fill={C.ice} /> : null}
      {/* grey: being awake */}
      {split > 0 ? <rect x={c.x} y={BASE5 - hIdle} width={w} height={hIdle} fill={mix(C.off, '#9aa3b0', idle * 0.6)} opacity={split} stroke={idle > 0 ? C.snow : 'none'} strokeWidth={idle * 3} /> : null}
      {split > 0 ? <rect x={tx} y={ty} width={tw} height={th} fill={C.ember} opacity={split} /> : null}
    </g>;
  };
  return <>
    <H>Sprint, then sleep</H>
    <Svg>
      {chart(A, 0)}{chart(B_, 1)}
      {liftP > 0.95 ? <g opacity={li(S, 'work', 10, 56)}>
        <text x={760 + side + 30} y={400 + side / 2 + 14} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={44} fill={C.snow}>=</text>
        <text x={760 + side + 30} y={380} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ember}>the work: {P.work_mAs} mA·s in both</text>
      </g> : null}
      {S.on('idle') ? <g opacity={idle}>
        <text x={A.x + A.t * KX + 14} y={BASE5 - P.fixed_mA * KY / 2 + 8} fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.dim}>a sliver</text>
        <text x={B_.x + KX / 2} y={BASE5 - P.fixed_mA * KY / 2 + 9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.ink}>being awake: the slab</text>
      </g> : null}
    </Svg>
    <Sum at="eighth" x={100} y={206} s={28}>{P.mhz_fast} MHz: {P.t_fast_s} s × {P.run_fast_mA} mA + {1 - P.t_fast_s} s × {P.sleep_mA} mA<span style={{opacity: li(S, 'avg', 10)}}> ≈ <B>{P.avg_fast_mA} mA</B></span></Sum>
    <Sum at="one" x={100} y={270} s={28}>{P.mhz_slow} MHz: 1 s × {P.run_slow_mA} mA = <B>{P.avg_slow_mA} mA</B><span style={{opacity: li(S, 'three', 10)}}> (×{P.ratio})</span></Sum>
    <Pane at="ten" x={100} y={340} s={26} nowrap>10% slower here: {P.run_fast_mA} → {P.slower_mA} mA, <B>{P.ten_pct_slower_saving_pct}% less</B></Pane>
    <Illus x={1450} y={206} t="for example" />
  </>;
};

// ================================================================ S0504 Into focus
const RX = 140, RW5 = 1320, FY = 360, SY = 600;
export const S0504: React.FC = () => {
  const S = useS();
  const K = V.clocks;
  // the slow ruler's blur: heavy as it drifts, eased by the check to the fast clock's sharpness, a little back with heat
  const heavy = 14, rest = 1.2, warm = 4;
  const rIn = li(S, 'drift', 20), rFix = ez(S, 'expect', 40), rHeat = ez(S, 'temp', 50);
  const radius = heavy * rIn * (1 - rFix) + rest * rFix + (warm - rest) * rHeat;
  const fxOn = S.on('drift');
  const gate = ez(S, 'check', 24);
  const count = Math.round(K.counted * clamp01((S.f - S.at('count')) / 50));
  const gx0 = 300, gx1 = 1300;
  const slowTicks = Array.from({length: Math.floor(RW5 / 60) + 1}, (_, i) => RX + i * 60);
  const blink = S.on('pps') ? ((S.f - S.at('pps')) % 30) < 5 : false;
  const thermo = li(S, 'temp', 14), heat = ez(S, 'temp', 50);
  const slowRuler = <svg width={RW5 + 40} height={150} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(${-RX + 20},${-SY + 20})`}>
    <rect x={RX} y={SY} width={RW5} height={110} rx={8} fill="#e9e2d2" />
    {slowTicks.map((x, i) => <rect key={i} x={x - 5} y={SY} width={10} height={i % 4 === 0 ? 80 : 56} fill={C.ink} />)}
  </g></svg>;
  return <>
    <H>Two clocks</H>
    <Svg>
      {/* the fast crystal's ruler: fine, sharp ticks */}
      <g opacity={li(S, 'fast', 12)}>
        <rect x={RX} y={FY} width={RW5} height={90} rx={8} fill="#e9e2d2" />
        {Array.from({length: Math.floor(RW5 / 8) + 1}, (_, i) => <line key={i} x1={RX + i * 8} x2={RX + i * 8} y1={FY} y2={FY + (i % 10 === 0 ? 60 : 34)} stroke={C.ink} strokeWidth={1.6} />)}
        <text x={RX} y={FY - 18} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.snow}>fast crystal: {K.fast_hz / 1e6} MHz</text>
      </g>
      <text x={RX} y={SY - 18} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.snow} opacity={li(S, 'slow', 12)}>slow: {n(K.nominal)} Hz<tspan opacity={li(S, 'two', 10)} fill={C.amber}> = 2¹⁵</tspan></text>
      {/* the one-second gate from the fast ruler down over the slow one */}
      {gate > 0 ? <g opacity={gate}>
        <rect x={gx0} y={FY - 6} width={gx1 - gx0} height={lerp(102, SY + 122 - FY, gate)} fill={rgba(C.amber, 0.12)} stroke={C.amber} strokeWidth={3} />
        <text x={(gx0 + gx1) / 2} y={FY + 128} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.amber} opacity={gate} style={{paintOrder: 'stroke'}} stroke="#0f1a2b" strokeWidth={5}>one accurate second</text>
      </g> : null}
      {/* a thermometer beside it */}
      {thermo > 0 ? <g opacity={thermo} transform="translate(1600,520)">
        <rect x={-14} y={0} width={28} height={220} rx={14} fill="#e9e2d2" stroke="#5b6f8c" strokeWidth={3} />
        <circle cx={0} cy={236} r={26} fill={C.red} />
        <rect x={-7} y={lerp(170, 60, heat)} width={14} height={236 - lerp(170, 60, heat)} fill={C.red} />
      </g> : null}
      {/* a pulse from high above, once a second */}
      {S.on('pps') ? <g transform="translate(1640,250)" opacity={li(S, 'pps', 10)}>
        <rect x={-26} y={-12} width={52} height={24} fill="#9aa7b6" /><rect x={-80} y={-8} width={46} height={16} fill="#2d4f9e" /><rect x={34} y={-8} width={46} height={16} fill="#2d4f9e" />
        {blink ? <circle cx={0} cy={26} r={22} fill={C.amber} opacity={0.9} /> : null}
        {blink ? <line x1={0} y1={40} x2={0} y2={180} stroke={C.amber} strokeWidth={4} strokeDasharray="6 8" /> : null}
      </g> : null}
    </Svg>
    {/* the slow clock's ruler: wide ticks, blurred */}
    {S.on('slow') ? <div style={{position: 'absolute', left: RX - 20, top: SY - 20, ...(li(S, 'slow', 12) < 1 ? {opacity: li(S, 'slow', 12)} : {})}}>
      {fxOn ? <Fx w={RW5 + 40} h={150} effects={[lensBlur({radius: Math.max(0.01, radius), samples: 96})]}>{slowRuler}</Fx> : <div style={{position: 'relative', width: RW5 + 40, height: 150}}>{slowRuler}</div>}
    </div> : null}
    <Pane at="two" x={RX} y={760} s={26} c={C.dim} nowrap>a {K.bits}-bit counter rolls over once a second</Pane>
    <Pane at="drift" x={RX + 640} y={760} s={26} c={C.dim} nowrap>frugal, but drifts with temperature</Pane>
    {S.on('count') ? <div style={{position: 'absolute', left: RX, top: 830, background: 'rgba(8,15,27,0.85)', borderRadius: 12, padding: '8px 20px', border: `1.5px solid ${rgba(C.amber, 0.35)}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.snow, whiteSpace: 'nowrap', opacity: li(S, 'count', 8)}}>counted in one second: <span style={{color: C.amber}}>{n(count)}</span> <span style={{color: C.dim}}>· expected {n(K.nominal)}</span></div> : null}
    <Pane at="off" x={RX} y={900} s={28} nowrap>→ <B>{K.ppm} ppm</B>, about {Math.round(K.s_per_day)} s a day</Pane>
    <Pane at="best" x={RX + 560} y={900} s={26} nowrap>half a tick unseen: about {K.half_tick_s_per_day} s a day</Pane>
    <Pane at="pps" x={860} y={190} s={26} nowrap>a pulse per second from a satellite receiver</Pane>
    <Illus x={RX + 1000} y={830} t="for example" at="count" />
  </>;
};
