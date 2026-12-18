// S7 a reader-writer lock, part two: stamped, starved, odd; and S8 the close
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Cd, Arena, Ice, Skater, SkaterDefs, Guards, Booth, Tally, Panel, Resurfacer, RinkPlan, PLAN,
  Stopwatch, RK, O, TH, mix, cl01, seg, smooth, fmt, MEAS, pauseClock} from '../world';
import {Fx, Illus, Note} from '../series';
import {RustCard} from '../rustkit';
import {Ring, rnd} from '../kit';
import {bakeMatter, snapAt, Matter} from '../lib3d';
import * as code from '../code';

const MAX = 4294967295;
const SKC = [TH.A, TH.B, '#d9a3e8', '#e8c46b', '#7fd1c7', '#c98f7a', TH.C];

// ------------------------------------------------------------------ S0706 stamped on the way out (SVG)
const Mini: React.FC<{x: number; y: number; s: number; o?: number; c?: string}> = ({x, y, s, o = 1, c = C.gold}) => o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
  <rect x={-90} y={-60} width={180} height={120} rx={10} fill="#0e1014" stroke={c} strokeWidth={4} />
  <rect x={-70} y={-44} width={140} height={44} rx={6} fill="#060709" stroke="#2b313c" strokeWidth={2} />
  <text y={-12} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill={RK.led}>0</text>
  <rect x={-70} y={10} width={140} height={36} rx={10} fill={rgba(RK.ice, 0.35)} stroke={RK.rail} strokeWidth={2} />
  {s >= 0.9 ? <text y={36} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill="#1a1d24">empty ice</text> : null}
</g>;
export const S0706: React.FC = () => {
  const S = useS();
  const Ls = S.at('last'), Rl = S.at('release'), Aq = S.at('acquire'), Se = S.at('sees'), Wr = S.at('writer');
  const leave = smooth(seg(S.f, Ls, Ls + 44));
  const st = S.f >= Ls + 34 ? 0 : 1;
  const wv = S.f >= Rl + 12 ? 8 : 7;
  const stamp = S.ease(Rl, 14, 16);
  const fly = smooth(seg(S.f, Aq + 20, Aq + 60));
  const readLine = S.lin(Aq, 12);
  const b1 = S.f >= Wr + 50 && S.f < Wr + 70, b2 = S.f >= Wr + 100 && S.f < Wr + 140;
  const sx = mix(560, 560, leave), sy = mix(820, 1010, leave);
  return <>
    <Arena light={[50, 40]} />
    <RustCard code={code.RW2_RDROP} x={100} y={130} s={26} at={0} d={4} out="writer" hl={[{line: 2, at: 'last'}, {line: 3, at: 'release', color: O.rel}, {line: 4, at: 'release', d: 30}]} />
    <RustCard code={code.RW2_WDROP} x={100} y={130} s={26} at="writer" d={8} hl={[{line: 2, at: 'writer', d: 8}, {line: 3, at: 'writer', d: 30, color: O.rel}, {line: 4, at: 'writer', d: 50, color: RK.rose}, {line: 5, at: 'writer', d: 100, color: RK.coral}]} />
    <Panel x={140} y={570} w={220} s={56} label="state" v={st} />
    <Panel x={440} y={570} w={380} s={56} label="writer_wake_counter" v={wv} c={RK.rose} glow={S.f >= Rl + 12 && S.f < Rl + 40 ? 1 : 0.3} />
    <Sv>
      <SkaterDefs />
      <Ice x={140} y={720} w={680} h={230} r={60} id="s706" />
      <rect x={530} y={942} width={60} height={16} fill={RK.rubber} />
      {leave < 1 ? <Skater x={sx} y={sy} c={TH.B} r={24} a={90} /> : null}
      {/* release: the snapshot stamped onto the new number */}
      {stamp > 0 ? <Mini x={770} y={612} s={mix(0.9, 0.42, stamp) * (1 - 0.0 * fly)} o={1 - fly * 0.3} /> : null}
      {readLine > 0 ? <line x1={1240} y1={770} x2={830} y2={630} stroke={O.acq} strokeWidth={4} strokeDasharray="10 8" opacity={readLine * (1 - S.lin(Wr, 8))} /> : null}
      <Resurfacer x={1300} y={820} s={1.1} a={180} cab={readLine} />
      {fly > 0 ? <Mini x={mix(770, 1500, fly)} y={mix(612, 690, fly)} s={mix(0.42, 1.2, fly)} o={1 - S.lin(Wr, 8)} c={O.acq} /> : null}
      {/* the writer unlocking: two buttons, one after the other */}
      {S.on(Wr, 20) ? <g opacity={S.lin(Wr, 10, 20)}>
        <rect x={1180} y={920} width={600} height={90} rx={14} fill="#1f232b" stroke={C.line} strokeWidth={2} />
        <circle cx={1260} cy={965} r={b1 ? 24 : 28} fill={RK.rose} stroke={b1 ? '#fff' : 'rgba(0,0,0,0.4)'} strokeWidth={b1 ? 4 : 2} />
        <circle cx={1530} cy={965} r={b2 ? 24 : 28} fill={RK.coral} stroke={b2 ? '#fff' : 'rgba(0,0,0,0.4)'} strokeWidth={b2 ? 4 : 2} />
        <Tx x={1300} y={974} s={24} w={700} c={RK.rose} a="start" f={MONO}>one writer</Tx>
        <Tx x={1570} y={974} s={24} w={700} c={RK.coral} a="start" f={MONO}>every reader</Tx>
      </g> : null}
    </Sv>
    <Lbl x={140} y={506} w={700} s={26} wt={700} c={O.rel} o={S.lin(Rl, 12) * (1 - S.lin(Wr, 8))}>release: after leaving, add one</Lbl>
    <Lbl x={1000} y={500} w={820} s={26} wt={700} c={O.acq} o={S.lin(Aq, 12) * (1 - S.lin(Wr, 8))} right>acquire: the writer reads 8, and with it, the empty ice</Lbl>
    <Lbl x={1000} y={540} w={820} s={26} wt={700} c={C.text} o={S.lin(Se, 12) * (1 - S.lin(Wr, 8))} right>it can't see the 8 without the 0: no missed wake-up</Lbl>
    <Lbl x={1000} y={860} w={780} s={26} wt={700} c={C.text} o={S.lin(Wr, 12, 20)} right>a writer unlocking can't tell who is waiting</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0707 no gap in the session (D3)
type Bar = {a: number; b: number};
export const S0707: React.FC = () => {
  const S = useS();
  const Wt = S.at('waited'), Al = S.at('always');
  const x = d3.scaleLinear().domain([0, 2.1]).range([230, 1780]);
  const LY = (i: number) => 300 + i * 42;
  const bars = useMemo(() => Array.from({length: 8}, (_, i) => { const o: Bar[] = []; let t = rnd('s707s' + i) * 0.03; while (t < 2.0) { const d = 0.03 + rnd('s707d' + i + ':' + o.length) * 0.07; o.push({a: t, b: Math.min(2.0, t + d)}); t += d + 0.004 + rnd('s707g' + i + ':' + o.length) * 0.03; } return o; }), []);
  const tNow = S.f < 40 ? 0 : S.f < Wt - 10 ? 2.0 * seg(S.f, 40, Wt - 10) : mix(2.0, 2.1, seg(S.f, Wt - 10, Wt + 20));
  // the count strip: how many readers hold the lock at each instant
  const strip = useMemo(() => d3.range(0, 2.1, 0.004).map(t => [t, bars.filter(l => l.some(b => b.a <= t && t < b.b)).length] as [number, number]), [bars]);
  const cy = d3.scaleLinear().domain([0, 8]).range([760, 690]);
  const area = (pts: [number, number][]) => pts.length ? `M${x(pts[0][0])},${cy(0)} ` + pts.map(([t, n]) => `L${x(t).toFixed(1)},${cy(n).toFixed(1)}`).join(' ') + ` L${x(pts[pts.length - 1][0])},${cy(0)} Z` : '';
  const wIn = tNow >= 0.1;
  const run = seg(S.f, Wt - 6, Wt + 20);
  return <>
    <Arena light={[50, 40]} />
    <Lbl x={100} y={130} w={1720} s={28} wt={700} c={C.text}>eight readers, 20 µs each, back to back; the writer tries after 0.1 s; the test stops the readers after 2 s</Lbl>
    <Sv>
      <Tx x={210} y={228} s={24} w={700} c={RK.res} a="end">writer</Tx>
      {d3.range(8).map(i => <g key={i}>
        <Tx x={210} y={LY(i) + 8} s={24} c={C.dim} a="end">{`reader ${i + 1}`}</Tx>
        <line x1={x(0)} y1={LY(i)} x2={x(2.1)} y2={LY(i)} stroke={C.line} strokeWidth={1.5} />
        {bars[i].filter(b => b.a < tNow).map((b, k) => <rect key={k} x={x(b.a)} y={LY(i) - 12} width={Math.max(1, x(Math.min(b.b, tNow)) - x(b.a))} height={24} rx={4} fill={rgba(SKC[i % SKC.length], 0.75)} />)}
      </g>)}
      <line x1={x(0)} y1={cy(0)} x2={x(2.1)} y2={cy(0)} stroke={C.dim} strokeWidth={2} />
      <path d={area(strip.filter(([t]) => t <= tNow))} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={2} />
      <Tx x={210} y={738} s={24} w={700} c={C.gold} a="end">readers</Tx>
      {[0, 0.5, 1, 1.5, 2].map(t => <g key={t}><line x1={x(t)} y1={cy(0)} x2={x(t)} y2={cy(0) + 10} stroke={C.dim} strokeWidth={2} /><Tx x={x(t)} y={cy(0) + 40} s={24} c={C.dim} f={MONO}>{`${t} s`}</Tx></g>)}
      {wIn ? <g>
        <rect x={x(0.1)} y={210} width={run > 0 ? (x(2.0) - x(0.1)) * run : 18} height={30} rx={6} fill={run > 0 ? RK.res : 'none'} stroke={RK.res} strokeWidth={3} strokeDasharray={run > 0 ? undefined : '6 4'} />
        {run <= 0 ? <Tx x={x(0.1) + 30} y={233} s={24} w={700} c={RK.res} a="start">waiting</Tx> : null}
        {run >= 1 ? <><rect x={x(2.0)} y={210} width={x(2.04) - x(2.0)} height={30} rx={4} fill={C.green} /><Tx x={(x(0.1) + x(2.0)) / 2} y={233} s={24} w={800} c="#0e1014">waited 2.00 s</Tx></> : null}
      </g> : null}
    </Sv>
    <Lbl x={230} y={822} w={1550} s={26} wt={700} c={C.gold} o={S.lin(Al, 12) * (1 - S.lin(Wt, 8))}>someone always holds a read lock: the count never touches zero</Lbl>
    <Lbl x={230} y={822} w={1550} s={26} wt={700} c={C.text} o={S.lin(Wt, 12, 10)}>writer starvation: it got in only when the readers stopped</Lbl>
    <Note x={230} y={864} w={1550} at={0} d={60} s={24}>bars not to scale: each read lock lasts 20 µs, far too short to draw</Note>
    <Lbl x={230} y={912} w={1550} s={28} wt={700} c={C.text} o={S.lin('eight', 12)}>version 1: writer waited <Cd>2.000–2.010 s</Cd>   ·   version 2: <Cd>2.000–2.004 s</Cd></Lbl>
    <Note x={230} y={958} w={1550} at="eight" d={20} s={24}>{MEAS}; ten trials each</Note>
  </>;
};

// ------------------------------------------------------------------ S0708 odd (SVG, with tint), and a pause
const R8 = {x: 240, y: 40, w: 760, h: 300};
export const S0708: React.FC = () => {
  const S = useS();
  const Pl = S.at('plus'), Ev = S.at('even'), Th = S.at('three'), Sp = S.at('suppose');
  const clk = pauseClock(S);
  const pull = smooth(seg(S.f, Pl, Pl + 40));
  const v = S.f >= Pl + 30 ? 7 : 6;
  const tAmt = 0.38 * S.lin(Pl, 20, 30);
  const guards = S.lin(Pl, 14, 44);
  const fourth = smooth(seg(S.f, Ev + 30, Ev + 90)), away = smooth(seg(S.f, Th, Th + 40));
  const gx = R8.x + 330;
  const fy = mix(mix(540, R8.y + R8.h + 64, fourth), 560, away);
  const sk = (i: number): [number, number] => { const a = i * 2.1 + clk * 0.03; return [R8.x + R8.w / 2 + Math.cos(a) * (230 + 40 * i), R8.y + R8.h / 2 + Math.sin(a) * 90]; };
  return <>
    <Arena light={[50, 40]} />
    <RustCard code={code.RW3_DOC} x={100} y={130} s={26} at={0} d={4} hl={[{line: 0, at: 'plus'}, {line: 1, at: 'even', d: -60}, {line: 3, at: 'even'}, {line: 4, at: 'even'}]} />
    <Fx x={100} y={400} w={1300} h={610} effects={tAmt > 0 ? [tint({color: RK.res, amount: tAmt})] : []}>
      <svg width={1300} height={610} viewBox="0 0 1300 610" style={{position: 'absolute', left: 0, top: 0}}>
        <SkaterDefs />
        <rect width={1300} height={610} rx={18} fill={RK.ground} />
        <Ice x={R8.x} y={R8.y} w={R8.w} h={R8.h} r={80} id="s708" />
        <rect x={gx - 30} y={R8.y + R8.h - 8} width={60} height={16} fill={RK.rubber} />
        <rect x={gx + 40} y={R8.y + R8.h + 8} width={64} height={16} rx={3} fill="#4a5262" stroke="#2a303b" strokeWidth={2} />
        <Guards x={gx + 72} y={R8.y + R8.h + 14} s={0.7} o={guards} />
        {[0, 1, 2].map(i => { const p = sk(i); return <Skater key={i} x={p[0]} y={p[1]} c={SKC[i]} r={24} a={i * 120 + clk * 1.7} />; })}
        {S.on(Ev, 30) ? <Skater x={gx} y={fy} c={SKC[3]} r={24} a={away > 0 ? 90 : -90} /> : null}
        <Resurfacer x={mix(1360, gx + 260, pull)} y={R8.y + R8.h + 110} a={180} s={0.85} />
        <text x={R8.x + R8.w + 60} y={R8.y + 60} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.dim} letterSpacing={2}>THE RINK</text>
      </svg>
    </Fx>
    <Panel x={1460} y={420} w={300} s={72} label="state" v={v} />
    <Lbl x={1440} y={590} w={360} s={30} wt={800} c={C.text} center o={S.lin(Th, 12, 30)}>7 = 3 × 2 + 1</Lbl>
    <Lbl x={1440} y={640} w={360} s={26} wt={700} c={RK.rose} center o={S.lin(Th, 12, 50)}>odd: a writer is waiting</Lbl>
    <Lbl x={1440} y={720} w={380} s={26} wt={700} c={C.text} o={S.lin(Pl, 12, 40)}>state: readers × 2, plus 1 if a writer waits</Lbl>
    <Lbl x={1440} y={800} w={380} s={26} wt={700} c={C.text} o={S.lin(Ev, 12)}><Cd>u32::MAX</Cd> is odd: readers join only when even</Lbl>
    <Lbl x={1440} y={890} w={380} s={28} wt={700} c={C.gold} o={S.lin(Sp, 12)}>state = 7: how many readers? can another join?</Lbl>
    <Ring x={1700} y={250} />
  </>;
};

// ------------------------------------------------------------------ S0709 the gate closes behind them (Matter.js)
const KO9 = 235, N9 = 10;
const bakeQueue = () => bakeMatter(540, e => {
  const st = {isStatic: true, friction: 0, restitution: 0.3};
  Matter.Composite.add(e.world, [Matter.Bodies.rectangle(1300, 460, 1400, 40, st), Matter.Bodies.rectangle(1840, 380, 20, 160, st)]);
  const D = Array.from({length: N9}, (_, i) => Matter.Bodies.circle(2100 + i * 60, 200, 22, {restitution: 0.45, friction: 0, frictionAir: 0.002, density: 0.002}));
  Matter.Composite.add(e.world, D);
  const bar = Matter.Bodies.rectangle(1400, 385, 16, 110, st);
  return {track: D, each: k => {
    if (k === KO9) Matter.Composite.add(e.world, bar);
    D.forEach((b, i) => { if (k < i * 34) { Matter.Body.setPosition(b, {x: 2100 + i * 60, y: 200}); Matter.Body.setVelocity(b, {x: 0, y: 0}); } else if (k === i * 34) { Matter.Body.setPosition(b, {x: 1800, y: 417}); Matter.Body.setVelocity(b, {x: -2.2, y: 0}); } });
  }};
}, 4);
export const S0709: React.FC = () => {
  const S = useS();
  const snaps = useMemo(bakeQueue, []);
  const Ad = S.at('adds'), Od = S.at('odd'), Th = S.at('three'), Ff = S.at('fifteen'), Tk = S.at('take'), Wt = S.at('wait');
  const k = S.f - Ad;
  const snap = snapAt(snaps, k);
  const drop = S.ease(Od, 10);
  // three readers already on the ice leave one by one: 7, 5, 3, then 1
  const outs = [Th - 150, Th - 80, Th];
  const onIce = outs.filter(o => S.f < o).length;
  const odd = S.f >= Od ? 1 : 0;
  const resIn = smooth(seg(S.f, Th + 20, Th + 70));
  const v = S.f >= Th + 40 ? MAX : 2 * onIce + odd;
  const wwc = S.f >= Th + 8 ? 9 : 8;
  const watch = seg(S.f, Ff, Ff + 30);
  return <>
    <Arena light={[60, 40]} />
    <Lbl x={100} y={140} w={800} s={30} wt={700} c={C.text} o={S.lin(0, 12, 6) * (1 - S.lin(Tk, 8))}>read lock: even? add two. odd? wait.</Lbl>
    <RustCard code={code.RW3_WRITE_A} x={100} y={130} s={26} at="take" out="wait" hl={[{line: 4, at: 'take'}, {line: 5, at: 'take'}, {line: 12, at: 'odd', color: RK.rose}, {line: 13, at: 'odd', color: RK.rose}, {line: 15, at: 'odd', d: 20, color: RK.rose}]} />
    <RustCard code={code.RW3_WRITE_B} x={100} y={130} s={26} at="wait" d={6} out="three" hl={[{line: 1, at: 'wait', d: 10}, {line: 3, at: 'wait', d: 30}, {line: 4, at: 'wait', d: 50}]} />
    <RustCard code={code.RW3_RDROP} x={100} y={500} s={26} at="three" d={6} hl={[{line: 3, at: 'three', d: 6}, {line: 4, at: 'three', d: 30}, {line: 7, at: 'three', d: 60, color: RK.rose}, {line: 8, at: 'three', d: 60, color: RK.rose}]} />
    <Sv>
      <SkaterDefs />
      <defs><clipPath id="s709clip"><rect x={1220} y={130} width={600} height={360} /></clipPath></defs>
      <rect x={1220} y={130} width={600} height={360} rx={16} fill="#14171d" stroke={C.line} strokeWidth={2} />
      <rect x={1220} y={440} width={180} height={40} fill={rgba(RK.ice, 0.35)} />
      <rect x={1400} y={440} width={420} height={40} fill="#2a2f38" />
      <Tx x={1310} y={250} s={24} c={C.dim} ls={2}>ICE</Tx>
      <Tx x={1610} y={250} s={24} c={C.dim} ls={2}>QUEUE</Tx>
      <rect x={1392} y={262} width={16} height={48} fill={RK.board} />
      <g clipPath="url(#s709clip)">
        {snap.map((p, i) => p.x < 2000 ? <g key={i} transform={`translate(${p.x},${p.y}) rotate(${p.a * 180 / Math.PI})`}>
          <circle r={22} fill={SKC[i % SKC.length]} stroke="rgba(0,0,0,0.45)" strokeWidth={2} /><circle r={22} fill="url(#skaterShade)" /><line x1={0} y1={-20} x2={0} y2={-8} stroke="#1a1d24" strokeWidth={3} />
        </g> : null)}
        {drop > 0 ? <rect x={1392} y={mix(250, 330, drop)} width={16} height={110} fill={RK.rose} rx={4} /> : null}
        {/* three on the ice, seen side on, leaving one by one */}
        {[0, 1, 2].map(i => { const u = smooth(seg(S.f, outs[i], outs[i] + 20)); return u < 1 ? <circle key={i} cx={1260 + i * 50 - 120 * u} cy={300 + i * 40} r={20} fill={SKC[4 + i]} opacity={1 - u} /> : null; })}
        {resIn > 0 ? <g transform={`translate(${mix(1760, 1310, resIn)},${336})`}><rect x={-60} y={-34} width={120} height={68} rx={12} fill={RK.res} stroke="#2c7c74" strokeWidth={3} /><rect x={-60} y={-58} width={50} height={30} rx={6} fill="#1d2b33" /></g> : null}
      </g>
      <Stopwatch x={1330} y={850} r={50} t={0.12 * watch} label="15–44 µs" o={S.lin(Ff, 10)} c={C.green} />
      {S.on(Ff) ? <g opacity={S.lin(Ff, 10, 10)}>
        <rect x={1440} y={806} width={370} height={26} rx={5} fill={RK.res} />
        <rect x={1440} y={860} width={Math.max(2, 370 * 44e-6 / 2)} height={26} fill={C.green} />
        <Tx x={1440} y={798} s={24} w={700} c={RK.res} a="start">2.00 s, before</Tx>
        <Tx x={1450} y={910} s={24} w={700} c={C.green} a="start">version 3</Tx>
      </g> : null}
    </Sv>
    <Panel x={1260} y={520} w={260} s={52} label="state" v={v === MAX ? '4294967295' : v} c={v === MAX ? RK.res : RK.led} style={{width: v === MAX ? 360 : 260}} />
    <Panel x={1540} y={656} w={240} s={44} label="writer_wake_counter" v={wwc} c={RK.rose} o={S.lin(Wt, 12)} />
    <Lbl x={1440} y={150} w={364} s={24} wt={700} c={RK.rose} o={S.lin(Od, 10) * (1 - S.lin(Th, 8))} right>state made odd: no new readers</Lbl>
    <Lbl x={1440} y={150} w={364} s={24} wt={700} c={RK.rose} o={S.lin(Th, 10, 8)} right>3 to 1: the last reader wakes the writer</Lbl>
    <Note x={1220} y={950} w={600} at="fifteen" d={10} s={24}>version 3: 14.6–43.9 µs, ten trials; {MEAS}</Note>
    <Illus x={1232} y={142} at="adds" />
  </>;
};

// ------------------------------------------------------------------ S0710 two calls per pass (SVG)
export const S0710: React.FC = () => {
  const S = useS();
  const passEnds = [150, 300, 450, 560].filter(f => f < S.dur);
  const done = passEnds.filter(f => S.f >= f).length;
  const flash = passEnds.some(f => S.f >= f && S.f < f + 16);
  const cur = Math.min(passEnds.length - 1, done);
  const start = cur === 0 ? 10 : passEnds[cur - 1] + 14, end = passEnds[cur] - 6;
  const p = smooth(seg(S.f, start, end));
  const rx = 160 + 520 * (cur % 2 === 0 ? p : 1 - p), ry = 640 + (cur % 2 === 0 ? 0 : 110);
  const Rm = S.at('room');
  return <>
    <Arena light={[50, 40]} />
    <RustCard code={code.RW3_WDROP} x={100} y={130} s={26} at={0} d={4} hl={[{line: 4, at: 'twice', color: RK.rose}, {line: 5, at: 'twice', color: RK.coral}]} />
    <Sv>
      <Ice x={100} y={560} w={740} h={300} r={70} id="s710" />
      <Resurfacer x={rx} y={ry} s={0.75} a={cur % 2 === 0 ? 0 : 180} o={S.f < passEnds[passEnds.length - 1] ? 1 : 0} />
      <Booth x={960} y={640} s={0.8} lamp={flash ? 1 : 0} id="s710b" />
      {Array.from({length: done}, (_, i) => <g key={i}>
        <rect x={900} y={950 - i * 40} width={52} height={30} rx={6} fill={RK.rose} />
        <rect x={964} y={950 - i * 40} width={52} height={30} rx={6} fill={RK.coral} />
      </g>)}
      <Tx x={958} y={1010} s={24} w={700} c={C.dim}>per pass</Tx>
      {S.on(Rm) ? <path d={`M1390,${606} H1500`} stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin(Rm, 10)} /> : null}
    </Sv>
    <Tally x={1090} y={560} w={300} s={48} v={done * 2} label="rwlock: wake calls" />
    <Tally x={1500} y={560} w={300} s={48} v={0} label="three-state mutex" />
    <Lbl x={1090} y={700} w={710} s={24} wt={600} c={C.dim} o={S.lin(0, 12, 20)}>write-unlocking: wake one writer and wake all readers, waiting or not</Lbl>
    <Lbl x={1090} y={776} w={710} s={24} wt={600} c={C.dim} o={S.lin(0, 12, 20)}>the mutex's tally: one thread, 5,000,000 locks, as at the start</Lbl>
    <Lbl x={1090} y={840} w={710} s={28} wt={700} c={C.green} o={S.lin('fine', 12)}>mostly reading: fine</Lbl>
    <Lbl x={1090} y={890} w={710} s={28} wt={700} c={C.gold} o={S.lin('three', 12)}>general use: make writing nearly as cheap as the mutex</Lbl>
    <Lbl x={1390} y={500} w={420} s={26} wt={800} c={C.gold} o={S.lin(Rm, 12)} right>the gap to close</Lbl>
    <Illus x={1600} y={960} at={0} d={20} />
  </>;
};

// ------------------------------------------------------------------ S0801 the tally, again (callbacks to S0-1 and S3-2)
type Col = {t: string; cue: string; lines: React.ReactNode[]; mark: string};
const COLS: Col[] = [
  {t: 'Mutex', cue: 'mutex', mark: '2', lines: [<><Cd>state</Cd>: 0 / 1 / <Cd c={RK.rose}>2</Cd></>, 'a third state: locked, someone waiting']},
  {t: 'Condvar', cue: 'condvar', mark: 'waiters', lines: [<><Cd>counter</Cd>, <Cd c={RK.rose}>num_waiters</Cd></>, 'counted its waiters']},
  {t: 'RwLock', cue: 'rwlock', mark: 'odd', lines: [<Cd c={RK.rose}>writer_wake_counter</Cd>, <><Cd>state</Cd> = readers × 2 + <Cd c={RK.rose}>1</Cd></>]},
];
export const S0801: React.FC = () => {
  const S = useS();
  const Sp = S.at('spinning'), So = S.at('someone');
  const PX = 560, PY = 520;
  const ledge: [number, number] = [PX + PLAN.ledge[0], PY + PLAN.ledge[1]];
  const clear = S.lin(Sp, 20);
  // the last skater: from the ice, past the bare ledge, through the corridor, into the room; the lamp stays dark
  const w = smooth(seg(S.f, Sp + 40, So + 30));
  const path: [number, number][] = [[PX + 420, PY + 150], [PX + 280, PY + 260], [PX + 280, PY + 330], [PX + 280, PY + 410]];
  const seg3 = w * 3, si = Math.min(2, Math.floor(seg3)), u = seg3 - si;
  const kx = mix(path[si][0], path[si + 1][0], u), ky = mix(path[si][1], path[si + 1][1], u);
  const glance = seg(w, 0.25, 0.35) * (1 - seg(w, 0.5, 0.6));
  return <>
    <Arena light={[50, 40]} />
    {COLS.map((c, i) => { const o = S.lin(c.cue, 12); return o > 0 ? <div key={i} style={{position: 'absolute', left: 100 + i * 590, top: 130, width: 540, opacity: o, background: '#1f232b', border: `2px solid ${rgba(RK.rose, 0.5)}`, borderTop: `5px solid ${RK.rose}`, borderRadius: 16, padding: '18px 24px', boxSizing: 'border-box', height: 230}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text}}>{c.t}</div>
      {c.lines.map((l, k) => <div key={k} style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, marginTop: 10}}>{l}</div>)}
    </div> : null; })}
    <Lbl x={100} y={380} w={1720} s={30} wt={700} c={C.text} center o={S.lin(0, 12, 20) * (1 - S.lin('mutex', 10))}>each lock: simple and correct first, the operating system doing the waiting</Lbl>
    <Lbl x={100} y={420} w={1720} s={30} wt={700} c={RK.rose} center o={S.lin(0, 12, 200)}>every improvement: keep track of whether someone is waiting</Lbl>
    <Sv>
      <SkaterDefs />
      <RinkPlan x={PX} y={PY} id="s801" lamp={0} />
      <Guards x={ledge[0]} y={ledge[1] - 2} s={0.62} o={1 - clear} />
      {COLS.map((c, i) => { const at = S.at(c.cue, 16); const p = smooth(seg(S.f, at, at + 26)); if (p <= 0 || clear >= 1) return null;
        const x0 = 370 + i * 590, y0 = 380, x1 = ledge[0] + [84, 180, 288][i], y1 = ledge[1] + 6, hw = c.mark.length * 7.2 + 14;
        return <g key={i} transform={`translate(${mix(x0, x1, p)},${mix(y0, y1, p) - Math.sin(p * Math.PI) * 60})`} opacity={1 - clear}>
          <rect x={-hw} y={-18} width={2 * hw} height={36} rx={18} fill={RK.rose} stroke="rgba(0,0,0,0.4)" strokeWidth={2} />
          <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill="#1a1d24">{c.mark}</text>
        </g>; })}
      {w > 0 && w < 1 ? <Skater x={kx} y={ky} c={TH.A} r={20} a={90} /> : null}
      {glance > 0 ? <line x1={kx} y1={ky} x2={ledge[0]} y2={ledge[1]} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={glance} /> : null}
    </Sv>
    <Tally x={140} y={560} w={330} s={44} v={5_000_000} label="two states: wake calls" />
    <Tally x={140} y={720} w={330} s={44} v={0} label="three states: wake calls" c={RK.coral} />
    <Lbl x={1420} y={600} w={400} s={34} wt={800} c={C.gold} o={S.lin(Sp, 12)}>spinning: it depends</Lbl>
    <Lbl x={1420} y={660} w={400} s={26} wt={600} c={C.dim} o={S.lin(Sp, 12, 30)}>measure it, on your own machine</Lbl>
    <Lbl x={1420} y={780} w={400} s={34} wt={800} c={RK.rose} o={S.lin(So, 12)}>only wake someone if someone is waiting</Lbl>
  </>;
};
