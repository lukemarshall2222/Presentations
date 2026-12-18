// Getting data without waiting (S0601–S0607).
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx} from '../fx';
import {P} from '../palette';
import {V, fmt} from '../values';
import {Head, Tag, SvgL, Dot, Skier, Hut, Pine, Slope, Say, Pill, Tx, Lab, Bell, ez, go, lin, pulse, lerp, clamp01, steps, easeIO, R, Pt} from '../motifs';

// ================================================================ S0601 The oven window
export const S0601: React.FC = () => {
  const S = useS();
  const gy = 830, xa = 400, xb = 1130, trip = 46;
  const start = S.at('go'), stop = S.at('wire');
  const n = Math.max(1, Math.floor((stop - start) / trip));
  const tw = S.on('go') ? Math.min(S.f - start, n * trip) : 0;
  const trips = Math.floor(tw / trip), u = (tw % trip) / trip;
  const walking = S.on('go') && tw < n * trip;
  const once = S.on('irq', 6) ? clamp01((S.f - S.at('irq', 6)) / 60) : 0;
  const tri = (q: number) => q < 0.42 ? easeIO(q / 0.42) : q < 0.56 ? 1 : 1 - easeIO((q - 0.56) / 0.44);
  const pos = walking ? tri(u) : once > 0 ? tri(once) : 0;
  const depth = Math.min(96, (trips + (walking ? u : 0)) * 11);
  const dx = lerp(xa, xb, pos), inTrench = clamp01((dx - xa - 20) / 90) * clamp01((xb + 30 - dx) / 60);
  const dyT = depth * inTrench;
  const timer = S.on('wire') ? S.sp('wire', 4, {damping: 12}) : 0;
  const ring = S.on('ring') ? clamp01((S.f - S.at('ring')) / 45) : 0, rung = S.on('ring') ? 1 : 0;
  const wp = go(S, 'wire', 34, 14), tray = S.on('irq', 34) ? S.sp('irq', 34) : 0;
  const asking = walking && u > 0.36 && u < 0.66;
  return <>
    <SvgL>
      <path d={`M-20,${gy} H${xa + 20} C${xa + 80},${gy + 2} ${xa + 90},${gy + depth} ${xa + 160},${gy + depth} H${xb - 60} C${xb},${gy + depth} ${xb},${gy} ${xb + 60},${gy} H1940 V1090 H-20 Z`} fill={P.slope} stroke={P.snow} strokeWidth={6} />
      {depth > 12 ? <path d={`M${xa + 190},${gy + depth + 26} H${xb - 90}`} stroke={rgba(P.deep, 0.5)} strokeWidth={5} strokeDasharray="26 22" /> : null}
      <Pine x={110} y={gy} s={1.5} /><Pine x={1846} y={gy} s={1.7} />
      {/* the café bench where the processor's dot belongs */}
      <path d={`M170,${gy - 70} H380 M190,${gy - 70} V${gy} M360,${gy - 70} V${gy} M170,${gy - 130} H380 M180,${gy - 130} V${gy - 70}`} stroke={P.woodHi} strokeWidth={13} strokeLinecap="round" fill="none" />
      <Tx x={275} y={gy + 52} s={30} c={P.blue}>the processor</Tx>
      {/* the oven */}
      <rect x={1560} y={300} width={90} height={190} fill="#7a4434" stroke={P.deep} strokeWidth={5} /><path d="M1546,300 H1664" stroke={P.snow} strokeWidth={14} strokeLinecap="round" />
      <path d={`M1190,${gy} V600 Q1190,430 1460,430 Q1730,430 1730,600 V${gy} Z`} fill="#9a5844" stroke={P.deep} strokeWidth={6} />
      {Array.from({length: 22}, (_, i) => { const row = Math.floor(i / 6), x = 1216 + (i % 6) * 88 + (row % 2) * 34, y = 520 + row * 82; return x > 1660 ? null : <rect key={i} x={x} y={y} width={58} height={24} rx={4} fill={rgba('#000000', 0.14)} />; })}
      <path d="M1180,604 Q1180,418 1460,418 Q1740,418 1740,604" fill="none" stroke={P.snow} strokeWidth={14} strokeLinecap="round" />
      <path d={`M1216,${gy - 34} V690 Q1216,620 1300,620 Q1384,620 1384,690 V${gy - 34} Z`} fill={P.deep} stroke={P.steel} strokeWidth={9} /><path d={`M1232,${gy - 50} V692 Q1232,636 1300,636 Q1368,636 1368,692 V${gy - 50} Z`} fill={rung ? '#ffcf6b' : '#d9703a'} opacity={rung ? 0.95 : 0.55 + 0.1 * Math.sin(trips * 1.7)} />
      <Tx x={1556} y={720} s={42} c={P.snow} wt={800}>the sensor</Tx>
      {/* the timer, and the wire that carries its ring */}
      {timer > 0 ? <g opacity={Math.min(1, timer * 1.5)}>
        <path d={`M1400,${382} C1200,250 620,250 330,${gy - 190}`} fill="none" stroke={P.coral} strokeWidth={ring > 0 && ring < 1 ? 11 : 7} strokeDasharray="1300" strokeDashoffset={1300 * (1 - wp)} strokeLinecap="round" />
        {rung && ring < 1 ? (() => { const t = clamp01((S.f - S.at('ring')) / 16), m = 1 - t; const bx = m * m * m * 1400 + 3 * m * m * t * 1200 + 3 * m * t * t * 620 + t * t * t * 330, by = m * m * m * 382 + 3 * m * m * t * 250 + 3 * m * t * t * 250 + t * t * t * (gy - 190); return <circle cx={bx} cy={by} r={20} fill={P.gold} />; })() : null}
        <g transform={`translate(1460,${lerp(200, 372, timer)})`}><circle r={54} fill={P.paper} stroke={P.gold} strokeWidth={10} /><path d={`M0,0 V-34`} stroke={P.err} strokeWidth={7} strokeLinecap="round" transform={`rotate(${rung ? 0 : 60 + 290 * clamp01((S.f - S.at('wire')) / Math.max(1, S.at('ring') - S.at('wire')))})`} /><circle r={7} fill={P.ink} /></g>
        <Bell x={1460} y={lerp(110, 282, timer)} s={1.15} ring={ring} />
        {wp > 0.9 ? <Pill x={800} y={318} c={P.coral} s={32}>data ready</Pill> : null}
      </g> : null}
      {/* the tray comes out */}
      {tray > 0 ? <g opacity={Math.min(1, tray * 1.4)} transform={`translate(${lerp(120, 0, tray) - 250},0)`}><rect x={1176} y={gy - 72} width={236} height={16} rx={6} fill={P.steel} />{[0, 1, 2, 3].map(i => <Dot key={i} x={1212 + i * 54} y={gy - 98} r={21} c={P.coral} bit={V.bytes.i.bits[i]} />)}</g> : null}
      <Skier x={pos > 0 ? dx : 275} y={pos > 0 ? gy - 46 + dyT : gy - 112} r={30} c={P.blue} glow={ring > 0 && ring < 0.6 ? 1 : 0} />
      {asking ? <g><Pill x={1000} y={640} c={P.blue} s={36}>is it ready?</Pill>{u > 0.5 ? <Pill x={1130} y={570} c={P.err} s={32}>no</Pill> : null}</g> : null}
    </SvgL>
    {S.on('ask') ? <Say x={100} y={196} at="ask" s={38} c={P.err} o={S.on('wire') ? 0.55 : 1}><span>ask, ask, ask… <b style={{color: P.gold}}>{trips}</b> trips</span></Say> : null}
    {S.on('irq') ? <Say x={100} y={268} at="irq" s={38} c={P.coral}><span>one ring, <b>one trip</b></span></Say> : null}
    <Head>Tell me when it's ready</Head>
    <Tag />
  </>;
};

// ================================================================ S0602 Four short visits
export const S0602: React.FC = () => {
  const S = useS();
  const xs = 640, xp = 1180, y0 = 262, y1 = 1000, bw = 104;
  const ev = [{k: 'dr', y: 360, t: 'start: send a byte'}, {k: 'b1', y: 530, t: 'send the next byte'}, {k: 'b2', y: 690, t: 'and the next'}, {k: 'flag', y: 842, t: 'done: set a flag'}];
  const nh = 74;
  const n = ev.filter(e => S.on(e.k)).length;
  const now = S.on('main') ? lerp(842 + nh, y1, go(S, 'main', 40)) : steps(S, 320, ev.map(e => [e.k, e.y + nh] as [string, number]), 16);
  const arrow = (y: number, dir: 1 | -1, c: string, k: string, d: number, t?: string, ty = -18) => {
    if (!S.on(k, d)) return null;
    const p = S.ease(k, 16, d), a = dir > 0 ? xs + 46 : xp - 66, b = dir > 0 ? xp - 66 : xs + 46, x = lerp(a, b, p);
    return <g><path d={`M${a},${y} H${x - dir * 16}`} stroke={c} strokeWidth={8} strokeLinecap="round" /><polygon points={`${x},${y} ${x - dir * 26},${y - 15} ${x - dir * 26},${y + 15}`} fill={c} />{t ? <Tx x={(xs + xp) / 2} y={y + ty} s={30} c={c} o={p}>{t}</Tx> : null}</g>;
  };
  const byte = (y: number, dir: 1 | -1, c: string, k: string, d: number, bits: number[]) => S.on(k, d) ? <g opacity={S.lin(k, 8, d + 10)}>{bits.map((b, i) => <Dot key={i} x={(xs + xp) / 2 - 98 + i * 28} y={y} r={11} c={c} bit={b} />)}</g> : null;
  const flag = S.on('flag') ? S.sp('flag', 10) : 0;
  return <>
    <SvgL>
      <path d={`M${420},${y0} V${y1 - 10}`} stroke={P.rope} strokeWidth={4} /><polygon points={`408,${y1 - 14} 432,${y1 - 14} 420,${y1 + 8}`} fill={P.rope} /><Tx x={398} y={y0 + 26} s={27} a="end" c={C.dim}>time</Tx>
      {/* the sensor's rail */}
      <rect x={xs - 34} y={y0} width={68} height={y1 - y0} rx={16} fill={rgba(P.coral, 0.22)} stroke={P.coral} strokeWidth={4} /><Pill x={xs} y={220} c={P.coral} s={32}>sensor</Pill>
      {/* the processor's main program, down to now */}
      <rect x={xp - bw / 2} y={y0} width={bw} height={y1 - y0} rx={16} fill="none" stroke={rgba(P.blue, 0.4)} strokeWidth={3} strokeDasharray="8 10" />
      <rect x={xp - bw / 2} y={y0} width={bw} height={now - y0} rx={12} fill={P.blueLo} stroke={P.blue} strokeWidth={4} /><Pill x={xp} y={220} c={P.blue} s={32}>processor</Pill>
      <Tx x={xp} y={306} s={24} c={P.snow}>main</Tx><Tx x={xp} y={332} s={24} c={P.snow}>program</Tx>
      {/* each interrupt cuts a notch out of it */}
      {ev.map((e, i) => { if (!S.on(e.k)) return null; const p = ez(S, e.k, 14, 4); return <g key={e.k}>
        <rect x={xp - bw / 2 - 4} y={e.y} width={bw + 8} height={nh} fill={P.night} /><path d={`M${xp - bw / 2},${e.y} H${xp + bw / 2} M${xp - bw / 2},${e.y + nh} H${xp + bw / 2}`} stroke={P.blue} strokeWidth={4} />
        <g transform={`translate(${lerp(0, 92, p)},0)`}><rect x={xp - bw / 2} y={e.y + 4} width={lerp(bw, 520, p)} height={nh - 8} rx={10} fill={rgba(P.gold, 0.18)} stroke={P.gold} strokeWidth={4} /><Tx x={xp - bw / 2 + 26} y={e.y + 48} s={34} mono a="start" c={P.gold} o={p}>{i + 1}</Tx><Tx x={xp - bw / 2 + 70} y={e.y + 47} s={31} a="start" o={p}>{e.t}</Tx></g>
      </g>; })}
      {arrow(396, 1, P.coral, 'dr', 0, 'data ready')}
      {arrow(548, -1, P.blue, 'b1', 6)}{byte(520, -1, P.blue, 'b1', 6, V.bytes.H.bits)}{arrow(592, 1, P.coral, 'b1r', 0)}{byte(622, 1, P.coral, 'b1r', 0, V.bytes.i.bits)}
      {arrow(708, -1, P.blue, 'b2', 4)}{byte(680, -1, P.blue, 'b2', 4, V.bytes.U.bits)}{arrow(752, 1, P.coral, 'b2', 18)}{byte(782, 1, P.coral, 'b2', 18, V.bytes.e.bits)}
      {flag > 0 ? <g transform={`translate(${xp + bw / 2 + 528},${lerp(930, 842, flag)})`} opacity={Math.min(1, flag * 1.5)}><path d="M0,74 V-58" stroke={P.woodHi} strokeWidth={10} strokeLinecap="round" /><path d="M3,-56 H78 L62,-32 L78,-8 H3 Z" fill={P.coral} /></g> : null}
      {S.on('main') ? <Tx x={xp + bw / 2 + 24} y={972} s={36} c={P.snow} a="start" wt={800} o={S.lin('main', 12, 10)}>← use the data</Tx> : null}
    </SvgL>
    <Say x={100} y={400} w={270} at={0} d={10} s={30} c={P.gold}><span><b>interrupt:</b> a short piece of code cuts in</span></Say>
    {n > 0 ? <div style={{position: 'absolute', left: 100, top: 640, fontFamily: FONT, color: C.text}}><div style={{fontFamily: MONO, fontSize: 104, fontWeight: 800, color: P.gold, lineHeight: 1}}>{n}</div><div style={{fontSize: 30, fontWeight: 600, marginTop: 6}}>interruption{n === 1 ? '' : 's'}</div></div> : null}
    <Head>A byte at a time</Head>
    <Tag />
  </>;
};

// ================================================================ the roped queue pen
const PX = (i: number) => 1500 - i * 84, PY = 640;            // place 0 is at the front, next to the lift
const Pen: React.FC<{line?: number | null; lineC?: string; lit?: number; liftX?: number; places?: boolean; o?: number; rev?: boolean; hook?: number}> = ({line = 8, lineC = P.err, lit = 0, places = true, o = 1, hook = 0}) => (
  <g opacity={o}>
    <path d={`M${PX(15) - 60},${PY + 46} H1940 V1090 H-20 V${PY + 46} Z`} fill={P.slope} /><path d={`M-20,${PY + 46} H1940`} stroke={P.snow} strokeWidth={6} />
    {places ? Array.from({length: 16}, (_, i) => <ellipse key={i} cx={PX(i)} cy={PY + 46} rx={30} ry={7} fill={rgba(P.deep, 0.5)} />) : null}
    {Array.from({length: 9}, (_, i) => <g key={i}><rect x={PX(15) - 50 + i * 168 - 6} y={PY - 70} width={12} height={118} rx={5} fill={P.woodHi} /><circle cx={PX(15) - 50 + i * 168} cy={PY - 74} r={10} fill={P.gold} />{i < 8 ? <path d={`M${PX(15) - 50 + i * 168},${PY - 60} q84,30 168,0`} fill="none" stroke={P.coral} strokeWidth={6} /> : null}</g>)}
    {line !== null ? <g><path d={`M${PX(line - 1) - 42},${PY + 50} l-22,66`} stroke={lineC} strokeWidth={13} strokeLinecap="round" /></g> : null}
    {/* the lift: the wire */}
    <rect x={1640} y={PY - 300} width={18} height={348} fill={P.woodHi} /><circle cx={1649} cy={PY - 300} r={40} fill={P.deep} stroke={P.ropeHi} strokeWidth={8} />{[0, 60, 120].map(a => <path key={a} d="M-32,0 H32" stroke={P.ropeHi} strokeWidth={5} transform={`translate(1649,${PY - 300}) rotate(${a + hook * 60})`} />)}
    <path d={`M1649,${PY - 340} H1940 M1649,${PY - 260} H1940`} stroke={P.ropeHi} strokeWidth={6} />
  </g>
);
/** a dot on its way out: up the lift and along the wire */
const leave = (t: number): {x: number; y: number; o: number} => { const a = clamp01(t / 12), b = clamp01((t - 12) / 26); return {x: t < 12 ? lerp(PX(0), 1700, a) : lerp(1700, 1960, b), y: t < 12 ? lerp(PY, PY - 220, a * a) : PY - 220, o: 1 - clamp01((b - 0.8) * 5)}; };

// ================================================================ S0603 The lift queue
export const S0603: React.FC = () => {
  const S = useS();
  const per = 13, f = S.f, dr = S.at('drop'), fd = S.at('feed'), rc = S.at('recv');
  const half = V.fifo.half, size = V.fifo.size;
  const sending = !S.on('recv');
  const dots: React.ReactNode[] = [];
  let bell = 0, bellOn = 0;
  if (S.on('drop') && sending) {
    const gone = S.on('feed') ? Math.floor((f - fd) / per) : 0;                  // how many have been taken to the wire
    const callF = fd + half * per, refill = callF + 9;                         // eight left: the bell; the next handful lands just in time
    if (f >= callF) { bell = clamp01((f - callF) / 34); bellOn = 1 - clamp01((f - refill - 14) / 14); }
    for (let j = 0; j < size + half; j++) {
      const b = V.frames_hi[Math.floor(j / 8) % 3][1 + j % 8];
      const born = j < size ? dr + j * 1.6 : refill + (j - size) * 1.4; if (f < born) continue;
      const out = fd + j * per;
      if (f >= out) { const q = leave(f - out); if (q.o > 0) dots.push(<Skier key={j} x={q.x} y={q.y} r={24} c={P.blue} bit={b} o={q.o} />); continue; }
      const moved = gone + (S.on('feed') ? easeIO(clamp01(((f - fd) % per) / 8)) - 1 : 0), place = j - Math.max(0, S.on('feed') ? moved + 1 : 0);
      const land = clamp01((f - born) / 12);
      dots.push(<Skier key={j} x={PX(place)} y={lerp(PY - 320, PY, land * land)} r={24} c={P.blue} bit={b} />);
    }
  }
  if (!sending) {
    const arr = 4, lot = S.at('lot'), again = S.at('half') - 14;
    const n0 = Math.min(half, Math.floor((f - rc - 8) / arr)), up = S.on('lot', 4) ? clamp01((f - lot - 4) / 22) : 0;
    if (n0 >= half) { bell = clamp01((f - rc - 8 - half * arr) / 34); bellOn = 1 - up; }
    for (let j = 0; j < half; j++) { const t = f - rc - 8 - j * arr; if (t < 0 || up >= 1) continue; const u = clamp01(t / 14); dots.push(<Skier key={'r' + j} x={lerp(150, PX(j), easeIO(u))} y={PY - 330 * easeIO(up)} r={24} c={P.coral} bit={V.bytes.i.bits[j]} o={1 - clamp01((up - 0.7) * 3.3)} />); }
    // the two rules, standing still: eight left to send, then eight arrived
    if (f >= again && f < S.at('both')) for (let j = 0; j < half; j++) dots.push(<Skier key={'h' + j} x={PX(j)} y={PY} r={24} c={S.on('full') ? P.coral : P.blue} bit={V.bytes.i.bits[j]} o={clamp01((f - again) / 12)} />);
    if (S.on('half')) bellOn = S.on('both') ? 0 : 1;
    if (S.on('half') && !S.on('full')) bell = clamp01((f - S.at('half')) / 34);
    if (S.on('full')) bell = clamp01((f - S.at('full')) / 34);
  }
  const both = lin(S, 'both', 12);
  return <>
    <SvgL>
      <Pen hook={(f - fd) / per > 0 && sending ? (f - fd) / per : 0} o={1 - 0.7 * both} />
      {/* the café, where the processor's dot spends its time */}
      <Hut x={250} y={PY - 130} s={1.25} c={P.blue} lit={1} /><path d={`M150,${PY - 128} H520`} stroke={P.snow} strokeWidth={6} strokeLinecap="round" />
      <Skier x={430} y={PY - 176} r={26} c={P.blue} /><path d={`M458,${PY - 162} h26 v22 h-26 z`} fill={P.paper} /><Tx x={365} y={PY - 88} s={27} c={C.dim}>the processor</Tx>
      <g opacity={1 - both}>{dots}
        <Bell x={PX(7) - 42} y={PY + 168} s={1.35} ring={bell} c={bellOn > 0 ? P.gold : P.rope} />
        <Tx x={PX(7) + 62} y={PY + 178} s={32} a="start" c={bellOn > 0 ? P.gold : C.dim}>{S.on('full') ? 'half full: come and collect' : S.on('half') ? 'half empty: bring some more' : 'the call, at half'}</Tx>
      </g>
      <Tx x={1780} y={PY - 366} s={28} c={P.ropeHi}>{sending ? 'to the wire' : 'the wire'}</Tx>
      {both > 0 ? <g opacity={both}>{[[560, 'the processor\'s queue', 1], [1360, 'the sensor\'s queue', 0]].map(([x, t, ok]) => <g key={t as string}><rect x={(x as number) - 270} y={590} width={540} height={150} rx={20} fill={P.deep} stroke={ok ? P.pineHi : P.err} strokeWidth={6} />{Array.from({length: 8}, (_, i) => <Dot key={i} x={(x as number) - 210 + i * 60} y={650} r={18} c={ok ? P.coral : P.rope} bit={V.bytes.i.bits[i]} o={ok ? 1 : 0.5} />)}<Tx x={x as number} y={716} s={30} c={ok ? P.pineHi : C.dim}>{t as string}</Tx>{ok ? null : <path d={`M${(x as number) - 236},650 H${(x as number) + 236}`} stroke={P.err} strokeWidth={10} strokeLinecap="round" />}</g>)}<Tx x={960} y={680} s={44} c={P.snow}>or</Tx></g> : null}
    </SvgL>
    <Say x={100} y={190} at="fifo" s={36} c={P.gold}><span><b>FIFO:</b> first in, first out, usually 8 or 16 bytes</span></Say>
    {S.on('half') ? <Say x={120} y={900} at="half" s={34} c={P.blue}>sending: call me at half empty</Say> : null}
    {S.on('full') ? <Say x={860} y={900} at="full" s={34} c={P.coral}>receiving: call me at half full</Say> : null}
    <Head>A FIFO collects them</Head>
    <Tag />
  </>;
};

// ================================================================ S0604 Where to paint the line (pause)
export const S0604: React.FC = () => {
  const S = useS();
  const hang = S.on('q') ? S.sp('q') : S.on('resp', 20) ? S.sp('resp', 20) : 0;
  return <>
    <SvgL>
      <Pen line={null} />
      {Array.from({length: 10}, (_, j) => <Skier key={j} x={PX(j)} y={PY} r={24} c={P.blue} bit={V.frames_hi[j % 3][1 + j % 8]} />)}
      {hang > 0 ? <g opacity={Math.min(1, hang * 1.4)} transform={`translate(0,${(1 - hang) * -120})`}>
        <path d={`M820,${PY - 330} V${PY - 222}`} stroke={P.ropeHi} strokeWidth={5} strokeDasharray="10 8" /><path d={`M780,${PY - 330} H860`} stroke={P.woodHi} strokeWidth={14} strokeLinecap="round" />
        <path d={`M828,${PY - 214} l-20,66`} stroke={P.err} strokeWidth={15} strokeLinecap="round" /><Tx x={880} y={PY - 166} s={48} a="start" c={P.err} wt={800}>where?</Tx>
      </g> : null}
      {S.on('wire') ? <g opacity={S.lin('wire', 10)}><path d={`M1520,${PY - 370} H1860 M1520,${PY - 380} v20 M1860,${PY - 380} v20`} stroke={P.gold} strokeWidth={5} /><Tx x={1690} y={PY - 392} s={32} mono c={P.gold}>0.8 µs a byte</Tx></g> : null}
      {S.on('resp') ? <g opacity={S.lin('resp', 10)}><Bell x={250} y={PY + 190} s={1.4} c={P.gold} ring={clamp01((S.f - S.at('resp')) / 34)} /><path d={`M338,${PY + 190} H520`} stroke={P.gold} strokeWidth={6} strokeDasharray="12 10" /><Skier x={566} y={PY + 180} r={26} c={P.blue} /><Tx x={428} y={PY + 166} s={32} mono c={P.gold}>3 µs</Tx></g> : null}
    </SvgL>
    <Say x={100} y={186} at="wire" s={34} c={P.gold}><span>10 MHz → 1.25 MB a second → <b>0.8 µs a byte</b></span></Say>
    <Say x={100} y={252} at="resp" s={34} c={P.blue}><span>the processor answers within <b>3 µs</b></span></Say>
    {S.on('q') ? <div style={{position: 'absolute', left: 700, top: 800, width: 700, fontFamily: FONT, fontSize: 46, fontWeight: 800, lineHeight: 1.25, opacity: S.lin('q', 10)}}>How many bytes should still be in the queue?</div> : null}
    <Ring x={1600} y={842} r={88} />
    <Head>How early should it call?</Head>
    <Tag />
  </>;
};

// ================================================================ S0605 Four, then stop carrying (lightTrail)
export const S0605: React.FC = () => {
  const S = useS();
  const th = V.fifo.threshold, us = 15;                                        // frames a microsecond
  const drop = S.on('four') ? S.sp('four', 0, {damping: 11}) : 0;
  const t = S.on('four', 12) ? S.f - S.at('four', 12) : -1;
  const penO = 1 - lin(S, 'why', 16, 16), lift = S.on('dma', -10) ? go(S, 'dma', 26, -10) : 0;
  const gone = (j: number) => t - j * V.fifo.us_per_byte * us - V.fifo.us_per_byte * us;
  const moved = t < 0 ? 0 : Math.min(th, t / (V.fifo.us_per_byte * us)), mv = Math.floor(moved) + easeIO(clamp01((moved % 1) * 1.6 - 0.6));
  const refill = t - V.fifo.response_us * us;
  // the goods lift
  const A: Pt = [330, 880], B: Pt = [1250, 452], ang = Math.atan2(B[1] - A[1], B[0] - A[0]), len = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const fl = S.on('go') ? S.f - S.at('go') : -1, endF = S.on('once') ? S.at('once') - S.at('go') : 1e9;
  const full = fl < 0 ? 0 : clamp01(fl / Math.max(20, endF === 1e9 ? S.at('once') - S.at('go') : endF));
  const cells = 14 * 10, done = Math.floor(clamp01((full - 0.16) / 0.84) * cells);
  const ring = S.on('once') ? clamp01((S.f - S.at('once')) / 45) : 0;
  const running = fl >= 0 && full < 1;
  const stream = running ? Array.from({length: 44}, (_, i) => { const u = ((fl * 0.034 + i / 44 + R('dma' + i) * 0.015) % 1); if (u > fl * 0.034) return null; const off = (R('off' + i) - 0.5) * 46; return <circle key={i} cx={A[0] + Math.cos(ang) * len * u - Math.sin(ang) * off} cy={A[1] + Math.sin(ang) * len * u + Math.cos(ang) * off} r={8} fill={i % 3 ? P.coral : '#ffd0bd'} />; }) : null;
  const sx = 1270, sy = 330;
  return <>
    {penO > 0 ? <SvgL style={{opacity: penO}}>
      <Pen line={null} hook={moved} />
      <path d={`M${PX(th - 1) - 42},${lerp(PY - 280, PY + 50, drop)} l-22,66`} stroke={P.err} strokeWidth={14} strokeLinecap="round" />
      {Array.from({length: 4}, (_, j) => { const g = gone(j); if (g >= 0) { const q = leave(g); return q.o > 0 ? <Skier key={j} x={q.x} y={q.y} r={24} c={P.blue} bit={V.bytes.H.bits[j]} o={q.o} /> : null; } return <Skier key={j} x={PX(j - Math.min(mv, j))} y={PY} r={24} c={P.blue} bit={V.bytes.H.bits[j]} />; })}
      {refill >= 0 ? Array.from({length: 8}, (_, j) => <Skier key={'n' + j} x={PX(j)} y={lerp(PY - 320, PY, Math.pow(clamp01((refill - j * 0.6) / 8), 2))} r={24} c={P.blue} bit={V.bytes.i.bits[j]} />) : null}
      {S.on('four') ? <g opacity={S.lin('four', 10)}><Tx x={PX(th - 1) - 80} y={PY + 160} s={34} a="end" c={P.err}>call with four left</Tx>
        {/* four byte times against the answer */}
        {Array.from({length: th}, (_, j) => <rect key={j} x={900 + j * 144} y={PY + 214} width={140} height={44} rx={8} fill={rgba(P.blue, t >= 0 && moved > j ? 0.75 : 0.25)} stroke={P.blue} strokeWidth={3} />)}<Tx x={880} y={PY + 246} s={28} a="end" c={P.blue}>4 bytes: 3.2 µs</Tx>
        <rect x={900} y={PY + 274} width={lerp(0, 540, clamp01(Math.max(0, t) / (V.fifo.response_us * us)))} height={44} rx={8} fill={rgba(P.gold, 0.75)} /><rect x={900} y={PY + 274} width={540} height={44} rx={8} fill="none" stroke={P.gold} strokeWidth={3} /><Tx x={880} y={PY + 306} s={28} a="end" c={P.gold}>the answer: 3 µs</Tx></g> : null}
    </SvgL> : null}
    {lift > 0 ? <SvgL style={{opacity: lift}}>
      <path d="M-20,960 H1940 V1090 H-20Z" fill={P.slope} /><path d="M-20,960 H1940" stroke={P.snow} strokeWidth={6} />
      <path d={`M-20,${A[1]} H${A[0]}`} stroke={P.ropeHi} strokeWidth={14} strokeLinecap="round" /><Tx x={110} y={A[1] - 30} s={34} c={P.ropeHi}>the wire</Tx>
      <g transform={`translate(${A[0]},${A[1]}) rotate(${ang * 180 / Math.PI})`}><rect x={-20} y={-44} width={len + 40} height={88} rx={44} fill={P.deep} stroke={P.ropeHi} strokeWidth={7} />{Array.from({length: 12}, (_, i) => <circle key={i} cx={10 + i * (len - 20) / 11} cy={56} r={10} fill={P.rope} />)}</g>
      {[0.3, 0.7].map(u => <path key={u} d={`M${lerp(A[0], B[0], u)},${lerp(A[1], B[1], u) + 70} V960`} stroke={P.woodHi} strokeWidth={14} />)}
      {/* the shelf */}
      <rect x={sx} y={sy} width={550} height={420} rx={14} fill={P.woodLo} stroke={P.woodHi} strokeWidth={10} /><Tx x={sx + 275} y={sy - 24} s={38} c={P.snow} wt={800}>memory</Tx>
      {Array.from({length: 10}, (_, r) => <path key={r} d={`M${sx + 10},${sy + 46 + r * 40} H${sx + 540}`} stroke={P.woodHi} strokeWidth={3} />)}
      {Array.from({length: done}, (_, i) => <circle key={i} cx={sx + 34 + (i % 14) * 37} cy={sy + 29 + Math.floor(i / 14) * 40} r={11} fill={P.coral} />)}
      <path d={`M${sx + 40},${sy + 425} V960 M${sx + 510},${sy + 425} V960`} stroke={P.woodHi} strokeWidth={14} />
      {S.on('ptr') ? <g opacity={S.lin('ptr', 10)}><path d={`M${sx - 70},${sy - 60} Q${sx - 30},${sy - 10} ${sx + 10},${sy + 24}`} fill="none" stroke={P.gold} strokeWidth={6} /><polygon points={`${sx + 22},${sy + 32} ${sx - 8},${sy + 28} ${sx + 8},${sy + 4}`} fill={P.gold} /></g> : null}
      {S.on('once') ? <Bell x={sx + 480} y={252} s={1.5} ring={ring} /> : null}
      {S.on('once') ? <Tx x={sx + 372} y={250} s={30} a="end" c={P.gold} o={S.lin('once', 10)}>one interrupt, at the end</Tx> : null}
    </SvgL> : null}
    {running ? <Fx x={230} y={300} w={1130} h={680} effects={[lightTrail({direction: 180 + ang * 180 / Math.PI * -1, distance: 150, intensity: 2.4, decay: 0.95, threshold: 0.1, samples: 48, color: '#ffb59a'})]}>
      <svg width={1130} height={680} viewBox="230 300 1130 680" style={{position: 'absolute', left: 0, top: 0}}>{stream}</svg></Fx> : null}
    {penO > 0 ? <div style={{opacity: penO}}><Say x={100} y={190} at={0} s={44} c={P.gold}><span style={{fontFamily: MONO, fontWeight: 800}}>3 ÷ 0.8 = 3.75 {S.on('four') ? <span style={{color: P.gold}}>→ {th} bytes</span> : null}</span></Say></div> : null}
    {S.on('dma') ? <Say x={100} y={190} at="dma" s={36} c={P.coral}><span><b>DMA:</b> direct memory access</span></Say> : null}
    {S.on('ptr') ? <div style={{position: 'absolute', left: 100, top: 290, opacity: S.lin('ptr', 10), width: 560, padding: '18px 26px', borderRadius: 14, background: P.paper, color: P.ink, fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.45, boxSizing: 'border-box'}}>where: <span style={{fontFamily: MONO}}>a pointer</span><br />how many: <span style={{fontFamily: MONO}}>a count</span></div> : null}
    {S.on('setup') ? <Say x={640} y={985} at="setup" s={34} c={P.ropeHi}>more to set up: for large or constant streams</Say> : null}
    <Head>Four. Then stop carrying</Head>
    <Tag />
  </>;
};

// ================================================================ S0606 Two hatches (venetianBlinds)
const HW = 700, HH = 470;
const Shutter: React.FC<{w: number; h: number}> = ({w, h}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <rect width={w} height={h} fill="#3b5672" fillOpacity={0.86} />{Array.from({length: 10}, (_, i) => <g key={i}><rect x={0} y={i * h / 10} width={w} height={5} fill={P.deep} fillOpacity={0.7} /><rect x={0} y={i * h / 10 + 5} width={w} height={6} fill={P.snow} fillOpacity={0.2} /></g>)}
  </svg>
);
export const S0606: React.FC = () => {
  const S = useS();
  const X = [140, 1080], Y = 270, beat = 92, N = 16, sw = 14;
  const f = S.f, first = S.at('s1'), t0 = S.at('two');
  const k = f < first ? 0 : 1 + Math.floor((f - first) / beat);                  // how many swaps have happened
  const from = k === 0 ? t0 : first + (k - 1) * beat, to = k === 0 ? first : from + beat;
  const u = clamp01((f - from) / (to - from));
  const open = k % 2;                                                            // hatch 0 is open first
  const used = S.on('work') || k > 0 ? Math.floor(clamp01(k === 0 ? (f - S.at('work')) / Math.max(1, first - S.at('work') - 4) : u * 1.2) * N) : 0;
  const filled = S.on('two') ? Math.floor(clamp01(u * 1.05) * N) : 0;
  const inS = k > 0 && f - from < sw ? (f - from) / sw : 1;
  const cell = (h: number, i: number): Pt => [X[h] + 152 + (i % 4) * 132, Y + 110 + Math.floor(i / 4) * 92];
  const bit = (h: number, i: number, kk: number) => V.frames_hi[(h + kk) % 3][1 + i % 8];
  const worker = cell(open, Math.min(N - 1, used));
  return <>
    <SvgL>
      <rect x={60} y={200} width={1800} height={680} rx={10} fill={P.woodLo} />{Array.from({length: 8}, (_, i) => <path key={i} d={`M60,${285 + i * 85} H1860`} stroke={rgba('#000000', 0.22)} strokeWidth={5} />)}
      <path d="M40,206 H1880" stroke={P.snow} strokeWidth={20} strokeLinecap="round" />
      {S.on('two') || f >= 0 ? [0, 1].map(h => { const isOpen = h === open; return <g key={h}>
        <rect x={X[h]} y={Y} width={HW} height={HH} fill={P.deep} />
        <rect x={X[h] + 70} y={Y + 50} width={HW - 140} height={HH - 76} rx={20} fill="#22384e" stroke={P.steel} strokeWidth={6} />
        {Array.from({length: N}, (_, i) => { const [x, y] = cell(h, i); const here = isOpen ? i >= used : i < filled; return <g key={i}><circle cx={x} cy={y} r={30} fill={rgba(P.deep, 0.6)} />{here ? <Dot x={x} y={y} r={24} c={P.coral} bit={bit(h, i, isOpen ? k : k + 1)} /> : null}</g>; })}
        {!isOpen && S.on('two') && filled < N ? (() => { const [x, y] = cell(h, filled); const v = ((u * 1.05 * N) % 1); return <Dot x={x} y={lerp(Y + 6, y, v * v)} r={24} c={P.coral} bit={bit(h, filled, k + 1)} />; })() : null}
      </g>; }) : null}
    </SvgL>
    {[0, 1].map(h => { const isOpen = h === open, closing = k > 0 && !isOpen && inS < 1, opening = k > 0 && isOpen && inS < 1; if (isOpen && !opening) return null; const p = closing ? inS : opening ? 1 - inS : 1; return <Fx key={h} x={X[h]} y={Y} w={HW} h={HH} effects={closing || opening ? [venetianBlinds({progress: clamp01(p), direction: 'horizontal', slats: 10})] : []}><Shutter w={HW} h={HH} /></Fx>; })}
    <SvgL>
      {[0, 1].map(h => { const isOpen = h === open; return <g key={h}>
        <rect x={X[h] - 8} y={Y - 8} width={HW + 16} height={HH + 16} rx={8} fill="none" stroke={isOpen ? P.lamp : P.woodHi} strokeWidth={16} /><rect x={X[h] - 40} y={Y + HH + 8} width={HW + 80} height={30} rx={8} fill={P.woodHi} />
        <Pill x={X[h] + HW / 2} y={Y + HH + 82} c={isOpen ? P.blue : P.coral} s={34}>{isOpen ? 'you use this one' : 'the hardware fills this one'}</Pill>
        {/* how full it is, readable with the shutter down */}
        <rect x={X[h] + HW + 22} y={Y} width={26} height={HH} rx={10} fill={P.deep} stroke={P.woodHi} strokeWidth={4} /><rect x={X[h] + HW + 26} y={Y + HH - 4 - (HH - 8) * (isOpen ? (N - used) / N : filled / N)} width={18} height={(HH - 8) * (isOpen ? (N - used) / N : filled / N)} rx={6} fill={P.coral} />
      </g>; })}
      <Skier x={worker[0] + 30} y={worker[1] + 26} r={30} c={P.blue} />
      <path d="M-20,930 H1940 V1090 H-20Z" fill={P.slope} /><path d="M-20,930 H1940" stroke={P.snow} strokeWidth={6} />
    </SvgL>
    {S.on('pp') ? <Say x={140} y={955} at="pp" s={34} c={P.gold}><span><b>ping-pong buffer:</b> swap, never copy</span></Say> : null}
    {S.on('s3') ? <Say x={1080} y={955} at="s3" s={34} c={P.blue}>finish yours before the other is full</Say> : null}
    <Head y={92}>Two buffers, taking turns</Head>
    <Tag y={100} />
  </>;
};

// ================================================================ S0607 Four snowballs
const Ball: React.FC<{x: number; y: number; r: number; rot: number; o?: number; dim?: number; id: string}> = ({x, y, r, rot, o = 1, dim = 0, id}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <defs><radialGradient id={`ball-${id}`} cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#d3dfea" /><stop offset="1" stopColor="#7f9ab3" /></radialGradient></defs>
    <circle r={r} fill={`url(#ball-${id})`} stroke={r > 100 ? 'none' : P.ink} strokeWidth={r > 10 ? 4 : 1} />
    {r > 20 ? <g transform={`rotate(${rot})`}>{Array.from({length: r > 100 ? 26 : 8}, (_, i) => { const a = R(id + 'a' + i) * 6.28, d = Math.sqrt(R(id + 'd' + i)) * r * 0.82; return <path key={i} d={`M${Math.cos(a) * d - r * 0.06},${Math.sin(a) * d} q${r * 0.06},${r * 0.045} ${r * 0.12},0`} fill="none" stroke="#8ea7bd" strokeWidth={Math.max(2, r * 0.014)} strokeLinecap="round" opacity={0.75} />; })}</g> : null}
    {dim > 0 ? <circle r={r} fill={rgba('#33506b', 0.4 * dim)} /> : null}
  </g>
);
export const S0607: React.FC = () => {
  const S = useS();
  const rows = V.snow.rows, gy = 1012;
  const label = ['bit-bang', 'an interrupt a byte', '16-byte FIFO, at half', 'DMA, 512 bytes'];
  const val = ['40 million', '1.25 million', '156 thousand', '2.4 thousand'];
  const X = [1370, 1100, 1330, 1530];
  const roll = (i: number) => go(S, 'r' + (i + 1), i ? 34 : 46);
  return <>
    <SvgL>
      <path d={`M-20,${gy} H1940 V1090 H-20Z`} fill={P.slope} /><path d={`M-20,${gy} H1940`} stroke={P.snow} strokeWidth={5} />
      {[0, 1, 2, 3].map(i => { if (!S.on('r' + (i + 1))) return null; const p = roll(i), r = rows[i].r, x = lerp(i ? 2000 : 2400, X[i], p); return <Ball key={i} id={'b' + i} x={x} y={gy - r} r={r} rot={(x - X[i]) / r * 57.3} dim={i === 0 ? lin(S, 'r2', 16) : 0} />; })}
      {[1, 2].map(i => S.on('r' + (i + 1), 28) ? <Tx key={i} x={X[i]} y={gy - rows[i].r * 2 - 22} s={30} mono c={P.snow} halo={P.ink} o={S.lin('r' + (i + 1), 10, 28)}>{`÷ ${rows[i].times}`}</Tx> : null)}
      {S.on('r4', 26) ? <g opacity={S.lin('r4', 10, 26)}><path d={`M${X[3] + 62},${gy - 128} Q${X[3] + 48},${gy - 54} ${X[3] + 12},${gy - 22}`} fill="none" stroke={P.gold} strokeWidth={7} strokeLinecap="round" /><polygon points={`${X[3] + 3},${gy - 13} ${X[3] + 30},${gy - 18} ${X[3] + 14},${gy - 40}`} fill={P.gold} /><Tx x={X[3] + 62} y={gy - 148} s={30} mono c={P.gold} halo={P.ink}>{`÷ ${fmt(rows[3].times)}`}</Tx></g> : null}
    </SvgL>
    <div style={{position: 'absolute', left: 100, top: 300, width: 840, fontFamily: FONT}}>
      <div style={{display: 'flex', fontSize: 24, fontWeight: 600, color: C.dim, padding: '0 20px 12px', lineHeight: 1.2}}><div style={{flex: 1}}>how</div><div style={{width: 285, textAlign: 'right', whiteSpace: 'nowrap'}}>interrupt cycles a second</div><div style={{width: 205, textAlign: 'right', whiteSpace: 'nowrap'}}>against bit-bang</div></div>
      {rows.map((r, i) => { const k = 'r' + (i + 1), o = lin(S, k, 10), hot = i === 3 && S.on('sum'); return <div key={k} style={{display: 'flex', alignItems: 'center', height: 104, marginBottom: 12, padding: '0 20px', borderRadius: 14, boxSizing: 'border-box', background: rgba(P.deep, 0.75), border: `3px solid ${hot ? P.gold : C.line}`, opacity: 0.15 + 0.85 * o}}>
        <div style={{flex: 1, whiteSpace: 'nowrap', fontSize: 29, fontWeight: 700}}>{o > 0 ? label[i] : ''}</div><div style={{width: 285, textAlign: 'right', fontSize: 34, fontWeight: 800, color: P.gold}}>{o > 0 ? val[i] : ''}</div><div style={{width: 205, textAlign: 'right', fontSize: 30, fontWeight: 700, color: hot ? P.gold : C.text}}>{o > 0 ? (i ? `${fmt(r.times)} × less` : '1 ×') : ''}</div></div>; })}
    </div>
    <Say x={100} y={196} at="ten" s={32} c={P.ropeHi}>for example: 1 Mb a second, 10 cycles for each interrupt</Say>
    <Head>What it's worth</Head>
    <Tag t="illustration, to scale by area" />
  </>;
};
